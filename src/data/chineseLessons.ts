import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

export const chineseLessons: Lesson[] = [
  {
    id: "zh-greetings",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 1,
    title: "Greetings & Introductions",
    description: "Say hello and tell people your name.",
    image: images.lessonGreetings,
    goal: "Greet someone and introduce yourself in Chinese.",
    xpReward: 10,
    estimatedMinutes: 5,
    vocabulary: [
      { word: "你好", pronunciation: "nǐ hǎo", translation: "Hello" },
      { word: "谢谢", pronunciation: "xièxie", translation: "Thank you" },
      { word: "名字", pronunciation: "míngzi", translation: "Name" },
      { word: "是", pronunciation: "shì", translation: "Yes" },
    ],
    phrases: [
      { text: "很高兴认识你", pronunciation: "hěn gāoxìng rènshi nǐ", translation: "Nice to meet you" },
      { text: "我叫安娜", pronunciation: "wǒ jiào Ānnà", translation: "My name is Anna" },
    ],
    activities: [
      {
        id: "zh-greetings-1",
        type: "multiple-choice",
        question: "What does \"你好 (nǐ hǎo)\" mean?",
        options: ["Thank you", "Name", "Yes", "Hello"],
        correctAnswer: "Hello",
      },
      {
        id: "zh-greetings-2",
        type: "translate",
        prompt: "My name is Anna",
        answer: "我叫安娜",
      },
      {
        id: "zh-greetings-3",
        type: "speak",
        phrase: { text: "很高兴认识你", pronunciation: "hěn gāoxìng rènshi nǐ", translation: "Nice to meet you" },
      },
    ],
    teacherPrompt: {
      openingLine: "你好! Let's learn how to say hello in Chinese.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 你好 (nǐ hǎo), 谢谢 (xièxie), 名字 (míngzi), 是 (shì). " +
        "Then practice '很高兴认识你' (hěn gāoxìng rènshi nǐ) and '我叫安娜' (wǒ jiào Ānnà). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "zh-daily-life",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 2,
    title: "Daily Life",
    description: "Talk about your day.",
    image: images.lessonDailyLife,
    goal: "Talk about simple everyday things in Chinese.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "家", pronunciation: "jiā", translation: "Home" },
      { word: "学校", pronunciation: "xuéxiào", translation: "School" },
      { word: "工作", pronunciation: "gōngzuò", translation: "Work" },
      { word: "今天", pronunciation: "jīntiān", translation: "Today" },
    ],
    phrases: [
      { text: "我去学校", pronunciation: "wǒ qù xuéxiào", translation: "I go to school" },
      { text: "我今天很忙", pronunciation: "wǒ jīntiān hěn máng", translation: "I am busy today" },
    ],
    activities: [
      {
        id: "zh-daily-life-1",
        type: "multiple-choice",
        question: "What does \"家 (jiā)\" mean?",
        options: ["Work", "Today", "Home", "School"],
        correctAnswer: "Home",
      },
      {
        id: "zh-daily-life-2",
        type: "translate",
        prompt: "I am busy today",
        answer: "我今天很忙",
      },
      {
        id: "zh-daily-life-3",
        type: "speak",
        phrase: { text: "我去学校", pronunciation: "wǒ qù xuéxiào", translation: "I go to school" },
      },
    ],
    teacherPrompt: {
      openingLine: "你好! Let's talk about your day.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 家 (jiā), 学校 (xuéxiào), 工作 (gōngzuò), 今天 (jīntiān). " +
        "Then practice '我去学校' (wǒ qù xuéxiào) and '我今天很忙' (wǒ jīntiān hěn máng). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "zh-cafe",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 3,
    title: "At the Café",
    description: "Order food and drinks.",
    image: images.lessonCafe,
    goal: "Order a drink and ask for the check in Chinese.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "咖啡", pronunciation: "kāfēi", translation: "Coffee" },
      { word: "水", pronunciation: "shuǐ", translation: "Water" },
      { word: "面包", pronunciation: "miànbāo", translation: "Bread" },
      { word: "茶", pronunciation: "chá", translation: "Tea" },
    ],
    phrases: [
      { text: "请给我一杯咖啡", pronunciation: "qǐng gěi wǒ yì bēi kāfēi", translation: "A coffee, please" },
      { text: "请买单", pronunciation: "qǐng mǎidān", translation: "The check, please" },
    ],
    activities: [
      {
        id: "zh-cafe-1",
        type: "multiple-choice",
        question: "What does \"咖啡 (kāfēi)\" mean?",
        options: ["Tea", "Coffee", "Water", "Bread"],
        correctAnswer: "Coffee",
      },
      {
        id: "zh-cafe-2",
        type: "translate",
        prompt: "The check, please",
        answer: "请买单",
      },
      {
        id: "zh-cafe-3",
        type: "speak",
        phrase: { text: "请给我一杯咖啡", pronunciation: "qǐng gěi wǒ yì bēi kāfēi", translation: "A coffee, please" },
      },
    ],
    teacherPrompt: {
      openingLine: "欢迎光临! Imagine we are at a café in Shanghai.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 咖啡 (kāfēi), 水 (shuǐ), 面包 (miànbāo), 茶 (chá). " +
        "Then practice '请给我一杯咖啡' (qǐng gěi wǒ yì bēi kāfēi) and '请买单' (qǐng mǎidān). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "zh-travel",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 4,
    title: "Travel & Directions",
    description: "Find your way around.",
    image: images.lessonTravel,
    goal: "Ask where places are and follow directions in Chinese.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "车站", pronunciation: "chēzhàn", translation: "Station" },
      { word: "左", pronunciation: "zuǒ", translation: "Left" },
      { word: "右", pronunciation: "yòu", translation: "Right" },
      { word: "洗手间", pronunciation: "xǐshǒujiān", translation: "Restroom" },
    ],
    phrases: [
      { text: "车站在哪里?", pronunciation: "chēzhàn zài nǎlǐ?", translation: "Where is the station?" },
      { text: "往右走", pronunciation: "wǎng yòu zǒu", translation: "Go to the right" },
    ],
    activities: [
      {
        id: "zh-travel-1",
        type: "multiple-choice",
        question: "What does \"车站 (chēzhàn)\" mean?",
        options: ["Station", "Left", "Right", "Restroom"],
        correctAnswer: "Station",
      },
      {
        id: "zh-travel-2",
        type: "translate",
        prompt: "Go to the right",
        answer: "往右走",
      },
      {
        id: "zh-travel-3",
        type: "speak",
        phrase: { text: "车站在哪里?", pronunciation: "chēzhàn zài nǎlǐ?", translation: "Where is the station?" },
      },
    ],
    teacherPrompt: {
      openingLine: "你好! Let's find our way around the city.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 车站 (chēzhàn), 左 (zuǒ), 右 (yòu), 洗手间 (xǐshǒujiān). " +
        "Then practice '车站在哪里?' (chēzhàn zài nǎlǐ?) and '往右走' (wǎng yòu zǒu). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "zh-shopping",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 5,
    title: "Shopping",
    description: "Ask prices and buy things.",
    image: images.lessonShopping,
    goal: "Ask for a price and buy something in Chinese.",
    xpReward: 15,
    estimatedMinutes: 7,
    vocabulary: [
      { word: "商店", pronunciation: "shāngdiàn", translation: "Shop" },
      { word: "衣服", pronunciation: "yīfu", translation: "Clothes" },
      { word: "钱", pronunciation: "qián", translation: "Money" },
      { word: "包", pronunciation: "bāo", translation: "Bag" },
    ],
    phrases: [
      { text: "这个多少钱?", pronunciation: "zhège duōshao qián?", translation: "How much is this?" },
      { text: "我要这个", pronunciation: "wǒ yào zhège", translation: "I'll take this one" },
    ],
    activities: [
      {
        id: "zh-shopping-1",
        type: "multiple-choice",
        question: "What does \"商店 (shāngdiàn)\" mean?",
        options: ["Clothes", "Money", "Bag", "Shop"],
        correctAnswer: "Shop",
      },
      {
        id: "zh-shopping-2",
        type: "translate",
        prompt: "I'll take this one",
        answer: "我要这个",
      },
      {
        id: "zh-shopping-3",
        type: "speak",
        phrase: { text: "这个多少钱?", pronunciation: "zhège duōshao qián?", translation: "How much is this?" },
      },
    ],
    teacherPrompt: {
      openingLine: "欢迎光临! Let's go shopping.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 商店 (shāngdiàn), 衣服 (yīfu), 钱 (qián), 包 (bāo). " +
        "Then practice '这个多少钱?' (zhège duōshao qián?) and '我要这个' (wǒ yào zhège). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "zh-family",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 6,
    title: "Family & Friends",
    description: "Talk about the people you love.",
    image: images.lessonGreetings,
    goal: "Talk about your family and friends in Chinese.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "妈妈", pronunciation: "māma", translation: "Mom" },
      { word: "爸爸", pronunciation: "bàba", translation: "Dad" },
      { word: "哥哥", pronunciation: "gēge", translation: "Older brother" },
      { word: "朋友", pronunciation: "péngyou", translation: "Friend" },
    ],
    phrases: [
      { text: "这是我妈妈", pronunciation: "zhè shì wǒ māma", translation: "This is my mom" },
      { text: "我有一个哥哥", pronunciation: "wǒ yǒu yí ge gēge", translation: "I have an older brother" },
    ],
    activities: [
      {
        id: "zh-family-1",
        type: "multiple-choice",
        question: "What does \"妈妈 (māma)\" mean?",
        options: ["Older brother", "Friend", "Mom", "Dad"],
        correctAnswer: "Mom",
      },
      {
        id: "zh-family-2",
        type: "translate",
        prompt: "I have an older brother",
        answer: "我有一个哥哥",
      },
      {
        id: "zh-family-3",
        type: "speak",
        phrase: { text: "这是我妈妈", pronunciation: "zhè shì wǒ māma", translation: "This is my mom" },
      },
    ],
    teacherPrompt: {
      openingLine: "你好! Tell me about your family.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 妈妈 (māma), 爸爸 (bàba), 哥哥 (gēge), 朋友 (péngyou). " +
        "Then practice '这是我妈妈' (This is my mom) and '我有一个哥哥' (I have an older brother). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
  {
    id: "zh-numbers",
    unitId: "zh-unit-1",
    languageId: "chinese",
    order: 7,
    title: "Numbers & Time",
    description: "Count and talk about time.",
    image: images.lessonShopping,
    goal: "Count to three and ask the time in Chinese.",
    xpReward: 10,
    estimatedMinutes: 6,
    vocabulary: [
      { word: "一", pronunciation: "yī", translation: "One" },
      { word: "二", pronunciation: "èr", translation: "Two" },
      { word: "三", pronunciation: "sān", translation: "Three" },
      { word: "时间", pronunciation: "shíjiān", translation: "Time" },
    ],
    phrases: [
      { text: "现在几点?", pronunciation: "xiànzài jǐ diǎn?", translation: "What time is it now?" },
      { text: "现在两点", pronunciation: "xiànzài liǎng diǎn", translation: "It is two o'clock" },
    ],
    activities: [
      {
        id: "zh-numbers-1",
        type: "multiple-choice",
        question: "What does \"一 (yī)\" mean?",
        options: ["Time", "One", "Two", "Three"],
        correctAnswer: "One",
      },
      {
        id: "zh-numbers-2",
        type: "translate",
        prompt: "It is two o'clock",
        answer: "现在两点",
      },
      {
        id: "zh-numbers-3",
        type: "speak",
        phrase: { text: "现在几点?", pronunciation: "xiànzài jǐ diǎn?", translation: "What time is it now?" },
      },
    ],
    teacherPrompt: {
      openingLine: "你好! Let's count together.",
      instructions:
        "You are a friendly Mandarin Chinese teacher for a beginner who speaks English. " +
        "Teach these words one at a time: 一 (yī), 二 (èr), 三 (sān), 时间 (shíjiān). " +
        "Then practice '现在几点?' (What time is it now?) and '现在两点' (It is two o'clock). " +
        "Say each word slowly, ask the learner to repeat it, and keep every reply short and encouraging.",
    },
  },
];
