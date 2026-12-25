import { useAuth } from "@clerk/expo";
import { type Call, CallingState, callManager } from "@stream-io/video-react-native-sdk";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { PermissionsAndroid, Platform } from "react-native";

import { AGENT_USER_ID, PUSH_TO_TALK_EVENT } from "@/constants/call";
import { useLiveCaptions } from "@/hooks/useLiveCaptions";
import { useTeacherAgent } from "@/hooks/useTeacherAgent";
import { getStreamClient, postToApi } from "@/lib/stream";
import type { Lesson } from "@/types/learning";
import type { StreamCallResponse } from "@/types/stream";

export type LessonCallStatus = "idle" | "connecting" | "joined" | "reconnecting" | "ended" | "error";

// The talk button: not held, held while the microphone starts, or held and listening
export type TalkState = "idle" | "opening" | "listening";

// The microphone stays open this long after a release, so the last word is not cut off
const RELEASE_TAIL_MS = 300;

async function hasMicPermission() {
  // iOS shows its own dialog when the microphone starts
  if (Platform.OS !== "android") return true;

  const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO);
  return result === PermissionsAndroid.RESULTS.GRANTED;
}

// Stops the microphone right away, then ends the call on Stream's side.
// Errors are ignored: the call may already be over.
async function closeCall(call: Call) {
  await call.leave().catch(() => {});
  await call.endCall().catch(() => {});
}

// Silences the teacher on this device, so the microphone cannot pick up their voice
function setTeacherVolume(call: Call, volume: number) {
  const teacher = call.state.participants.find((participant) => participant.userId === AGENT_USER_ID);
  if (teacher) call.speaker.setParticipantVolume(teacher.sessionId, volume);
}

// Tells the teacher when to listen and when to answer
async function sendTalkEvent(call: Call, pressed: boolean) {
  await call.sendCustomEvent({ type: PUSH_TO_TALK_EVENT, pressed });
}

// The audio call of one lesson with the AI teacher: start it, talk in it and end it
export function useLessonCall(lesson: Lesson | undefined) {
  const { getToken } = useAuth();
  const [status, setStatus] = useState<LessonCallStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [talk, setTalk] = useState<TalkState>("idle");
  // Goes up on every press and release, so an old one cannot undo a newer one
  const pressRef = useRef(0);
  const heldRef = useRef(false);
  const callRef = useRef<Call | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  // Goes up on every start and end, so a slow connection knows it was cancelled
  const attemptRef = useRef(0);
  const { status: teacherStatus, connect: connectTeacher, disconnect: disconnectTeacher } = useTeacherAgent();
  const { captions, watch: watchCaptions, stop: stopCaptions, clearLearner } = useLiveCaptions();

  const release = useCallback(() => {
    attemptRef.current += 1;
    pressRef.current += 1;
    heldRef.current = false;
    setTalk("idle");
    disconnectTeacher();
    stopCaptions();
    cleanupRef.current?.();
    cleanupRef.current = null;

    const call = callRef.current;
    callRef.current = null;
    if (call) {
      callManager.stop();
      closeCall(call);
    }
  }, [disconnectTeacher, stopCaptions]);

  const end = () => {
    release();
    setStatus("ended");
  };

  const fail = (message: string) => {
    release();
    setError(message);
    setStatus("error");
  };

  const start = async () => {
    if (!lesson) return;

    release();
    const attempt = attemptRef.current;
    const isCancelled = () => attempt !== attemptRef.current;
    setStatus("connecting");
    setError(null);

    try {
      if (!(await hasMicPermission())) {
        throw new Error("Allow microphone access to start the call");
      }

      const client = await getStreamClient(getToken);
      const { callType, callId } = await postToApi<StreamCallResponse>("/api/stream/call", getToken, {
        lessonId: lesson.id,
        languageId: lesson.languageId,
      });
      if (isCancelled()) return;

      const call = client.call(callType, callId);
      callRef.current = call;

      // Audio only, on the loudspeaker. Both are set before joining.
      await call.camera.disable();
      await call.microphone.disable();
      callManager.start({ audioRole: "communicator", deviceEndpointType: "speaker" });
      await call.join();

      // The learner may have ended the call while it was connecting
      if (isCancelled()) {
        closeCall(call);
        return;
      }

      // Before the teacher arrives, so their first words are not missed
      watchCaptions(call);

      // Not awaited: the call works while the teacher is still on the way
      connectTeacher(call);

      // Keep the screen in sync with what happens in the call
      const callingState = call.state.callingState$.subscribe((state) => {
        if (state === CallingState.JOINED) setStatus("joined");
        if (state === CallingState.RECONNECTING || state === CallingState.MIGRATING || state === CallingState.OFFLINE) {
          setStatus("reconnecting");
        }
        if (state === CallingState.LEFT) end();
        if (state === CallingState.RECONNECTING_FAILED) fail("The connection was lost");
      });
      cleanupRef.current = () => callingState.unsubscribe();
    } catch (caught) {
      if (!isCancelled()) {
        fail(caught instanceof Error ? caught.message : "Could not start the call");
      }
    }
  };

  // Push to talk: holding the button quiets the teacher and opens the microphone
  const startTalking = async () => {
    const call = callRef.current;
    if (status !== "joined" || !call) return;

    const press = ++pressRef.current;
    heldRef.current = true;
    setTalk("opening");
    clearLearner();
    setTeacherVolume(call, 0);
    try {
      await Promise.all([sendTalkEvent(call, true), call.microphone.enable()]);
      if (press === pressRef.current) setTalk("listening");
    } catch (caught) {
      console.warn("Could not open the microphone", caught);
    }
  };

  // Releasing closes the microphone and hands the turn to the teacher
  const stopTalking = async () => {
    const call = callRef.current;
    if (!call || !heldRef.current) return;

    const press = ++pressRef.current;
    heldRef.current = false;
    setTalk("idle");
    await new Promise((resolve) => setTimeout(resolve, RELEASE_TAIL_MS));
    // Pressed again, or the call ended, in the meantime
    if (press !== pressRef.current) return;

    try {
      await call.microphone.disable();
      setTeacherVolume(call, 1);
      await sendTalkEvent(call, false);
    } catch (caught) {
      console.warn("Could not finish your turn", caught);
    }
  };

  // Leaving the screen (back, or another tab) ends the call, so the microphone never stays on unseen
  useFocusEffect(
    useCallback(
      () => () => {
        release();
        setStatus((current) => (current === "idle" ? current : "ended"));
      },
      [release],
    ),
  );

  return { status, teacherStatus, error, talk, captions, start, end, startTalking, stopTalking };
}
