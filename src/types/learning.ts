// Types for the hardcoded learning content (languages -> units -> lessons -> activities).
// To add a new language, add its id here, then add data in data/languages.ts, units.ts and lessons.ts.

export type LanguageId = "spanish" | "french" | "japanese" | "korean" | "german" | "chinese";

export type Language = {
  id: LanguageId;
  name: string; // English name, e.g. "Spanish"
  nativeName: string; // Name in the language itself, e.g. "Español"
  flag: string; // Flag emoji
  greeting: string; // Used in the home header, e.g. "Hola"
  speechCode: string; // BCP-47 code, used later for audio / speech features
  description: string;
};

export type Unit = {
  id: string;
  languageId: LanguageId;
  order: number; // Position inside the language path, starting at 1
  level: string; // CEFR level, e.g. "A1"
  title: string;
  description: string;
};

// A word the learner should know after the lesson
export type VocabularyItem = {
  word: string;
  translation: string;
  pronunciation?: string; // Helpful for languages with a different script, e.g. romaji for Japanese
};

// A full sentence the learner can say
export type Phrase = {
  text: string;
  translation: string;
  pronunciation?: string;
};

// Activities are a "discriminated union": check `type` and TypeScript knows the other fields.
export type MultipleChoiceActivity = {
  id: string;
  type: "multiple-choice";
  question: string;
  options: string[];
  correctAnswer: string;
};

export type TranslateActivity = {
  id: string;
  type: "translate";
  prompt: string; // Sentence shown to the learner
  answer: string; // Expected translation
};

export type SpeakActivity = {
  id: string;
  type: "speak";
  phrase: Phrase; // Learner says this out loud
};

export type Activity =
  | MultipleChoiceActivity
  | TranslateActivity
  | SpeakActivity;

// Instructions for the future audio-based AI teacher (Vision Agent)
export type TeacherPrompt = {
  openingLine: string; // First thing the teacher says
  instructions: string; // System prompt describing how to run the lesson
};

export type Lesson = {
  id: string;
  unitId: string;
  languageId: LanguageId;
  order: number; // Position inside the unit, starting at 1
  title: string;
  description: string;
  image: string; // Thumbnail on the selected lesson card (see constants/images.ts)
  goal: string; // What the learner can do after finishing
  xpReward: number;
  estimatedMinutes: number;
  vocabulary: VocabularyItem[];
  phrases: Phrase[];
  activities: Activity[];
  teacherPrompt: TeacherPrompt;
};
