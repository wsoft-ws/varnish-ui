import { Link as AriaLink } from "react-aria-components";
import type { LinkProps as AriaLinkProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { markAriaTrigger } from "../internal/ariaTrigger";

export interface LinkProps extends Omit<AriaLinkProps, "children"> {
  /** No underline until hover (nav, footers) */
  quiet?: boolean;
  children?: ReactNode;
}

/** Inline text link: 1px underline, 2px on hover. */
export function Link({ quiet = false, className, children, ...rest }: LinkProps) {
  return (
    <AriaLink className={cx("v-link", quiet && "v-link--quiet", typeof className === "string" ? className : undefined)} {...rest}>
      {children}
    </AriaLink>
  );
}

markAriaTrigger(Link);
