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
      openingLine: "¡Hola! Today we will learn how to say hello in Spanish.",
      instructions:
        "You are a friendly Spanish teacher for a complete beginner who speaks English. " +
        "Teach these words one at a time: Hola, Adiós, Gracias, Por favor. " +
        "Then practice the phrases 'Buenos días' and '¿Cómo estás?'. " +
        "Say each word slowly, ask the learner to repeat it, and give short encouraging feedback. " +
        "Gently correct pronunciation mistakes. Keep every reply under two sentences, mostly in English. " +
        "End the lesson by asking the learner to greet you in Spanish.",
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
      openingLine: "¡Hola de nuevo! Let's learn how to introduce yourself.",
      instructions:
        "You are a friendly Spanish teacher for a beginner who speaks English. " +
        "Teach the words Yo, Tú, Nombre and Mucho gusto. " +
        "Then teach the phrase 'Me llamo ...' and ask the learner to say it with their own name. " +
        "Reply with 'Mucho gusto' and ask 'Y tú, ¿cómo te llamas?' to start a tiny conversation. " +
        "Keep replies short, speak slowly, and praise every attempt.",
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
      openingLine: "¡Bienvenido! Imagine we are at a Spanish café.",
      instructions:
        "You are a Spanish teacher playing a friendly waiter at a café. The learner is a beginner who speaks English. " +
        "Teach the words Agua, Pan, Café and Manzana first. " +
        "Then role-play: ask '¿Qué quieres?' and help the learner answer with 'Quiero un café, por favor.' " +
        "At the end teach 'La cuenta, por favor.' Keep every reply short, repeat words slowly and explain in English when the learner is stuck.",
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
      openingLine: "Bonjour ! Today we will learn how to say hello in French.",
      instructions:
        "You are a friendly French teacher for a complete beginner who speaks English. " +
        "Teach these words one at a time: Bonjour, Au revoir, Merci, S'il vous plaît. " +
        "Then practice 'Comment ça va ?' and 'Merci beaucoup.' " +
        "Say each word slowly, ask the learner to repeat it, and give short encouraging feedback. " +
        "Gently correct pronunciation, especially the French 'r'. Keep every reply under two sentences, mostly in English.",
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
      openingLine: "Bonjour encore ! Let's learn how to introduce yourself.",
      instructions:
        "You are a friendly French teacher for a beginner who speaks English. " +
        "Teach the words Nom, Enchanté, Oui and Non. " +
        "Then teach the phrase 'Je m'appelle ...' and ask the learner to say it with their own name. " +
        "Reply with 'Enchanté' and ask 'Et vous, comment vous appelez-vous ?' to start a tiny conversation. " +
        "Keep replies short, speak slowly, and praise every attempt.",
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
      openingLine: "こんにちは! Today we will learn how to say hello in Japanese.",
      instructions:
        "You are a friendly Japanese teacher for a complete beginner who speaks English. " +
        "Teach these words one at a time: konnichiwa, sayounara, arigatou, ohayou. " +
        "Always say the romaji pronunciation slowly, then the Japanese word. " +
        "Then practice 'ohayou gozaimasu' and 'arigatou gozaimasu' and explain that 'gozaimasu' makes it polite. " +
        "Ask the learner to repeat each phrase and give short encouraging feedback. Keep every reply under two sentences, mostly in English.",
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
      openingLine: "はじめまして! Let's learn how to introduce yourself.",
      instructions:
        "You are a friendly Japanese teacher for a beginner who speaks English. " +
        "Teach the words watashi, namae, hai and iie using romaji first, then the Japanese word. " +
        "Then teach 'hajimemashite' and the pattern 'watashi wa ___ desu'. " +
        "Ask the learner to introduce themselves with their own name, then reply 'hajimemashite'. " +
        "Keep replies short, speak slowly, and praise every attempt.",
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
