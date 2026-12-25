import { images } from "@/constants/images";
import type { Lesson, LanguageId } from "@/types/learning";

import { chineseLessons } from "./chineseLessons";
import { frenchLessons } from "./frenchLessons";
import { germanLessons } from "./germanLessons";
import { japaneseLessons } from "./japaneseLessons";
import { koreanLessons } from "./koreanLessons";
import { spanishLessons } from "./spanishLessons";
import { getUnitsByLanguage } from "./units";

// Small beginner sample dataset. Add a new object to this array to add a lesson.
// `teacherPrompt` is used later by the audio-based AI teacher (Vision Agent).
export const lessons: Lesson[] = [
  // ---------------------------------------------------------------- Spanish
  {
    id: "es-greetings",
    unitId: "es-unit-1",
    languageId: "spanish",
    order: 1,
    title: "Greetings",
    description: "Say hello, goodbye and thank you.",
    image: images.lessonGreetings,
    goal: "Greet someone and be polite in Spanish.",
    xpReward: 10,
    estimatedMinutes: 5,
    vocabulary: [
      { word: "Hola", translation: "Hello" },
      { word: "Adiós", translation: "Goodbye" },
      { word: "Gracias", translation: "Thank you" },
      { word: "Por favor", translation: "Please" },
    ],
    phrases: [
      { text: "Buenos días", translation: "Good morning" },
      { text: "¿Cómo estás?", translation: "How are you?" },
    ],
    activities: [
      {
        id: "es-greetings-1",
        type: "multiple-choice",
        question: 'What does "Gracias" mean?',
        options: ["Hello", "Thank you", "Goodbye", "Please"],
        correctAnswer: "Thank you",
      },
      {
        id: "es-greetings-2",
        type: "translate",
        prompt: "Good morning",
        answer: "Buenos días",
      },
      {
        id: "es-greetings-3",
        type: "speak",
        phrase: { text: "¿Cómo estás?", translation: "How are you?" },
      },
    ],
    teacherPrompt: {
      openingLine: "¡Hola, that's \"hello\"! Ready to greet people in Spanish with me?",
      instructions:
        "Picture the two of you meeting a friendly neighbor in the morning. " +
        "First get the learner to say Hola, then teach Gracias, Por favor and Adiós, then build up to 'Buenos días' and '¿Cómo estás?'. " +
        "Share handy tips as they come up, like the h in Hola being silent. " +
        "Finish by inviting the learner to greet you in Spanish, as if you've just bumped into each other.",
    },
  },
  {
    id: "es-introductions",
    unitId: "es-unit-1",
    languageId: "spanish",
    order: 2,
    title: "Introductions",
    description: "Tell people your name.",
    image: images.lessonIntroductions,
    goal: "Introduce yourself in Spanish.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Yo", translation: "I" },
      { word: "Tú", translation: "You" },
      { word: "Nombre", translation: "Name" },
      { word: "Mucho gusto", translation: "Nice to meet you" },
    ],
    phrases: [
      { text: "Me llamo Ana.", translation: "My name is Ana." },
      { text: "Mucho gusto.", translation: "Nice to meet you." },
    ],
    activities: [
      {
        id: "es-introductions-1",
        type: "multiple-choice",
        question: 'How do you say "Nice to meet you"?',
        options: ["Mucho gusto", "Adiós", "Por favor", "Nombre"],
        correctAnswer: "Mucho gusto",
      },
      {
        id: "es-introductions-2",
        type: "translate",
        prompt: "My name is Ana.",
        answer: "Me llamo Ana.",
      },
      {
        id: "es-introductions-3",
        type: "speak",
        phrase: { text: "Me llamo Ana.", translation: "My name is Ana." },
      },
    ],
    teacherPrompt: {
      openingLine: "Hey, great to see you! Ready to introduce yourself in Spanish?",
      instructions:
        "Picture meeting someone new at a friend's party. " +
        "Warm up with Yo, Tú and Nombre, then teach Mucho gusto. " +
        "Next, teach 'Me llamo ...' using Ana as the example, and ask the learner to say it with their own name. " +
        "Use the name they give you from then on. " +
        "Finish with a tiny chat: ask '¿Cómo te llamas?' (What's your name?) and answer with 'Mucho gusto'.",
    },
  },
  {
    id: "es-food-drinks",
    unitId: "es-unit-2",
    languageId: "spanish",
    order: 1,
    title: "At the Café",
    description: "Order food and drinks.",
    image: images.lessonCafe,
    goal: "Order a drink and ask for the check in Spanish.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Agua", translation: "Water" },
      { word: "Pan", translation: "Bread" },
      { word: "Café", translation: "Coffee" },
      { word: "Manzana", translation: "Apple" },
    ],
    phrases: [
      {
        text: "Quiero un café, por favor.",
        translation: "I want a coffee, please.",
      },
      { text: "La cuenta, por favor.", translation: "The check, please." },
    ],
    activities: [
      {
        id: "es-food-drinks-1",
        type: "multiple-choice",
        question: 'What does "Agua" mean?',
        options: ["Bread", "Apple", "Coffee", "Water"],
        correctAnswer: "Water",
      },
      {
        id: "es-food-drinks-2",
        type: "translate",
        prompt: "The check, please.",
        answer: "La cuenta, por favor.",
      },
      {
        id: "es-food-drinks-3",
        type: "speak",
        phrase: {
          text: "Quiero un café, por favor.",
          translation: "I want a coffee, please.",
        },
      },
    ],
    teacherPrompt: {
      openingLine: "Welcome to our little café! Ready to order your first drink in Spanish?",
      instructions:
        "Play a cheerful waiter at a Spanish café, stepping out of the role briefly in English to help. " +
        "Introduce Café, Agua, Pan and Manzana like items on your menu. " +
        "Then ask '¿Qué quieres?' (What would you like?) and help the learner answer 'Quiero un café, por favor.' " +
        "If that's too much at once, build it up in small chunks. " +
        "Finish with the learner asking for the check: 'La cuenta, por favor.'",
    },
  },

  // ----------------------------------------------------------------- French
  {
    id: "fr-greetings",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 1,
    title: "Greetings",
    description: "Say hello, goodbye and thank you.",
    image: images.lessonGreetings,
    goal: "Greet someone and be polite in French.",
    xpReward: 10,
    estimatedMinutes: 5,
    vocabulary: [
      { word: "Bonjour", translation: "Hello" },
      { word: "Au revoir", translation: "Goodbye" },
      { word: "Merci", translation: "Thank you" },
      { word: "S'il vous plaît", translation: "Please" },
    ],
    phrases: [
      { text: "Comment ça va ?", translation: "How are you?" },
      { text: "Merci beaucoup.", translation: "Thank you very much." },
    ],
    activities: [
      {
        id: "fr-greetings-1",
        type: "multiple-choice",
        question: 'What does "Bonjour" mean?',
        options: ["Goodbye", "Please", "Hello", "Thank you"],
        correctAnswer: "Hello",
      },
      {
        id: "fr-greetings-2",
        type: "translate",
        prompt: "Thank you very much.",
        answer: "Merci beaucoup.",
      },
      {
        id: "fr-greetings-3",
        type: "speak",
        phrase: { text: "Comment ça va ?", translation: "How are you?" },
      },
    ],
    teacherPrompt: {
      openingLine: "Bonjour, that's \"hello\"! Ready to greet people in French with me?",
      instructions:
        "Picture the two of you walking into a neighborhood bakery. " +
        "First get the learner to say Bonjour, then teach Merci, S'il vous plaît and Au revoir, then 'Merci beaucoup.' and 'Comment ça va ?'. " +
        "Help with tricky sounds one at a time, like the soft French r in Bonjour and Merci. " +
        "Finish by inviting the learner to greet you and say goodbye in French.",
    },
  },
  {
    id: "fr-introductions",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 2,
    title: "Introductions",
    description: "Tell people your name.",
    image: images.lessonIntroductions,
    goal: "Introduce yourself in French.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Nom", translation: "Name" },
      { word: "Enchanté", translation: "Nice to meet you" },
      { word: "Oui", translation: "Yes" },
      { word: "Non", translation: "No" },
    ],
    phrases: [
      { text: "Je m'appelle Marie.", translation: "My name is Marie." },
      { text: "Enchanté.", translation: "Nice to meet you." },
    ],
    activities: [
      {
        id: "fr-introductions-1",
        type: "multiple-choice",
        question: 'What does "Oui" mean?',
        options: ["No", "Yes", "Name", "Please"],
        correctAnswer: "Yes",
      },
      {
        id: "fr-introductions-2",
        type: "translate",
        prompt: "My name is Marie.",
        answer: "Je m'appelle Marie.",
      },
      {
        id: "fr-introductions-3",
        type: "speak",
        phrase: { text: "Enchanté.", translation: "Nice to meet you." },
      },
    ],
    teacherPrompt: {
      openingLine: "Hey, great to see you! Ready to introduce yourself in French?",
      instructions:
        "Picture meeting someone new at a friend's party. " +
        "Teach Nom, Oui and Non, using quick friendly yes-or-no moments, then Enchanté. " +
        "Next, teach 'Je m'appelle ...' using Marie as the example, and ask the learner to say it with their own name. " +
        "Use the name they give you from then on. " +
        "Finish with a tiny chat: ask 'Comment vous appelez-vous ?' (What's your name?) and answer with 'Enchanté'.",
    },
  },

  // --------------------------------------------------------------- Japanese
  {
    id: "ja-greetings",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 1,
    title: "Greetings",
    description: "Say hello, goodbye and thank you.",
    image: images.lessonGreetings,
    goal: "Greet someone and say thank you in Japanese.",
    xpReward: 10,
    estimatedMinutes: 5,
    vocabulary: [
      { word: "こんにちは", pronunciation: "konnichiwa", translation: "Hello" },
      { word: "さようなら", pronunciation: "sayounara", translation: "Goodbye" },
      { word: "ありがとう", pronunciation: "arigatou", translation: "Thank you" },
      { word: "おはよう", pronunciation: "ohayou", translation: "Good morning" },
    ],
    phrases: [
      {
        text: "おはようございます",
        pronunciation: "ohayou gozaimasu",
        translation: "Good morning (polite)",
      },
      {
        text: "ありがとうございます",
        pronunciation: "arigatou gozaimasu",
        translation: "Thank you very much",
      },
    ],
    activities: [
      {
        id: "ja-greetings-1",
        type: "multiple-choice",
        question: 'What does "ありがとう (arigatou)" mean?',
        options: ["Hello", "Goodbye", "Thank you", "Good morning"],
        correctAnswer: "Thank you",
      },
      {
        id: "ja-greetings-2",
        type: "translate",
        prompt: "Hello",
        answer: "こんにちは",
      },
      {
        id: "ja-greetings-3",
        type: "speak",
        phrase: {
          text: "おはようございます",
          pronunciation: "ohayou gozaimasu",
          translation: "Good morning (polite)",
        },
      },
    ],
    teacherPrompt: {
      openingLine: "こんにちは, that's \"hello\"! Ready to greet people in Japanese with me?",
      instructions:
        "Picture the two of you greeting people on a morning walk in Japan. " +
        "First get the learner to say こんにちは (konnichiwa), then teach ありがとう (arigatou), おはよう (ohayou) and さようなら (sayounara). " +
        "Say each one slowly, beat by beat, so it's easy to copy. " +
        "Then add ございます (gozaimasu) to ohayou and arigatou, and explain that it makes them polite. " +
        "Finish by inviting the learner to wish you a polite good morning.",
    },
  },
  {
    id: "ja-introductions",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 2,
    title: "Introductions",
    description: "Tell people your name.",
    image: images.lessonIntroductions,
    goal: "Introduce yourself politely in Japanese.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "わたし", pronunciation: "watashi", translation: "I" },
      { word: "なまえ", pronunciation: "namae", translation: "Name" },
      { word: "はい", pronunciation: "hai", translation: "Yes" },
      { word: "いいえ", pronunciation: "iie", translation: "No" },
    ],
    phrases: [
      {
        text: "はじめまして",
        pronunciation: "hajimemashite",
        translation: "Nice to meet you",
      },
      {
        text: "わたしはアナです。",
        pronunciation: "watashi wa Ana desu",
        translation: "I am Ana.",
      },
    ],
    activities: [
      {
        id: "ja-introductions-1",
        type: "multiple-choice",
        question: 'What does "はい (hai)" mean?',
        options: ["No", "Yes", "Name", "I"],
        correctAnswer: "Yes",
      },
      {
        id: "ja-introductions-2",
        type: "translate",
        prompt: "Nice to meet you",
        answer: "はじめまして",
      },
      {
        id: "ja-introductions-3",
        type: "speak",
        phrase: {
          text: "わたしはアナです。",
          pronunciation: "watashi wa Ana desu",
          translation: "I am Ana.",
        },
      },
    ],
    teacherPrompt: {
      openingLine: "はじめまして, that's \"nice to meet you\"! Ready to introduce yourself?",
      instructions:
        "Picture meeting a new classmate in Japan. " +
        "Teach はじめまして (hajimemashite) first, then わたし (watashi), なまえ (namae), はい (hai) and いいえ (iie). " +
        "Say each one slowly, beat by beat, so it's easy to copy. " +
        "Next, teach 'watashi wa ___ desu' using Ana as the example, and ask the learner to use their own name. " +
        "Finish with a tiny role-play where you both introduce yourselves.",
    },
  },

  // More lessons live in one file per language
  ...spanishLessons,
  ...frenchLessons,
  ...japaneseLessons,
  ...koreanLessons,
  ...germanLessons,
  ...chineseLessons,
];

export function getLessonsByUnit(unitId: string) {
  return lessons
    .filter((lesson) => lesson.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsByLanguage(languageId: LanguageId) {
  return lessons.filter((lesson) => lesson.languageId === languageId);
}

export function getLessonById(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}

// All lessons of a language in learning order: unit by unit, then lesson by lesson
export function getOrderedLessons(languageId: LanguageId) {
  return getUnitsByLanguage(languageId).flatMap((unit) => getLessonsByUnit(unit.id));
}

// The lesson the learner opened last. Without one, it is the first lesson that is not completed yet,
// and when everything is completed it is the first lesson, so the learner can review it.
export function getCurrentLesson(
  languageId: LanguageId,
  completedLessonIds: string[],
  activeLessonId?: string | null,
) {
  const orderedLessons = getOrderedLessons(languageId);

  return (
    orderedLessons.find((lesson) => lesson.id === activeLessonId) ??
    orderedLessons.find((lesson) => !completedLessonIds.includes(lesson.id)) ??
    orderedLessons[0]
  );
}
