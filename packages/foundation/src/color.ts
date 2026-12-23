/**
 * Raw color primitives. Neutral gray carries DADS-style contrast thresholds
 * (420 = 3:1 on white, 536 = 4.5:1 on white AND black, 600 = 3:1 on black).
 * red/orange/green/blue are 13-step OKLCH scales from the CUD v4 recommended
 * hues; indigo is a 13-step scale derived from the WSOFT brand mark.
 * Semantic mapping (light/dark) belongs to @varnish-ui/theme.
 */
export const colorPrimitives = {
  white: "#FFFFFF",
  black: "#000000",
  gray: {
    50: "#F7F7F7",
    100: "#EDEDED",
    200: "#DCDCDC",
    300: "#C4C4C4",
    400: "#A3A3A3",
    420: "#949494",
    536: "#767676",
    600: "#5C5C5C",
    700: "#3D3D3D",
    800: "#262626",
    900: "#141414",
    950: "#0C0C0C", // OKLCH L = L(900) - (L(800) - L(900)) / 2
  },
  red: {
    50: "#FFF2EE",
    100: "#FFE0D7",
    200: "#FFC5B4",
    300: "#FFA288",
    400: "#FF7B56",
    500: "#FC4B03",
    600: "#D93E00",
    700: "#B83300",
    800: "#972800",
    900: "#7C1F00",
    1000: "#621700",
    1100: "#490E00",
    1200: "#320700",
  },
  orange: {
    50: "#FFF3E3",
    100: "#FFE3BC",
    200: "#FFCA7B",
    300: "#F1B045",
    400: "#DD9800",
    500: "#C18500",
    600: "#A67100",
    700: "#8C5F00",
    800: "#724D00",
    900: "#5D3E00",
    1000: "#493000",
    1100: "#362200",
    1200: "#241500",
  },
  green: {
    50: "#DCFFED",
    100: "#B3FBD7",
    200: "#91EAC0",
    300: "#6AD6A7",
    400: "#42C28F",
    500: "#05AC78",
    600: "#009467",
    700: "#007C56",
    800: "#006645",
    900: "#005337",
    1000: "#00402A",
    1100: "#002F1E",
    1200: "#001F12",
  },
  blue: {
    50: "#F0F5FF",
    100: "#DCE9FF",
    200: "#BED5FF",
    300: "#9BBEFF",
    400: "#77A6FF",
    500: "#528DFF",
    600: "#2A71FF",
    700: "#0055F2",
    800: "#0044C8",
    900: "#0037A5",
    1000: "#002A83",
    1100: "#001D63",
    1200: "#001145",
  },
  indigo: {
    50: "#F2F5FF",
    100: "#E1E7FF",
    200: "#C7D2FF",
    300: "#AAB9FF",
    400: "#8E9FFF",
    500: "#7484FF",
    600: "#5C65FF",
    700: "#4A46F2",
    800: "#3C2ED5",
    900: "#301AB8",
    1000: "#25069A",
    1100: "#1A0077",
    1200: "#0F0053",
  },
} as const;

/** WSOFT brand mark colors (official, tuned for ≥3:1 on both white and black). */
export const brandMark = {
  1: "#4A46F2",
  2: "#648DEF",
} as const;

export type ColorPrimitives = typeof colorPrimitives;
export type ColorScaleName = keyof Omit<ColorPrimitives, "white" | "black">;
export type ColorScaleStep = keyof ColorPrimitives["blue"];
