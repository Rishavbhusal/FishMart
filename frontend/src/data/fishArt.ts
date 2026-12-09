// Colours and shape for each fish illustration. Replace with real photos later.

export type FishArtStyle = {
  shape: "fish" | "flat" | "prawn";
  bg: string; // card background
  body: string;
  belly: string;
  fin: string;
  pattern?: "spots" | "stripes" | "band" | "waves";
  patternColor?: string;
  whiskers?: boolean;
};

export const fishArt: Record<string, FishArtStyle> = {
  rohu: { shape: "fish", bg: "#dde8e4", body: "#8b9a98", belly: "#ece6d8", fin: "#b8665a" },
  trout: { shape: "fish", bg: "#e5ebe0", body: "#6f7f5c", belly: "#f3e8dc", fin: "#8d9068", pattern: "band", patternColor: "#d98a8a" },
  catla: { shape: "fish", bg: "#e0e6eb", body: "#7a8995", belly: "#ece9e1", fin: "#5c6a77" },
  tilapia: { shape: "fish", bg: "#e4e9e0", body: "#6a786e", belly: "#dfe2d6", fin: "#9b6b5d", pattern: "stripes", patternColor: "#56625a" },
  asala: { shape: "fish", bg: "#eeeadc", body: "#a9a382", belly: "#f2ecd9", fin: "#8e8865", pattern: "spots", patternColor: "#5f5a40" },
  buhari: { shape: "fish", bg: "#e3e3df", body: "#5c5f63", belly: "#d3cdc2", fin: "#46494d", whiskers: true },
  pomfret: { shape: "flat", bg: "#e6ebee", body: "#b8bfc5", belly: "#f0f2f3", fin: "#98a1a8" },
  mackerel: { shape: "fish", bg: "#dde8e8", body: "#3e6f78", belly: "#ebeee8", fin: "#577a80", pattern: "waves", patternColor: "#27464c" },
  "tiger-prawn": { shape: "prawn", bg: "#efe6db", body: "#8b7c67", belly: "#8b7c67", fin: "#6d604f", patternColor: "#3b3731" },
  "small-prawn": { shape: "prawn", bg: "#f3e7df", body: "#dca58e", belly: "#dca58e", fin: "#c98a72", patternColor: "#c27b63" },
};

export const fallbackArt: FishArtStyle = { shape: "fish", bg: "#e6eae8", body: "#7d8a8a", belly: "#ece9e0", fin: "#5f6b6b" };

export function getArt(slug: string) {
  return fishArt[slug] ?? fallbackArt;
}
