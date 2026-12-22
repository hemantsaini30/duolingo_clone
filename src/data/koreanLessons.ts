import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

export const koreanLessons: Lesson[] = [
  {
    id: "ko-greetings",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell people your name.",
    image: images.lessonGreetings,
    goal: "Greet someone and introduce yourself in Korean.",
    xpReward: 10,
    estimatedMinutes: 5,
    vocabulary: [
      { word: "안녕하세요", pronunciation: "annyeonghaseyo", translation: "Hello" },
      { word: "감사합니다", pronunciation: "gamsahamnida", translation: "Thank you" },
      { word: "이름", pronunciation: "ireum", translation: "Name" },
      { word: "네", pronunciation: "ne", translation: "Yes" },
    ],
    phrases: [
      { text: "만나서 반가워요", pronunciation: "mannaseo bangawoyo", translation: "Nice to meet you" },
      { text: "저는 아나예요", pronunciation: "jeoneun Ana-yeyo", translation: "I am Ana" },
    ],
    activities: [
      {
        id: "ko-greetings-1",
        type: "multiple-choice",
        question: "What does \"안녕하세요 (annyeonghaseyo)\" mean?",
        options: ["Thank you", "Name", "Yes", "Hello"],
        correctAnswer: "Hello",
      },
      {
        id: "ko-greetings-2",
        type: "translate",
        prompt: "I am Ana",
        answer: "저는 아나예요",
      },
      {
        id: "ko-greetings-3",
        type: "speak",
        phrase: { text: "만나서 반가워요", pronunciation: "mannaseo bangawoyo", translation: "Nice to meet you" },
      },
    ],
    teacherPrompt: {
      openingLine: "안녕하세요! Let's learn how to say hello in Korean.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 안녕하세요 (annyeonghaseyo), 감사합니다 (gamsahamnida), 이름 (ireum), 네 (ne). " +
        "Then practice '만나서 반가워요' (mannaseo bangawoyo) and '저는 아나예요' (jeoneun Ana-yeyo). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ko-daily-life",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 2,
    title: "Daily Life",
    description: "Talk about your day.",
    image: images.lessonDailyLife,
    goal: "Talk about simple everyday things in Korean.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "집", pronunciation: "jip", translation: "Home" },
      { word: "학교", pronunciation: "hakgyo", translation: "School" },
      { word: "일", pronunciation: "il", translation: "Work" },
      { word: "오늘", pronunciation: "oneul", translation: "Today" },
    ],
    phrases: [
      { text: "학교에 가요", pronunciation: "hakgyoe gayo", translation: "I go to school" },
      { text: "오늘은 바빠요", pronunciation: "oneureun bappayo", translation: "I am busy today" },
    ],
    activities: [
      {
        id: "ko-daily-life-1",
        type: "multiple-choice",
        question: "What does \"집 (jip)\" mean?",
        options: ["Work", "Today", "Home", "School"],
        correctAnswer: "Home",
      },
      {
        id: "ko-daily-life-2",
        type: "translate",
        prompt: "I am busy today",
        answer: "오늘은 바빠요",
      },
      {
        id: "ko-daily-life-3",
        type: "speak",
        phrase: { text: "학교에 가요", pronunciation: "hakgyoe gayo", translation: "I go to school" },
      },
    ],
    teacherPrompt: {
      openingLine: "안녕하세요! Let's talk about your day.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 집 (jip), 학교 (hakgyo), 일 (il), 오늘 (oneul). " +
        "Then practice '학교에 가요' (hakgyoe gayo) and '오늘은 바빠요' (oneureun bappayo). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ko-cafe",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 3,
    title: "At the Café",
    description: "Order food and drinks.",
    image: images.lessonCafe,
    goal: "Order a drink and ask for the check in Korean.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "커피", pronunciation: "keopi", translation: "Coffee" },
      { word: "물", pronunciation: "mul", translation: "Water" },
      { word: "빵", pronunciation: "ppang", translation: "Bread" },
      { word: "차", pronunciation: "cha", translation: "Tea" },
    ],
    phrases: [
      { text: "커피 주세요", pronunciation: "keopi juseyo", translation: "Coffee, please" },
      { text: "계산해 주세요", pronunciation: "gyesanhae juseyo", translation: "The check, please" },
    ],
    activities: [
      {
        id: "ko-cafe-1",
        type: "multiple-choice",
        question: "What does \"커피 (keopi)\" mean?",
        options: ["Tea", "Coffee", "Water", "Bread"],
        correctAnswer: "Coffee",
      },
      {
        id: "ko-cafe-2",
        type: "translate",
        prompt: "The check, please",
        answer: "계산해 주세요",
      },
      {
        id: "ko-cafe-3",
        type: "speak",
        phrase: { text: "커피 주세요", pronunciation: "keopi juseyo", translation: "Coffee, please" },
      },
    ],
    teacherPrompt: {
      openingLine: "어서 오세요! Imagine we are at a café in Seoul.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 커피 (keopi), 물 (mul), 빵 (ppang), 차 (cha). " +
        "Then practice '커피 주세요' (keopi juseyo) and '계산해 주세요' (gyesanhae juseyo). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ko-travel",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 4,
    title: "Travel & Directions",
    description: "Find your way around.",
    image: images.lessonTravel,
    goal: "Ask where places are and follow directions in Korean.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "역", pronunciation: "yeok", translation: "Station" },
      { word: "왼쪽", pronunciation: "oenjjok", translation: "Left" },
      { word: "오른쪽", pronunciation: "oreunjjok", translation: "Right" },
      { word: "화장실", pronunciation: "hwajangsil", translation: "Restroom" },
    ],
    phrases: [
      { text: "역이 어디예요?", pronunciation: "yeogi eodiyeyo?", translation: "Where is the station?" },
      { text: "오른쪽으로 가세요", pronunciation: "oreunjjogeuro gaseyo", translation: "Go to the right" },
    ],
    activities: [
      {
        id: "ko-travel-1",
        type: "multiple-choice",
        question: "What does \"역 (yeok)\" mean?",
        options: ["Station", "Left", "Right", "Restroom"],
        correctAnswer: "Station",
      },
      {
        id: "ko-travel-2",
        type: "translate",
        prompt: "Go to the right",
        answer: "오른쪽으로 가세요",
      },
      {
        id: "ko-travel-3",
        type: "speak",
        phrase: { text: "역이 어디예요?", pronunciation: "yeogi eodiyeyo?", translation: "Where is the station?" },
      },
    ],
    teacherPrompt: {
      openingLine: "안녕하세요! Let's find our way around the city.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 역 (yeok), 왼쪽 (oenjjok), 오른쪽 (oreunjjok), 화장실 (hwajangsil). " +
        "Then practice '역이 어디예요?' (yeogi eodiyeyo?) and '오른쪽으로 가세요' (oreunjjogeuro gaseyo). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ko-shopping",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 5,
    title: "Shopping",
    description: "Ask prices and buy things.",
    image: images.lessonShopping,
    goal: "Ask for a price and buy something in Korean.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "가게", pronunciation: "gage", translation: "Shop" },
      { word: "옷", pronunciation: "ot", translation: "Clothes" },
      { word: "돈", pronunciation: "don", translation: "Money" },
      { word: "가방", pronunciation: "gabang", translation: "Bag" },
    ],
    phrases: [
      { text: "이거 얼마예요?", pronunciation: "igeo eolmayeyo?", translation: "How much is this?" },
      { text: "이거 주세요", pronunciation: "igeo juseyo", translation: "I'll take this one" },
    ],
    activities: [
      {
        id: "ko-shopping-1",
        type: "multiple-choice",
        question: "What does \"가게 (gage)\" mean?",
        options: ["Clothes", "Money", "Bag", "Shop"],
        correctAnswer: "Shop",
      },
      {
        id: "ko-shopping-2",
        type: "translate",
        prompt: "I'll take this one",
        answer: "이거 주세요",
      },
      {
        id: "ko-shopping-3",
        type: "speak",
        phrase: { text: "이거 얼마예요?", pronunciation: "igeo eolmayeyo?", translation: "How much is this?" },
      },
    ],
    teacherPrompt: {
      openingLine: "어서 오세요! Let's go shopping.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 가게 (gage), 옷 (ot), 돈 (don), 가방 (gabang). " +
        "Then practice '이거 얼마예요?' (igeo eolmayeyo?) and '이거 주세요' (igeo juseyo). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ko-family",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 6,
    title: "Family & Friends",
    description: "Talk about the people you love.",
    image: images.lessonGreetings,
    goal: "Talk about your family and friends in Korean.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "엄마", pronunciation: "eomma", translation: "Mom" },
      { word: "아빠", pronunciation: "appa", translation: "Dad" },
      { word: "동생", pronunciation: "dongsaeng", translation: "Younger sibling" },
      { word: "친구", pronunciation: "chingu", translation: "Friend" },
    ],
    phrases: [
      { text: "우리 엄마예요", pronunciation: "uri eommayeyo", translation: "This is my mom" },
      { text: "친구가 있어요", pronunciation: "chinguga isseoyo", translation: "I have a friend" },
    ],
    activities: [
      {
        id: "ko-family-1",
        type: "multiple-choice",
        question: "What does \"엄마 (eomma)\" mean?",
        options: ["Younger sibling", "Friend", "Mom", "Dad"],
        correctAnswer: "Mom",
      },
      {
        id: "ko-family-2",
        type: "translate",
        prompt: "I have a friend",
        answer: "친구가 있어요",
      },
      {
        id: "ko-family-3",
        type: "speak",
        phrase: { text: "우리 엄마예요", pronunciation: "uri eommayeyo", translation: "This is my mom" },
      },
    ],
    teacherPrompt: {
      openingLine: "안녕하세요! Tell me about your family.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 엄마 (eomma), 아빠 (appa), 동생 (dongsaeng), 친구 (chingu). " +
        "Then practice '우리 엄마예요' (This is my mom) and '친구가 있어요' (I have a friend). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "ko-numbers",
    unitId: "ko-unit-1",
    languageId: "korean",
    order: 7,
    title: "Numbers & Time",
    description: "Count and talk about time.",
    image: images.lessonShopping,
    goal: "Count to three and ask the time in Korean.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "하나", pronunciation: "hana", translation: "One" },
      { word: "둘", pronunciation: "dul", translation: "Two" },
      { word: "셋", pronunciation: "set", translation: "Three" },
      { word: "시간", pronunciation: "sigan", translation: "Time" },
    ],
    phrases: [
      { text: "지금 몇 시예요?", pronunciation: "jigeum myeot siyeyo?", translation: "What time is it now?" },
      { text: "두 시예요", pronunciation: "du siyeyo", translation: "It is two o'clock" },
    ],
    activities: [
      {
        id: "ko-numbers-1",
        type: "multiple-choice",
        question: "What does \"하나 (hana)\" mean?",
        options: ["Time", "One", "Two", "Three"],
        correctAnswer: "One",
      },
      {
        id: "ko-numbers-2",
        type: "translate",
        prompt: "It is two o'clock",
        answer: "두 시예요",
      },
      {
        id: "ko-numbers-3",
        type: "speak",
        phrase: { text: "지금 몇 시예요?", pronunciation: "jigeum myeot siyeyo?", translation: "What time is it now?" },
      },
    ],
    teacherPrompt: {
      openingLine: "안녕하세요! Let's count together.",
      instructions:
        "You are a friendly Korean teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 하나 (hana), 둘 (dul), 셋 (set), 시간 (sigan). " +
        "Then practice '지금 몇 시예요?' (What time is it now?) and '두 시예요' (It is two o'clock). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
];
