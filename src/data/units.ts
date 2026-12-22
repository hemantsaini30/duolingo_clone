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
    title: "Food & Drinks",
    description: "Order something to eat and drink.",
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
];

export function getUnitsByLanguage(languageId: LanguageId) {
  return units
    .filter((unit) => unit.languageId === languageId)
    .sort((a, b) => a.order - b.order);
}

export function getUnitById(id: string) {
  return units.find((unit) => unit.id === id);
}
