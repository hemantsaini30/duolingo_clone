import { create } from "zustand";

export type PlanItemId = "lesson" | "conversation" | "words";

type ProgressState = {
  xpToday: number;
  dailyGoal: number;
  streak: number;
  completedLessonIds: string[];
  completedPlanItems: PlanItemId[]; // Items of today's plan that are checked off
  activeLessonId: string | null; // The lesson the learner opened last
  setActiveLesson: (id: string) => void;
};

// Starting values are sample data so the home screen has something to show.
// The lesson screens will update them later (and we will persist them with AsyncStorage then).
export const useProgressStore = create<ProgressState>()((set) => ({
  xpToday: 15,
  dailyGoal: 20,
  streak: 12,
  completedLessonIds: ["es-greetings", "es-introductions"],
  completedPlanItems: ["lesson"],
  activeLessonId: null,
  setActiveLesson: (id) => set({ activeLessonId: id }),
}));
