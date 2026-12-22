import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

export const frenchLessons: Lesson[] = [
  {
    id: "fr-daily-life",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 3,
    title: "Daily Life",
    description: "Talk about your day.",
    image: images.lessonDailyLife,
    goal: "Talk about simple everyday things in French.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Maison", translation: "House" },
      { word: "École", translation: "School" },
      { word: "Travail", translation: "Work" },
      { word: "Aujourd'hui", translation: "Today" },
    ],
    phrases: [
      { text: "Je vais à l'école.", translation: "I go to school." },
      { text: "Je travaille aujourd'hui.", translation: "I am working today." },
    ],
    activities: [
      {
        id: "fr-daily-life-1",
        type: "multiple-choice",
        question: "What does \"Maison\" mean?",
        options: ["Today", "House", "School", "Work"],
        correctAnswer: "House",
      },
      {
        id: "fr-daily-life-2",
        type: "translate",
        prompt: "I am working today.",
        answer: "Je travaille aujourd'hui.",
      },
      {
        id: "fr-daily-life-3",
        type: "speak",
        phrase: { text: "Je vais à l'école.", translation: "I go to school." },
      },
    ],
    teacherPrompt: {
      openingLine: "Bonjour ! Let's talk about your day.",
      instructions:
        "You are a friendly French teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Maison, École, Travail, Aujourd'hui. " +
        "Then practice 'Je vais à l'école.' (I go to school.) and 'Je travaille aujourd'hui.' (I am working today.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "fr-cafe",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 4,
    title: "At the Café",
    description: "Order food and drinks.",
    image: images.lessonCafe,
    goal: "Order a drink and ask for the check in French.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Café", translation: "Coffee" },
      { word: "Eau", translation: "Water" },
      { word: "Pain", translation: "Bread" },
      { word: "Thé", translation: "Tea" },
    ],
    phrases: [
      { text: "Un café, s'il vous plaît.", translation: "A coffee, please." },
      { text: "L'addition, s'il vous plaît.", translation: "The check, please." },
    ],
    activities: [
      {
        id: "fr-cafe-1",
        type: "multiple-choice",
        question: "What does \"Café\" mean?",
        options: ["Coffee", "Water", "Bread", "Tea"],
        correctAnswer: "Coffee",
      },
      {
        id: "fr-cafe-2",
        type: "translate",
        prompt: "The check, please.",
        answer: "L'addition, s'il vous plaît.",
      },
      {
        id: "fr-cafe-3",
        type: "speak",
        phrase: { text: "Un café, s'il vous plaît.", translation: "A coffee, please." },
      },
    ],
    teacherPrompt: {
      openingLine: "Bienvenue ! Imagine we are at a café in Paris.",
      instructions:
        "You are a friendly French teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Café, Eau, Pain, Thé. " +
        "Then practice 'Un café, s'il vous plaît.' (A coffee, please.) and 'L'addition, s'il vous plaît.' (The check, please.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "fr-travel",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 5,
    title: "Travel & Directions",
    description: "Find your way around.",
    image: images.lessonTravel,
    goal: "Ask where places are and follow directions in French.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Gare", translation: "Train station" },
      { word: "Gauche", translation: "Left" },
      { word: "Droite", translation: "Right" },
      { word: "Rue", translation: "Street" },
    ],
    phrases: [
      { text: "Où est la gare ?", translation: "Where is the train station?" },
      { text: "Tournez à droite.", translation: "Turn right." },
    ],
    activities: [
      {
        id: "fr-travel-1",
        type: "multiple-choice",
        question: "What does \"Gare\" mean?",
        options: ["Left", "Right", "Street", "Train station"],
        correctAnswer: "Train station",
      },
      {
        id: "fr-travel-2",
        type: "translate",
        prompt: "Turn right.",
        answer: "Tournez à droite.",
      },
      {
        id: "fr-travel-3",
        type: "speak",
        phrase: { text: "Où est la gare ?", translation: "Where is the train station?" },
      },
    ],
    teacherPrompt: {
      openingLine: "Bonjour ! Let's find our way around the city.",
      instructions:
        "You are a friendly French teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Gare, Gauche, Droite, Rue. " +
        "Then practice 'Où est la gare ?' (Where is the train station?) and 'Tournez à droite.' (Turn right.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "fr-shopping",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 6,
    title: "Shopping",
    description: "Ask prices and buy things.",
    image: images.lessonShopping,
    goal: "Ask for a price and buy something in French.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Magasin", translation: "Shop" },
      { word: "Vêtements", translation: "Clothes" },
      { word: "Argent", translation: "Money" },
      { word: "Sac", translation: "Bag" },
    ],
    phrases: [
      { text: "C'est combien ?", translation: "How much is it?" },
      { text: "Je le prends.", translation: "I'll take it." },
    ],
    activities: [
      {
        id: "fr-shopping-1",
        type: "multiple-choice",
        question: "What does \"Magasin\" mean?",
        options: ["Money", "Bag", "Shop", "Clothes"],
        correctAnswer: "Shop",
      },
      {
        id: "fr-shopping-2",
        type: "translate",
        prompt: "I'll take it.",
        answer: "Je le prends.",
      },
      {
        id: "fr-shopping-3",
        type: "speak",
        phrase: { text: "C'est combien ?", translation: "How much is it?" },
      },
    ],
    teacherPrompt: {
      openingLine: "Bienvenue ! Let's go shopping.",
      instructions:
        "You are a friendly French teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Magasin, Vêtements, Argent, Sac. " +
        "Then practice 'C'est combien ?' (How much is it?) and 'Je le prends.' (I'll take it.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "fr-family",
    unitId: "fr-unit-1",
    languageId: "french",
    order: 7,
    title: "Family & Friends",
    description: "Talk about the people you love.",
    image: images.lessonGreetings,
    goal: "Talk about your family and friends in French.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Mère", translation: "Mother" },
      { word: "Père", translation: "Father" },
      { word: "Frère", translation: "Brother" },
      { word: "Ami", translation: "Friend" },
    ],
    phrases: [
      { text: "Voici ma mère.", translation: "This is my mother." },
      { text: "J'ai un frère.", translation: "I have a brother." },
    ],
    activities: [
      {
        id: "fr-family-1",
        type: "multiple-choice",
        question: "What does \"Mère\" mean?",
        options: ["Friend", "Mother", "Father", "Brother"],
        correctAnswer: "Mother",
      },
      {
        id: "fr-family-2",
        type: "translate",
        prompt: "I have a brother.",
        answer: "J'ai un frère.",
      },
      {
        id: "fr-family-3",
        type: "speak",
        phrase: { text: "Voici ma mère.", translation: "This is my mother." },
      },
    ],
    teacherPrompt: {
      openingLine: "Bonjour ! Tell me about your family.",
      instructions:
        "You are a friendly French teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Mère, Père, Frère, Ami. " +
        "Then practice 'Voici ma mère.' (This is my mother.) and 'J'ai un frère.' (I have a brother.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
];
