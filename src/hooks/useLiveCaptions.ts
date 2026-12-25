import type { Call, StreamVideoEvent } from "@stream-io/video-react-native-sdk";
import { useCallback, useRef, useState } from "react";

import { AGENT_USER_ID, CAPTION_EVENT } from "@/constants/call";
import type { CaptionEvent, Captions } from "@/types/stream";

const NO_CAPTIONS: Captions = { teacher: "", learner: "" };

// What the teacher and the learner are saying, as the AI teacher reports it during a call
export function useLiveCaptions() {
  const [captions, setCaptions] = useState(NO_CAPTIONS);
  const unwatchRef = useRef<(() => void) | null>(null);

  // These have to stay the same functions on every render, because ending the call depends on them
  const stop = useCallback(() => {
    unwatchRef.current?.();
    unwatchRef.current = null;
    setCaptions(NO_CAPTIONS);
  }, []);

  const watch = useCallback(
    (call: Call) => {
      stop();
      unwatchRef.current = call.on("custom", (event: StreamVideoEvent) => {
        if (event.type !== "custom" || event.user.id !== AGENT_USER_ID) return;

        const { type, speaker, text } = event.custom as CaptionEvent;
        if (type === CAPTION_EVENT) setCaptions((current) => ({ ...current, [speaker]: text }));
      });
    },
    [stop],
  );

  // A new turn starts with an empty learner caption. The teacher's stays up to be read and repeated.
  const clearLearner = useCallback(() => setCaptions((current) => ({ ...current, learner: "" })), []);

  return { captions, watch, stop, clearLearner };
}
