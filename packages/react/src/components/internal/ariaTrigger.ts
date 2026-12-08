/**
 * Marks components built on react-aria-components focusable primitives
 * (Button, Link, ...). Those already consume react-aria's FocusableContext, so
 * wrappers such as Tooltip can hand them trigger props directly instead of
 * wrapping them in <Focusable> (which would apply the trigger props twice).
 */
const ARIA_TRIGGER = Symbol.for("varnish-ui.ariaTrigger");

export function markAriaTrigger<T extends object>(component: T): T {
  (component as Record<symbol, unknown>)[ARIA_TRIGGER] = true;
  return component;
}

export function isAriaTrigger(type: unknown): boolean {
  return (typeof type === "function" || typeof type === "object") && type !== null && Boolean((type as Record<symbol, unknown>)[ARIA_TRIGGER]);
}
