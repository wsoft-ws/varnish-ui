import { Button as AriaButton } from "react-aria-components";
import type { ButtonProps as AriaButtonProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { markAriaTrigger } from "../internal/ariaTrigger";
import type { ButtonSize, ButtonVariant } from "./Button";

export interface IconButtonProps extends Omit<AriaButtonProps, "children"> {
  /** Required accessible label. For a visible hover hint, wrap in <Tooltip> instead of relying on a native title attribute. */
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** The <Icon> */
  children: ReactNode;
}

/** Square icon-only button. */
export function IconButton({ label, variant = "secondary", size = "md", className, children, ...rest }: IconButtonProps) {
  return (
    <AriaButton
      aria-label={label}
      className={cx(
        "v-btn v-btn--icon",
        `v-btn--${variant}`,
        size !== "md" && `v-btn--${size}`,
        typeof className === "string" ? className : undefined,
      )}
      {...rest}
    >
      {children}
    </AriaButton>
  );
}

markAriaTrigger(IconButton);
