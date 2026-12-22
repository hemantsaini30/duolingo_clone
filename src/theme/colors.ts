// Design tokens: colors (from prompt_material/01-design-system.png)
// Keep these in sync with src/theme/theme.css (used by NativeWind classes).
// Use these values only where a class name can't be used (icons, StyleSheet, etc.).

export const colors = {
  // Primary
  linguaPurple: "#6C4EF5",
  linguaDeepPurple: "#5B3BF6",
  linguaBlue: "#4D8BFF",
  linguaGreen: "#21C16B",

  // Semantic
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",

  // Neutrals
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",

  // Speech bubble tints
  bubbleBlue: "#EAF3FF",
  bubblePurple: "#F2F2FF",
  bubbleRed: "#FDEEE9",
} as const;

export type ColorName = keyof typeof colors;
