import { useEffect, useRef } from "react";

import { getOrderedLessons } from "@/data/lessons";
import { posthog } from "@/lib/posthog";
import type { Lesson } from "@/types/learning";

// Lessons have no question steps yet, so no question was ever reached
const NO_QUESTION_INDEX = -1;

// Sends `lesson_started` when the lesson screen opens and `lesson_abandoned` when it closes.
// Pass undefined while the screen has no lesson to show.
export function useLessonTracking(lesson: Lesson | undefined) {
  const startedAtRef = useRef(0);

  useEffect(() => {
    if (!lesson) return;

    startedAtRef.current = Date.now();
    posthog?.capture("lesson_started", {
      lesson_id: lesson.id,
      language: lesson.languageId,
      // The same number the learner sees on the lesson card
      lesson_number: getOrderedLessons(lesson.languageId).findIndex(({ id }) => id === lesson.id) + 1,
    });

    // A lesson cannot be completed yet, so every exit counts as abandoned.
    // Once `lesson_completed` exists, skip this event for completed lessons.
    return () => {
      posthog?.capture("lesson_abandoned", {
        lesson_id: lesson.id,
        time_into_lesson_seconds: Math.round((Date.now() - startedAtRef.current) / 1000),
        last_question_index: NO_QUESTION_INDEX,
      });
    };
  }, [lesson]);
}
