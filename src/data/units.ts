import type { LanguageId, Unit } from "@/types/learning";

export const units: Unit[] = [
  // Spanish
  {
    id: "es-unit-1",
    languageId: "spanish",
    order: 1,
    level: "A1",
    title: "Basics",
    description: "Greet people and introduce yourself.",
  },
  {
    id: "es-unit-2",
    languageId: "spanish",
    order: 2,
    level: "A1",
    title: "Out and About",
    description: "Order, travel, shop and talk about your life.",
  },

  // French
  {
    id: "fr-unit-1",
    languageId: "french",
    order: 1,
    level: "A1",
    title: "Basics",
    description: "Greet people and introduce yourself.",
  },

  // Japanese
  {
    id: "ja-unit-1",
    languageId: "japanese",
    order: 1,
    level: "A1",
    title: "Basics",
    description: "Greet people and introduce yourself politely.",
  },
  // Korean
  {
    id: "ko-unit-1",
    languageId: "korean",
    order: 1,
    level: "A1",
    title: "Everyday Basics",
    description: "Greet people, order, travel and shop.",
  },
  // German
  {
    id: "de-unit-1",
    languageId: "german",
    order: 1,
    level: "A1",
    title: "Everyday Basics",
    description: "Greet people, order, travel and shop.",
  },
  // Chinese
  {
    id: "zh-unit-1",
    languageId: "chinese",
    order: 1,
    level: "A1",
    title: "Everyday Basics",
    description: "Greet people, order, travel and shop.",
  },
];

export function getUnitsByLanguage(languageId: LanguageId) {
  return units
    .filter((unit) => unit.languageId === languageId)
    .sort((a, b) => a.order - b.order);
}

export function getUnitById(id: string) {
  return units.find((unit) => unit.id === id);
}
