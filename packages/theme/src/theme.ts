import {
  layout,
  lines,
  motion,
  radius,
  spacing,
  typography,
  type Layout,
  type Lines,
  type Motion,
  type Radius,
  type Spacing,
  type Typography,
} from "@varnish-ui/foundation";
import { darkSemanticColor, lightSemanticColor, type SemanticColor } from "./semanticColor";

/**
 * A complete theme. `name` doubles as the CSS `color-scheme` value. Colors are
 * typed as plain strings so `lightTheme`, `darkTheme` and custom themes are
 * all assignable to it.
 */
export interface Theme {
  name: "light" | "dark";
  color: SemanticColor;
  spacing: Spacing;
  layout: Layout;
  radius: Radius;
  typography: Typography;
  lines: Lines;
  motion: Motion;
}

export const lightTheme = {
  name: "light",
  color: lightSemanticColor,
  spacing,
  layout,
  radius,
  typography,
  lines,
  motion,
} as const satisfies Theme;

export const darkTheme = {
  ...lightTheme,
  name: "dark",
  color: darkSemanticColor,
} as const satisfies Theme;
