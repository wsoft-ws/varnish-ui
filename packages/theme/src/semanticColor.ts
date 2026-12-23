import { brandMark, colorPrimitives } from "@varnish-ui/foundation";

const { white, black, gray, red, orange, green, indigo } = colorPrimitives;

/** Every semantic color token name. Light and dark themes must define all of them. */
export const semanticColorTokens = [
  "bgCanvas",
  "bgSubtle",
  "bgHover",
  "bgPressed",
  "bgInverse",
  "bgBackdrop",
  "fg1",
  "fg2",
  "fg3",
  "fgDisabled",
  "fgInverse",
  "line1",
  "line2",
  "line3",
  "lineDisabled",
  "focusRing",
  "brandMark1",
  "brandMark2",
  "brand",
  "danger",
  "success",
  "warning",
  "info",
  "btnPrimaryBg",
  "btnPrimaryFg",
  "btnPrimaryBgHover",
  "btnPrimaryBgActive",
  "btnDangerBg",
  "btnDangerFg",
  "btnDangerBgHover",
  "btnDangerBgActive",
  "surfacePage",
  "surfaceCard",
  "textBody",
  "textMuted",
  "textCaption",
  "textLink",
  "borderDefault",
  "borderStrong",
  "borderHairline",
] as const;

export type SemanticColorToken = (typeof semanticColorTokens)[number];

/**
 * A semantic color map: token name -> CSS color value. Values are plain
 * strings so light, dark and user-defined themes all share one type.
 */
export type SemanticColor = Record<SemanticColorToken, string>;

/**
 * Semantic color tokens, light theme (standard). Components should reference
 * these names rather than raw palette steps. Based on the Digital Agency
 * Design System (DADS) color accessibility guidance and JIS X 8341-3:2016 /
 * WCAG 2.2 AA: text ≥ 4.5:1 at every size, non-text (control borders, focus
 * ring) ≥ 3:1. Disabled UI and placeholders are the only exempt elements.
 */
export const lightSemanticColor = {
  bgCanvas: white,
  bgSubtle: gray[50],
  bgHover: gray[50],
  bgPressed: gray[100],
  bgInverse: black,
  bgBackdrop: "rgba(255,255,255,.88)",
  fg1: black, // 21:1
  fg2: gray[700], // 10.86:1
  fg3: gray[600], // 6.69:1
  fgDisabled: gray[400], // exempt
  fgInverse: white,
  line1: black, // 21:1
  line2: gray[536], // 4.54:1 — control borders, ≥3:1
  line3: gray[200], // decorative separators only
  lineDisabled: gray[300],
  focusRing: black,
  brandMark1: brandMark[1], // 6.09:1 on white
  brandMark2: brandMark[2], // 3.18:1 on white
  brand: indigo[700],
  danger: red[700], // 5.98:1
  success: green[700], // 5.23:1
  warning: orange[700], // 5.60:1
  info: indigo[700], // 6.09:1
  btnPrimaryBg: black,
  btnPrimaryFg: white,
  btnPrimaryBgHover: gray[800],
  btnPrimaryBgActive: gray[700],
  btnDangerBg: red[700],
  btnDangerFg: white,
  btnDangerBgHover: red[800],
  btnDangerBgActive: red[900],
  surfacePage: white,
  surfaceCard: white,
  textBody: black,
  textMuted: gray[700],
  textCaption: gray[600],
  textLink: black,
  borderDefault: gray[536],
  borderStrong: black,
  borderHairline: gray[200],
} as const satisfies SemanticColor;

/**
 * Semantic color tokens, dark theme (`[data-theme="dark"]`). Same shape as light.
 * Canvas is gray 950 and text gray 100 instead of pure black/white: all text is
 * weight 700, and pure white on pure black halates (worse with astigmatism) and
 * smears on OLED while scrolling. Contrast ratios below are against gray 950.
 */
export const darkSemanticColor = {
  bgCanvas: gray[950],
  bgSubtle: gray[900],
  bgHover: gray[900],
  bgPressed: gray[800],
  bgInverse: gray[100],
  bgBackdrop: "rgba(12,12,12,.82)",
  fg1: gray[100], // 16.71:1
  fg2: gray[300], // 11.22:1
  fg3: gray[400], // 7.75:1
  fgDisabled: gray[600], // exempt
  fgInverse: black,
  line1: gray[100],
  line2: gray[536], // 4.31:1 — control borders, ≥3:1
  line3: gray[800], // decorative
  lineDisabled: gray[700],
  focusRing: white,
  brandMark1: brandMark[1], // 3.21:1
  brandMark2: brandMark[2], // 6.15:1
  brand: indigo[500],
  danger: red[500], // 5.73:1
  success: green[500], // 6.69:1
  warning: orange[500], // 6.17:1
  info: indigo[500], // 6.04:1
  btnPrimaryBg: gray[100],
  btnPrimaryFg: black,
  btnPrimaryBgHover: gray[200],
  btnPrimaryBgActive: gray[300],
  btnDangerBg: red[500],
  btnDangerFg: black,
  btnDangerBgHover: red[400],
  btnDangerBgActive: red[300],
  surfacePage: gray[950],
  surfaceCard: gray[950],
  textBody: gray[100],
  textMuted: gray[300],
  textCaption: gray[400],
  textLink: gray[100],
  borderDefault: gray[536],
  borderStrong: gray[100],
  borderHairline: gray[800],
} as const satisfies SemanticColor;
