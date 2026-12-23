import { ToggleButton } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { CloseButton } from "../internal/CloseButton";

export interface TagProps {
  /** When defined, renders a toggle button with aria-pressed */
  selected?: boolean;
  onSelectedChange?: (isSelected: boolean) => void;
  onRemove?: () => void;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Keyword / filter chip. Toggleable (selected) or removable (onRemove). */
export function Tag({
  selected,
  onSelectedChange,
  onRemove,
  size = "md",
  disabled = false,
  className,
  children,
}: TagProps) {
  const classNames = cx("v-tag", size === "sm" && "v-tag--sm", className);
  if (selected !== undefined || onSelectedChange) {
    return (
      <ToggleButton className={classNames} isSelected={selected} isDisabled={disabled} onChange={onSelectedChange}>
        {children}
      </ToggleButton>
    );
  }
  return (
    <span className={classNames} aria-disabled={disabled || undefined}>
      {children}
      {onRemove && <CloseButton label="削除" size="sm" isDisabled={disabled} onPress={onRemove} />}
    </span>
  );
}
