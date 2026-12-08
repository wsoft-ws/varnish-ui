import { Button as AriaButton, ToggleButton } from "react-aria-components";
import type { ButtonProps as AriaButtonProps, ToggleButtonProps } from "react-aria-components";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cx } from "../../cx";
import { CloseButton } from "../internal/CloseButton";

export interface TagProps extends Omit<HTMLAttributes<HTMLElement>, "onClick" | "onChange" | "children"> {
  /** When defined, renders a toggle button with aria-pressed */
  selected?: boolean;
  /** Called with the next selected state when a toggle tag is pressed */
  onSelectedChange?: (isSelected: boolean) => void;
  /** Renders the tag as a button (a toggle button when `selected` is also given) */
  onClick?: MouseEventHandler<HTMLElement>;
  onRemove?: () => void;
  size?: "sm" | "md";
  disabled?: boolean;
  children?: ReactNode;
}

/** Keyword / filter chip. Toggleable (selected), clickable (onClick) or removable (onRemove). */
export function Tag({ selected, onSelectedChange, onClick, onRemove, size = "md", disabled = false, className, children, ...rest }: TagProps) {
  const classNames = cx("v-tag", size === "sm" && "v-tag--sm", className);
  // react-aria buttons accept the global DOM attributes (id, data-*, aria-*, ...) we forward here.
  const buttonDomProps = { ...rest, onClick } as Partial<AriaButtonProps & ToggleButtonProps>;
  if (selected !== undefined || onSelectedChange) {
    return (
      <ToggleButton {...buttonDomProps} className={classNames} isSelected={selected} isDisabled={disabled} onChange={onSelectedChange}>
        {children}
      </ToggleButton>
    );
  }
  if (onClick) {
    return (
      <AriaButton {...buttonDomProps} className={classNames} isDisabled={disabled}>
        {children}
      </AriaButton>
    );
  }
  return (
    <span className={classNames} aria-disabled={disabled || undefined} {...rest}>
      {children}
      {onRemove && <CloseButton label="削除" size="sm" isDisabled={disabled} onPress={onRemove} />}
    </span>
  );
}
