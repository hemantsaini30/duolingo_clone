import { useAuth } from "@clerk/expo";
import type { Call } from "@stream-io/video-react-native-sdk";
import { useCallback, useRef, useState } from "react";

import { AGENT_USER_ID } from "@/constants/call";
import { postToApi } from "@/lib/stream";
import type { AgentStartResponse } from "@/types/stream";

export type TeacherStatus = "idle" | "connecting" | "connected" | "failed";

// How long the teacher may take to show up in the call
const JOIN_TIMEOUT_MS = 30_000;

// The AI teacher of a call: bring it in, follow its connection and remove it again
export function useTeacherAgent() {
  const { getToken } = useAuth();
  const [status, setStatus] = useState<TeacherStatus>("idle");
  const unwatchRef = useRef<(() => void) | null>(null);
  const stopSessionRef = useRef<(() => void) | null>(null);
  // Goes up on every connect and disconnect, so a slow request knows it was cancelled
  const attemptRef = useRef(0);

  // Has to stay the same function on every render, because ending the call depends on it
  const disconnect = useCallback(() => {
    attemptRef.current += 1;
    unwatchRef.current?.();
    unwatchRef.current = null;
    stopSessionRef.current?.();
    stopSessionRef.current = null;
    setStatus("idle");
  }, []);

  const fail = () => {
    disconnect();
    setStatus("failed");
  };

  const connect = async (call: Call) => {
    disconnect();
    const attempt = attemptRef.current;
    setStatus("connecting");

    // The teacher is connected once it is a participant of the call
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const participants = call.state.participants$.subscribe((list) => {
      if (list.some((participant) => participant.userId === AGENT_USER_ID)) {
        clearTimeout(timeout);
        timeout = undefined;
        setStatus("connected");
      } else if (!timeout) {
        // Not there yet, or it dropped out
        setStatus("connecting");
        timeout = setTimeout(fail, JOIN_TIMEOUT_MS);
      }
    });
    unwatchRef.current = () => {
      participants.unsubscribe();
      clearTimeout(timeout);
    };

    try {
      const { sessionId } = await postToApi<AgentStartResponse>("/api/agent/start", getToken, { callId: call.id });
      // Errors are ignored: the teacher also leaves by itself when the call is empty
      const stopSession = () => {
        postToApi("/api/agent/stop", getToken, { callId: call.id, sessionId }).catch(() => {});
      };

      if (attempt !== attemptRef.current) {
        stopSession(); // The call ended while the teacher was starting
      } else {
        stopSessionRef.current = stopSession;
      }
    } catch (error) {
      console.warn("Could not start the AI teacher", error);
      if (attempt === attemptRef.current) fail();
    }
  };

  return { status, connect, disconnect };
}
