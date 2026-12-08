import { colorPrimitives, type Radius } from "@varnish-ui/foundation";
import type { SemanticColor } from "./semanticColor";
import type { Theme } from "./theme";

const toKebabCase = (value: string): string => value.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

/** `{ sans: "..." }` -> `{ "--font-sans": "..." }`. Keys like "h6" stay joined. */
const prefixed = (prefix: string, record: Record<string, string | number>): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(record)) {
    out[`--${prefix}-${toKebabCase(key)}`] = String(value);
  }
  return out;
};

/**
 * `{ bgCanvas: "..." }` -> `{ "--bg-canvas": "..." }` (key already spells the
 * var name). Also splits a trailing digit onto its own segment, so semantic
 * color keys like `fg1` or `brandMark1` become `--fg-1` / `--brand-mark-1`.
 */
const bare = (record: Record<string, string | number>): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(record)) {
    const withSplitDigit = key.replace(/([a-zA-Z])([0-9])/g, "$1-$2");
    out[`--${toKebabCase(withSplitDigit)}`] = String(value);
  }
  return out;
};

/** `radius.none`/`radius.round` don't spell their own var name (`--radius-0`/`--radius-round`). */
const RADIUS_VAR_NAME: Record<keyof Radius, string> = {
  none: "radius-0",
  round: "radius-round",
};

export const colorToCssVariables = (color: SemanticColor): Record<string, string> => bare(color);

/**
 * Primitive palette as CSS variables (`--white`, `--black`, `--gray-536`,
 * `--indigo-700`, ...). Theme-independent: the same raw steps in light and dark.
 */
export const paletteToCssVariables = (): Record<string, string> => {
  const { white, black, ...scales } = colorPrimitives;
  const out: Record<string, string> = { "--white": white, "--black": black };
  for (const [scale, steps] of Object.entries(scales)) {
    for (const [step, value] of Object.entries(steps)) {
      out[`--${scale}-${step}`] = value;
    }
  }
  return out;
};

/** Flattens a theme into its full CSS custom property map (palette + all token groups). */
export const themeToCssVariables = (theme: Theme): Record<string, string> => {
  const { color, spacing, layout, radius, typography, lines, motion } = theme;
  return {
    ...paletteToCssVariables(),
    ...colorToCssVariables(color),
    ...prefixed("space", spacing),
    ...bare(layout),
    ...Object.fromEntries(
      Object.entries(radius).map(([key, value]) => [
        `--${RADIUS_VAR_NAME[key as keyof Radius]}`,
        String(value),
      ]),
    ),
    ...prefixed("font", typography.fontFamily),
    ...prefixed("fw", typography.fontWeight),
    ...prefixed("fs", typography.fontSize),
    ...prefixed("lh", typography.lineHeight),
    ...prefixed("ls", typography.letterSpacing),
    "--measure": typography.measure,
    "--paragraph-gap": typography.paragraphGap,
    "--line-width": lines.width,
    "--line-width-strong": lines.widthStrong,
    "--focus-width": lines.focusWidth,
    "--focus-offset": lines.focusOffset,
    "--shadow-none": lines.shadowNone,
    ...prefixed("duration", motion.duration),
    ...prefixed("ease", motion.easing),
    ...prefixed("z", motion.zIndex),
  };
};

const toCssText = (declarations: string[], selector: string): string =>
  `${selector} {\n${declarations.map((d) => `  ${d}`).join("\n")}\n}`;

const asDeclarations = (variables: Record<string, string>): string[] =>
  Object.entries(variables).map(([key, value]) => `${key}: ${value};`);

/** Renders a theme's full CSS variable map as a `{ selector } { ... }` block. */
export const themeToCssText = (theme: Theme, selector = ":root"): string =>
  toCssText([`color-scheme: ${theme.name};`, ...asDeclarations(themeToCssVariables(theme))], selector);

/** Renders only a semantic color map (used for the dark-mode override block). */
export const colorToCssText = (color: SemanticColor, selector: string): string =>
  toCssText(asDeclarations(colorToCssVariables(color)), selector);

/**
 * Honors `prefers-reduced-motion: reduce` by collapsing every duration token to
 * 0ms, so transitions and enter/exit animations that use them stop moving.
 */
export const reducedMotionCssText = (theme: Theme, selector = ":root"): string => {
  const zeroed = Object.keys(theme.motion.duration).map((key) => `--duration-${toKebabCase(key)}: 0ms;`);
  return `@media (prefers-reduced-motion: reduce) {\n${toCssText(zeroed, selector)
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n")}\n}`;
};

/**
 * Full stylesheet: light theme's complete token set (including the primitive
 * palette) on `:root`, the dark theme's color overrides scoped to
 * `[data-theme="dark"]` (spacing, radius, typography, lines and motion never
 * change between themes), and the reduced-motion override. Any element
 * carrying `data-theme="dark"` gets its own background/text color applied
 * directly, since it may not be the document root.
 */
export const themeToFullCssText = (lightTheme: Theme, darkColor: SemanticColor): string => {
  const darkBlock = toCssText(
    [
      "color-scheme: dark;",
      ...asDeclarations(colorToCssVariables(darkColor)),
      "background-color: var(--bg-canvas);",
      "color: var(--fg-1);",
    ],
    '[data-theme="dark"]',
  );
  return `${themeToCssText(lightTheme)}\n\n${darkBlock}\n\n${reducedMotionCssText(lightTheme)}\n`;
};
