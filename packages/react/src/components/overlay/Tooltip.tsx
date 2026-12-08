import { Focusable, Tooltip as AriaTooltip, TooltipTrigger } from "react-aria-components";
import { isValidElement } from "react";
import type { DOMAttributes, ReactElement, ReactNode } from "react";
import { isAriaTrigger } from "../internal/ariaTrigger";

export interface TooltipProps {
  content: ReactNode;
  placement?: "top" | "bottom";
  /** Force visible (for Storybook/testing) */
  open?: boolean;
  /**
   * Any trigger: a Varnish Button/IconButton/Link, a native element, an <Icon>, or plain text.
   * Prefer an interactive trigger; text and components are wrapped in a focusable span
   * (react-aria logs a dev-only warning that it has no interactive role).
   */
  children: ReactNode;
}

/** Gap between the trigger and the bubble (the design's `calc(100% + 8px)`). */
const OFFSET = 8;

/**
 * react-aria's TooltipTrigger only wires hover/focus into children that consume its
 * FocusableContext. Varnish's react-aria based components already do; anything else
 * goes through <Focusable> — directly for a native element, or wrapped in a span
 * (made focusable so keyboard users can reach the hint) for text and components.
 */
function Trigger({ children }: { children: ReactNode }) {
  if (isValidElement(children)) {
    if (isAriaTrigger(children.type)) return children;
    if (typeof children.type === "string") return <Focusable>{children as ReactElement<DOMAttributes<Element>, string>}</Focusable>;
  }
  return (
    <Focusable>
      <span className="v-tooltip__trigger">{children}</span>
    </Focusable>
  );
}

/** Short hint on hover/focus: framed in a 1px line, no arrow. */
export function Tooltip({ content, placement = "top", open, children }: TooltipProps) {
  return (
    // `open` only ever forces the tooltip open; false/undefined leaves hover/focus in control
    // (passing isOpen=false would fully disable the natural hover trigger).
    <TooltipTrigger isOpen={open || undefined} delay={300}>
      <Trigger>{children}</Trigger>
      <AriaTooltip className="v-tooltip__bubble" placement={placement} offset={OFFSET}>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}
