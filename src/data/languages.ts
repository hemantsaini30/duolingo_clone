import type { Language, LanguageId } from "@/types/learning";

export const languages: Language[] = [
  {
    id: "spanish",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    speechCode: "es-ES",
    description: "Spoken by over 500 million people around the world.",
  },
  {
    id: "french",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    speechCode: "fr-FR",
    description: "The language of love, food and travel.",
  },
  {
    id: "japanese",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    speechCode: "ja-JP",
    description: "Start with everyday phrases and polite greetings.",
  },
  {
    id: "korean",
    name: "Korean",
    nativeName: "한국어",
    flag: "🇰🇷",
    speechCode: "ko-KR",
    description: "Learn Hangul and the phrases you hear in K-dramas and K-pop.",
  },
  {
    id: "german",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    speechCode: "de-DE",
    description: "A clear, logical language spoken across Central Europe.",
  },
  {
    id: "chinese",
    name: "Chinese",
    nativeName: "中文",
    flag: "🇨🇳",
    speechCode: "zh-CN",
    description: "Mandarin, the most spoken language in the world.",
  },
];

export function getLanguageById(id: LanguageId) {
  return languages.find((language) => language.id === id);
}
