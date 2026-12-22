import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

export const spanishLessons: Lesson[] = [
  {
    id: "es-daily-life",
    unitId: "es-unit-2",
    languageId: "spanish",
    order: 2,
    title: "Daily Life",
    description: "Talk about your day.",
    image: images.lessonDailyLife,
    goal: "Talk about simple everyday things in Spanish.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Casa", translation: "House" },
      { word: "Escuela", translation: "School" },
      { word: "Trabajo", translation: "Work" },
      { word: "Hoy", translation: "Today" },
    ],
    phrases: [
      { text: "Voy a la escuela.", translation: "I go to school." },
      { text: "Hoy trabajo.", translation: "I am working today." },
    ],
    activities: [
      {
        id: "es-daily-life-1",
        type: "multiple-choice",
        question: "What does \"Casa\" mean?",
        options: ["Work", "Today", "House", "School"],
        correctAnswer: "House",
      },
      {
        id: "es-daily-life-2",
        type: "translate",
        prompt: "I am working today.",
        answer: "Hoy trabajo.",
      },
      {
        id: "es-daily-life-3",
        type: "speak",
        phrase: { text: "Voy a la escuela.", translation: "I go to school." },
      },
    ],
    teacherPrompt: {
      openingLine: "¡Hola! Let's talk about your day.",
      instructions:
        "You are a friendly Spanish teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Casa, Escuela, Trabajo, Hoy. " +
        "Then practice 'Voy a la escuela.' (I go to school.) and 'Hoy trabajo.' (I am working today.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "es-travel",
    unitId: "es-unit-2",
    languageId: "spanish",
    order: 3,
    title: "Travel & Directions",
    description: "Find your way around.",
    image: images.lessonTravel,
    goal: "Ask where places are and follow directions in Spanish.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Estación", translation: "Station" },
      { word: "Izquierda", translation: "Left" },
      { word: "Derecha", translation: "Right" },
      { word: "Calle", translation: "Street" },
    ],
    phrases: [
      { text: "¿Dónde está la estación?", translation: "Where is the station?" },
      { text: "Gire a la derecha.", translation: "Turn right." },
    ],
    activities: [
      {
        id: "es-travel-1",
        type: "multiple-choice",
        question: "What does \"Estación\" mean?",
        options: ["Street", "Station", "Left", "Right"],
        correctAnswer: "Station",
      },
      {
        id: "es-travel-2",
        type: "translate",
        prompt: "Turn right.",
        answer: "Gire a la derecha.",
      },
      {
        id: "es-travel-3",
        type: "speak",
        phrase: { text: "¿Dónde está la estación?", translation: "Where is the station?" },
      },
    ],
    teacherPrompt: {
      openingLine: "¡Hola! Let's find our way around the city.",
      instructions:
        "You are a friendly Spanish teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Estación, Izquierda, Derecha, Calle. " +
        "Then practice '¿Dónde está la estación?' (Where is the station?) and 'Gire a la derecha.' (Turn right.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "es-shopping",
    unitId: "es-unit-2",
    languageId: "spanish",
    order: 4,
    title: "Shopping",
    description: "Ask prices and buy things.",
    image: images.lessonShopping,
    goal: "Ask for a price and buy something in Spanish.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Tienda", translation: "Shop" },
      { word: "Ropa", translation: "Clothes" },
      { word: "Dinero", translation: "Money" },
      { word: "Bolsa", translation: "Bag" },
    ],
    phrases: [
      { text: "¿Cuánto cuesta?", translation: "How much is it?" },
      { text: "Me lo llevo.", translation: "I'll take it." },
    ],
    activities: [
      {
        id: "es-shopping-1",
        type: "multiple-choice",
        question: "What does \"Tienda\" mean?",
        options: ["Shop", "Clothes", "Money", "Bag"],
        correctAnswer: "Shop",
      },
      {
        id: "es-shopping-2",
        type: "translate",
        prompt: "I'll take it.",
        answer: "Me lo llevo.",
      },
      {
        id: "es-shopping-3",
        type: "speak",
        phrase: { text: "¿Cuánto cuesta?", translation: "How much is it?" },
      },
    ],
    teacherPrompt: {
      openingLine: "¡Bienvenido! Let's go shopping.",
      instructions:
        "You are a friendly Spanish teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Tienda, Ropa, Dinero, Bolsa. " +
        "Then practice '¿Cuánto cuesta?' (How much is it?) and 'Me lo llevo.' (I'll take it.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "es-family",
    unitId: "es-unit-2",
    languageId: "spanish",
    order: 5,
    title: "Family & Friends",
    description: "Talk about the people you love.",
    image: images.lessonGreetings,
    goal: "Talk about your family and friends in Spanish.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Madre", translation: "Mother" },
      { word: "Padre", translation: "Father" },
      { word: "Hermano", translation: "Brother" },
      { word: "Amigo", translation: "Friend" },
    ],
    phrases: [
      { text: "Esta es mi madre.", translation: "This is my mother." },
      { text: "Tengo un hermano.", translation: "I have a brother." },
    ],
    activities: [
      {
        id: "es-family-1",
        type: "multiple-choice",
        question: "What does \"Madre\" mean?",
        options: ["Father", "Brother", "Friend", "Mother"],
        correctAnswer: "Mother",
      },
      {
        id: "es-family-2",
        type: "translate",
        prompt: "I have a brother.",
        answer: "Tengo un hermano.",
      },
      {
        id: "es-family-3",
        type: "speak",
        phrase: { text: "Esta es mi madre.", translation: "This is my mother." },
      },
    ],
    teacherPrompt: {
      openingLine: "¡Hola! Tell me about your family.",
      instructions:
        "You are a friendly Spanish teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Madre, Padre, Hermano, Amigo. " +
        "Then practice 'Esta es mi madre.' (This is my mother.) and 'Tengo un hermano.' (I have a brother.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
];
