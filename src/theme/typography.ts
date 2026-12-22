// Design tokens: typography (Poppins)
// Keep these in sync with src/theme/theme.css and the type--* utilities in src/global.css.

// React Native can't pick a font file by weight, so every weight is its own family.
// The family name must match the font's PostScript name.
export const fontFamily = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semibold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
  extrabold: "Poppins-ExtraBold",
  black: "Poppins-Black",
} as const;

// Font files loaded at app start with `useFonts` (see src/app/_layout.tsx)
export const fontFiles = {
  [fontFamily.regular]: require("@/assets/fonts/Poppins-Regular.ttf"),
  [fontFamily.medium]: require("@/assets/fonts/Poppins-Medium.ttf"),
  [fontFamily.semibold]: require("@/assets/fonts/Poppins-SemiBold.ttf"),
  [fontFamily.bold]: require("@/assets/fonts/Poppins-Bold.ttf"),
  [fontFamily.extrabold]: require("@/assets/fonts/Poppins-ExtraBold.ttf"),
  [fontFamily.black]: require("@/assets/fonts/Poppins-Black.ttf"),
};

export type TypeStyle = {
  label: string;
  usage: string;
  fontSize: number;
  weight: keyof typeof fontFamily;
  lineHeight: number; // multiplier of fontSize
};

// Type scale: H1-H4, Body Large/Medium/Small, Caption
export const typeScale = {
  h1: { label: "H1", usage: "Page / Screen Title", fontSize: 32, weight: "bold", lineHeight: 1.2 },
  h2: { label: "H2", usage: "Section Title", fontSize: 24, weight: "semibold", lineHeight: 1.3 },
  h3: { label: "H3", usage: "Card / Module Title", fontSize: 20, weight: "semibold", lineHeight: 1.3 },
  h4: { label: "H4", usage: "Subheading", fontSize: 16, weight: "medium", lineHeight: 1.4 },
  bodyLg: { label: "Body Large", usage: "Important content", fontSize: 16, weight: "regular", lineHeight: 1.6 },
  bodyMd: { label: "Body Medium", usage: "Body text", fontSize: 14, weight: "regular", lineHeight: 1.6 },
  bodySm: { label: "Body Small", usage: "Supporting text", fontSize: 13, weight: "regular", lineHeight: 1.6 },
  caption: { label: "Caption", usage: "Labels, meta text", fontSize: 11, weight: "regular", lineHeight: 1.4 },
} as const satisfies Record<string, TypeStyle>;

export type TypeStyleName = keyof typeof typeScale;
