import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

export const germanLessons: Lesson[] = [
  {
    id: "de-greetings",
    unitId: "de-unit-1",
    languageId: "german",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell people your name.",
    image: images.lessonGreetings,
    goal: "Greet someone and introduce yourself in German.",
    xpReward: 10,
    estimatedMinutes: 5,
    vocabulary: [
      { word: "Hallo", pronunciation: "HA-lo", translation: "Hello" },
      { word: "Danke", pronunciation: "DAHN-kuh", translation: "Thank you" },
      { word: "Name", pronunciation: "NAH-muh", translation: "Name" },
      { word: "Ja", pronunciation: "yah", translation: "Yes" },
    ],
    phrases: [
      { text: "Freut mich.", pronunciation: "froyt mikh", translation: "Nice to meet you." },
      { text: "Ich heiße Anna.", pronunciation: "ikh HY-suh A-na", translation: "My name is Anna." },
    ],
    activities: [
      {
        id: "de-greetings-1",
        type: "multiple-choice",
        question: "What does \"Hallo (HA-lo)\" mean?",
        options: ["Thank you", "Name", "Yes", "Hello"],
        correctAnswer: "Hello",
      },
      {
        id: "de-greetings-2",
        type: "translate",
        prompt: "My name is Anna.",
        answer: "Ich heiße Anna.",
      },
      {
        id: "de-greetings-3",
        type: "speak",
        phrase: { text: "Freut mich.", pronunciation: "froyt mikh", translation: "Nice to meet you." },
      },
    ],
    teacherPrompt: {
      openingLine: "Hallo! Let's learn how to say hello in German.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Hallo (HA-lo), Danke (DAHN-kuh), Name (NAH-muh), Ja (yah). " +
        "Then practice 'Freut mich.' (froyt mikh) and 'Ich heiße Anna.' (ikh HY-suh A-na). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "de-daily-life",
    unitId: "de-unit-1",
    languageId: "german",
    order: 2,
    title: "Daily Life",
    description: "Talk about your day.",
    image: images.lessonDailyLife,
    goal: "Talk about simple everyday things in German.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Haus", pronunciation: "house", translation: "House" },
      { word: "Schule", pronunciation: "SHOO-luh", translation: "School" },
      { word: "Arbeit", pronunciation: "AR-byte", translation: "Work" },
      { word: "Heute", pronunciation: "HOY-tuh", translation: "Today" },
    ],
    phrases: [
      { text: "Ich gehe zur Schule.", pronunciation: "ikh GAY-uh tsoor SHOO-luh", translation: "I go to school." },
      { text: "Heute arbeite ich.", pronunciation: "HOY-tuh AR-by-tuh ikh", translation: "I am working today." },
    ],
    activities: [
      {
        id: "de-daily-life-1",
        type: "multiple-choice",
        question: "What does \"Haus (house)\" mean?",
        options: ["Work", "Today", "House", "School"],
        correctAnswer: "House",
      },
      {
        id: "de-daily-life-2",
        type: "translate",
        prompt: "I am working today.",
        answer: "Heute arbeite ich.",
      },
      {
        id: "de-daily-life-3",
        type: "speak",
        phrase: { text: "Ich gehe zur Schule.", pronunciation: "ikh GAY-uh tsoor SHOO-luh", translation: "I go to school." },
      },
    ],
    teacherPrompt: {
      openingLine: "Hallo! Let's talk about your day.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Haus (house), Schule (SHOO-luh), Arbeit (AR-byte), Heute (HOY-tuh). " +
        "Then practice 'Ich gehe zur Schule.' (ikh GAY-uh tsoor SHOO-luh) and 'Heute arbeite ich.' (HOY-tuh AR-by-tuh ikh). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "de-cafe",
    unitId: "de-unit-1",
    languageId: "german",
    order: 3,
    title: "At the Café",
    description: "Order food and drinks.",
    image: images.lessonCafe,
    goal: "Order a drink and ask for the check in German.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Kaffee", pronunciation: "KA-fay", translation: "Coffee" },
      { word: "Wasser", pronunciation: "VA-ser", translation: "Water" },
      { word: "Brot", pronunciation: "broht", translation: "Bread" },
      { word: "Tee", pronunciation: "tay", translation: "Tea" },
    ],
    phrases: [
      { text: "Einen Kaffee, bitte.", pronunciation: "EYE-nen KA-fay BIT-uh", translation: "A coffee, please." },
      { text: "Die Rechnung, bitte.", pronunciation: "dee REKH-noong BIT-uh", translation: "The check, please." },
    ],
    activities: [
      {
        id: "de-cafe-1",
        type: "multiple-choice",
        question: "What does \"Kaffee (KA-fay)\" mean?",
        options: ["Tea", "Coffee", "Water", "Bread"],
        correctAnswer: "Coffee",
      },
      {
        id: "de-cafe-2",
        type: "translate",
        prompt: "The check, please.",
        answer: "Die Rechnung, bitte.",
      },
      {
        id: "de-cafe-3",
        type: "speak",
        phrase: { text: "Einen Kaffee, bitte.", pronunciation: "EYE-nen KA-fay BIT-uh", translation: "A coffee, please." },
      },
    ],
    teacherPrompt: {
      openingLine: "Willkommen! Imagine we are at a café in Berlin.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Kaffee (KA-fay), Wasser (VA-ser), Brot (broht), Tee (tay). " +
        "Then practice 'Einen Kaffee, bitte.' (EYE-nen KA-fay BIT-uh) and 'Die Rechnung, bitte.' (dee REKH-noong BIT-uh). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "de-travel",
    unitId: "de-unit-1",
    languageId: "german",
    order: 4,
    title: "Travel & Directions",
    description: "Find your way around.",
    image: images.lessonTravel,
    goal: "Ask where places are and follow directions in German.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Bahnhof", pronunciation: "BAHN-hohf", translation: "Train station" },
      { word: "Links", pronunciation: "links", translation: "Left" },
      { word: "Rechts", pronunciation: "rekhts", translation: "Right" },
      { word: "Straße", pronunciation: "SHTRAH-suh", translation: "Street" },
    ],
    phrases: [
      { text: "Wo ist der Bahnhof?", pronunciation: "voh ist dair BAHN-hohf", translation: "Where is the train station?" },
      { text: "Gehen Sie nach links.", pronunciation: "GAY-en zee nakh links", translation: "Go to the left." },
    ],
    activities: [
      {
        id: "de-travel-1",
        type: "multiple-choice",
        question: "What does \"Bahnhof (BAHN-hohf)\" mean?",
        options: ["Train station", "Left", "Right", "Street"],
        correctAnswer: "Train station",
      },
      {
        id: "de-travel-2",
        type: "translate",
        prompt: "Go to the left.",
        answer: "Gehen Sie nach links.",
      },
      {
        id: "de-travel-3",
        type: "speak",
        phrase: { text: "Wo ist der Bahnhof?", pronunciation: "voh ist dair BAHN-hohf", translation: "Where is the train station?" },
      },
    ],
    teacherPrompt: {
      openingLine: "Hallo! Let's find our way around the city.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Bahnhof (BAHN-hohf), Links (links), Rechts (rekhts), Straße (SHTRAH-suh). " +
        "Then practice 'Wo ist der Bahnhof?' (voh ist dair BAHN-hohf) and 'Gehen Sie nach links.' (GAY-en zee nakh links). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "de-shopping",
    unitId: "de-unit-1",
    languageId: "german",
    order: 5,
    title: "Shopping",
    description: "Ask prices and buy things.",
    image: images.lessonShopping,
    goal: "Ask for a price and buy something in German.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "Geschäft", pronunciation: "guh-SHEFT", translation: "Shop" },
      { word: "Kleidung", pronunciation: "KLY-doong", translation: "Clothes" },
      { word: "Geld", pronunciation: "gelt", translation: "Money" },
      { word: "Tasche", pronunciation: "TA-shuh", translation: "Bag" },
    ],
    phrases: [
      { text: "Was kostet das?", pronunciation: "vas KOS-tet das", translation: "How much is this?" },
      { text: "Ich nehme das.", pronunciation: "ikh NAY-muh das", translation: "I'll take this one." },
    ],
    activities: [
      {
        id: "de-shopping-1",
        type: "multiple-choice",
        question: "What does \"Geschäft (guh-SHEFT)\" mean?",
        options: ["Clothes", "Money", "Bag", "Shop"],
        correctAnswer: "Shop",
      },
      {
        id: "de-shopping-2",
        type: "translate",
        prompt: "I'll take this one.",
        answer: "Ich nehme das.",
      },
      {
        id: "de-shopping-3",
        type: "speak",
        phrase: { text: "Was kostet das?", pronunciation: "vas KOS-tet das", translation: "How much is this?" },
      },
    ],
    teacherPrompt: {
      openingLine: "Willkommen! Let's go shopping.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Geschäft (guh-SHEFT), Kleidung (KLY-doong), Geld (gelt), Tasche (TA-shuh). " +
        "Then practice 'Was kostet das?' (vas KOS-tet das) and 'Ich nehme das.' (ikh NAY-muh das). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "de-family",
    unitId: "de-unit-1",
    languageId: "german",
    order: 6,
    title: "Family & Friends",
    description: "Talk about the people you love.",
    image: images.lessonGreetings,
    goal: "Talk about your family and friends in German.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Mutter", pronunciation: "MOO-ter", translation: "Mother" },
      { word: "Vater", pronunciation: "FAH-ter", translation: "Father" },
      { word: "Bruder", pronunciation: "BROO-der", translation: "Brother" },
      { word: "Freund", pronunciation: "froynt", translation: "Friend" },
    ],
    phrases: [
      { text: "Das ist meine Mutter.", pronunciation: "das ist MY-nuh MOO-ter", translation: "This is my mother." },
      { text: "Ich habe einen Bruder.", pronunciation: "ikh HAH-buh EYE-nen BROO-der", translation: "I have a brother." },
    ],
    activities: [
      {
        id: "de-family-1",
        type: "multiple-choice",
        question: "What does \"Mutter (MOO-ter)\" mean?",
        options: ["Brother", "Friend", "Mother", "Father"],
        correctAnswer: "Mother",
      },
      {
        id: "de-family-2",
        type: "translate",
        prompt: "I have a brother.",
        answer: "Ich habe einen Bruder.",
      },
      {
        id: "de-family-3",
        type: "speak",
        phrase: { text: "Das ist meine Mutter.", pronunciation: "das ist MY-nuh MOO-ter", translation: "This is my mother." },
      },
    ],
    teacherPrompt: {
      openingLine: "Hallo! Tell me about your family.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Mutter (MOO-ter), Vater (FAH-ter), Bruder (BROO-der), Freund (froynt). " +
        "Then practice 'Das ist meine Mutter.' (This is my mother.) and 'Ich habe einen Bruder.' (I have a brother.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "de-numbers",
    unitId: "de-unit-1",
    languageId: "german",
    order: 7,
    title: "Numbers & Time",
    description: "Count and talk about time.",
    image: images.lessonShopping,
    goal: "Count to three and ask the time in German.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "Eins", pronunciation: "eyns", translation: "One" },
      { word: "Zwei", pronunciation: "tsvy", translation: "Two" },
      { word: "Drei", pronunciation: "dry", translation: "Three" },
      { word: "Zeit", pronunciation: "tsyt", translation: "Time" },
    ],
    phrases: [
      { text: "Wie spät ist es?", pronunciation: "vee shpayt ist es", translation: "What time is it?" },
      { text: "Es ist zwei Uhr.", pronunciation: "es ist tsvy oor", translation: "It is two o'clock." },
    ],
    activities: [
      {
        id: "de-numbers-1",
        type: "multiple-choice",
        question: "What does \"Eins (eyns)\" mean?",
        options: ["Time", "One", "Two", "Three"],
        correctAnswer: "One",
      },
      {
        id: "de-numbers-2",
        type: "translate",
        prompt: "It is two o'clock.",
        answer: "Es ist zwei Uhr.",
      },
      {
        id: "de-numbers-3",
        type: "speak",
        phrase: { text: "Wie spät ist es?", pronunciation: "vee shpayt ist es", translation: "What time is it?" },
      },
    ],
    teacherPrompt: {
      openingLine: "Hallo! Let's count together.",
      instructions:
        "You are a friendly German teacher for a beginner who speaks English. " +
        "Teach these words one at a time: Eins (eyns), Zwei (tsvy), Drei (dry), Zeit (tsyt). " +
        "Then practice 'Wie spät ist es?' (What time is it?) and 'Es ist zwei Uhr.' (It is two o'clock.). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
];
