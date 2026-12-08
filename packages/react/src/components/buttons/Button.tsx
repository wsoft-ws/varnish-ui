import { Button as AriaButton, Link as AriaLink } from "react-aria-components";
import type { ButtonProps as AriaButtonProps, LinkProps as AriaLinkProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { markAriaTrigger } from "../internal/ariaTrigger";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface SharedButtonProps {
  variant?: ButtonVariant;
  /** sm 32px / md 44px / lg 56px */
  size?: ButtonSize;
  tone?: "default" | "danger";
  block?: boolean;
  iconStart?: ReactNode;
  /** Trailing icon slides 4px right on hover */
  iconEnd?: ReactNode;
  children?: ReactNode;
}

export interface ButtonProps extends SharedButtonProps, Omit<AriaButtonProps, keyof SharedButtonProps> {
  /** Render as a link */
  href?: string;
}

/** Button. primary = the one solid shape on a view; secondary = 1px line; ghost = text. */
export function Button({
  variant = "primary",
  size = "md",
  tone,
  block = false,
  iconStart,
  iconEnd,
  href,
  isDisabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classNames = cx(
    "v-btn",
    `v-btn--${variant}`,
    size !== "md" && `v-btn--${size}`,
    tone === "danger" && "v-btn--danger",
    block && "v-btn--block",
    typeof className === "string" ? className : undefined,
  );
  const inner = (
    <>
      {iconStart && <span className="v-btn__icon">{iconStart}</span>}
      {children != null && <span>{children}</span>}
      {iconEnd && <span className="v-btn__icon v-btn__icon--end">{iconEnd}</span>}
    </>
  );
  if (href) {
    return (
      <AriaLink className={classNames} href={href} isDisabled={isDisabled} {...(rest as AriaLinkProps)}>
        {inner}
      </AriaLink>
    );
  }
  return (
    <AriaButton className={classNames} isDisabled={isDisabled} {...rest}>
      {inner}
    </AriaButton>
  );
}

markAriaTrigger(Button);
