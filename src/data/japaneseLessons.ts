import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

export const japaneseLessons: Lesson[] = [
  {
    id: "ja-daily-life",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 3,
    title: "Daily Life",
    description: "Talk about your day.",
    image: images.lessonDailyLife,
    goal: "Talk about simple everyday things in Japanese.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "いえ", pronunciation: "ie", translation: "House" },
      { word: "がっこう", pronunciation: "gakkou", translation: "School" },
      { word: "しごと", pronunciation: "shigoto", translation: "Work" },
      { word: "きょう", pronunciation: "kyou", translation: "Today" },
    ],
    phrases: [
      { text: "がっこうに いきます", pronunciation: "gakkou ni ikimasu", translation: "I go to school" },
      { text: "きょうは いそがしいです", pronunciation: "kyou wa isogashii desu", translation: "I am busy today" },
    ],
    activities: [
      {
        id: "ja-daily-life-1",
        type: "multiple-choice",
        question: "What does \"いえ (ie)\" mean?",
        options: ["Today", "House", "School", "Work"],
        correctAnswer: "House",
      },
      {
        id: "ja-daily-life-2",
        type: "translate",
        prompt: "I am busy today",
        answer: "きょうは いそがしいです",
      },
      {
        id: "ja-daily-life-3",
        type: "speak",
        phrase: { text: "がっこうに いきます", pronunciation: "gakkou ni ikimasu", translation: "I go to school" },
      },
    ],
    teacherPrompt: {
      openingLine: "こんにちは! Let's talk about your day.",
      instructions:
        "You are a friendly Japanese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: いえ (ie), がっこう (gakkou), しごと (shigoto), きょう (kyou). " +
        "Then practice 'がっこうに いきます' (I go to school) and 'きょうは いそがしいです' (I am busy today). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ja-cafe",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 4,
    title: "At the Café",
    description: "Order food and drinks.",
    image: images.lessonCafe,
    goal: "Order a drink and ask for the check in Japanese.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "コーヒー", pronunciation: "koohii", translation: "Coffee" },
      { word: "みず", pronunciation: "mizu", translation: "Water" },
      { word: "パン", pronunciation: "pan", translation: "Bread" },
      { word: "おちゃ", pronunciation: "ocha", translation: "Tea" },
    ],
    phrases: [
      { text: "コーヒーを ください", pronunciation: "koohii o kudasai", translation: "Coffee, please" },
      { text: "おかいけい おねがいします", pronunciation: "okaikei onegaishimasu", translation: "The check, please" },
    ],
    activities: [
      {
        id: "ja-cafe-1",
        type: "multiple-choice",
        question: "What does \"コーヒー (koohii)\" mean?",
        options: ["Coffee", "Water", "Bread", "Tea"],
        correctAnswer: "Coffee",
      },
      {
        id: "ja-cafe-2",
        type: "translate",
        prompt: "The check, please",
        answer: "おかいけい おねがいします",
      },
      {
        id: "ja-cafe-3",
        type: "speak",
        phrase: { text: "コーヒーを ください", pronunciation: "koohii o kudasai", translation: "Coffee, please" },
      },
    ],
    teacherPrompt: {
      openingLine: "いらっしゃいませ! Imagine we are at a café in Tokyo.",
      instructions:
        "You are a friendly Japanese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: コーヒー (koohii), みず (mizu), パン (pan), おちゃ (ocha). " +
        "Then practice 'コーヒーを ください' (Coffee, please) and 'おかいけい おねがいします' (The check, please). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ja-travel",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 5,
    title: "Travel & Directions",
    description: "Find your way around.",
    image: images.lessonTravel,
    goal: "Ask where places are and follow directions in Japanese.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "えき", pronunciation: "eki", translation: "Station" },
      { word: "ひだり", pronunciation: "hidari", translation: "Left" },
      { word: "みぎ", pronunciation: "migi", translation: "Right" },
      { word: "トイレ", pronunciation: "toire", translation: "Restroom" },
    ],
    phrases: [
      { text: "えきは どこですか", pronunciation: "eki wa doko desu ka", translation: "Where is the station?" },
      { text: "みぎに まがってください", pronunciation: "migi ni magatte kudasai", translation: "Please turn right" },
    ],
    activities: [
      {
        id: "ja-travel-1",
        type: "multiple-choice",
        question: "What does \"えき (eki)\" mean?",
        options: ["Left", "Right", "Restroom", "Station"],
        correctAnswer: "Station",
      },
      {
        id: "ja-travel-2",
        type: "translate",
        prompt: "Please turn right",
        answer: "みぎに まがってください",
      },
      {
        id: "ja-travel-3",
        type: "speak",
        phrase: { text: "えきは どこですか", pronunciation: "eki wa doko desu ka", translation: "Where is the station?" },
      },
    ],
    teacherPrompt: {
      openingLine: "こんにちは! Let's find our way around the city.",
      instructions:
        "You are a friendly Japanese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: えき (eki), ひだり (hidari), みぎ (migi), トイレ (toire). " +
        "Then practice 'えきは どこですか' (Where is the station?) and 'みぎに まがってください' (Please turn right). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ja-shopping",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 6,
    title: "Shopping",
    description: "Ask prices and buy things.",
    image: images.lessonShopping,
    goal: "Ask for a price and buy something in Japanese.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "みせ", pronunciation: "mise", translation: "Shop" },
      { word: "ふく", pronunciation: "fuku", translation: "Clothes" },
      { word: "おかね", pronunciation: "okane", translation: "Money" },
      { word: "かばん", pronunciation: "kaban", translation: "Bag" },
    ],
    phrases: [
      { text: "これは いくらですか", pronunciation: "kore wa ikura desu ka", translation: "How much is this?" },
      { text: "これを ください", pronunciation: "kore o kudasai", translation: "I'll take this one" },
    ],
    activities: [
      {
        id: "ja-shopping-1",
        type: "multiple-choice",
        question: "What does \"みせ (mise)\" mean?",
        options: ["Money", "Bag", "Shop", "Clothes"],
        correctAnswer: "Shop",
      },
      {
        id: "ja-shopping-2",
        type: "translate",
        prompt: "I'll take this one",
        answer: "これを ください",
      },
      {
        id: "ja-shopping-3",
        type: "speak",
        phrase: { text: "これは いくらですか", pronunciation: "kore wa ikura desu ka", translation: "How much is this?" },
      },
    ],
    teacherPrompt: {
      openingLine: "いらっしゃいませ! Let's go shopping.",
      instructions:
        "You are a friendly Japanese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: みせ (mise), ふく (fuku), おかね (okane), かばん (kaban). " +
        "Then practice 'これは いくらですか' (How much is this?) and 'これを ください' (I'll take this one). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ja-family",
    unitId: "ja-unit-1",
    languageId: "japanese",
    order: 7,
    title: "Family & Friends",
    description: "Talk about the people you love.",
    image: images.lessonGreetings,
    goal: "Talk about your family and friends in Japanese.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "はは", pronunciation: "haha", translation: "Mother" },
      { word: "ちち", pronunciation: "chichi", translation: "Father" },
      { word: "きょうだい", pronunciation: "kyoudai", translation: "Siblings" },
      { word: "ともだち", pronunciation: "tomodachi", translation: "Friend" },
    ],
    phrases: [
      { text: "これは ははです", pronunciation: "kore wa haha desu", translation: "This is my mother" },
      { text: "ともだちが います", pronunciation: "tomodachi ga imasu", translation: "I have a friend" },
    ],
    activities: [
      {
        id: "ja-family-1",
        type: "multiple-choice",
        question: "What does \"はは (haha)\" mean?",
        options: ["Friend", "Mother", "Father", "Siblings"],
        correctAnswer: "Mother",
      },
      {
        id: "ja-family-2",
        type: "translate",
        prompt: "I have a friend",
        answer: "ともだちが います",
      },
      {
        id: "ja-family-3",
        type: "speak",
        phrase: { text: "これは ははです", pronunciation: "kore wa haha desu", translation: "This is my mother" },
      },
    ],
    teacherPrompt: {
      openingLine: "こんにちは! Tell me about your family.",
      instructions:
        "You are a friendly Japanese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: はは (haha), ちち (chichi), きょうだい (kyoudai), ともだち (tomodachi). " +
        "Then practice 'これは ははです' (This is my mother) and 'ともだちが います' (I have a friend). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
];
