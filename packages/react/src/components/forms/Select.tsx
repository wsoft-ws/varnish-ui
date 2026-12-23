import {
  Button,
  FieldError,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select as AriaSelect,
  SelectValue,
  Text,
} from "react-aria-components";
import type { SelectProps as AriaSelectProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps extends Omit<AriaSelectProps<object>, "children"> {
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
  options?: Array<string | SelectOption>;
  size?: "sm" | "md" | "lg";
}

/** Select trigger button + popover listbox, styled as a line field with a drawn chevron. */
export function Select({
  label,
  help,
  error,
  options = [],
  size = "md",
  isInvalid,
  isRequired,
  className,
  ...rest
}: SelectProps) {
  return (
    <AriaSelect className="v-field" isInvalid={isInvalid || Boolean(error)} isRequired={isRequired} {...rest}>
      {label && (
        <Label className="v-label">
          {label}
          {isRequired && (
            <span className="v-label__req" aria-hidden="true">
              *
            </span>
          )}
        </Label>
      )}
      <Button
        className={cx(
          "v-input",
          "v-select__trigger",
          size !== "md" && `v-input--${size}`,
          typeof className === "string" ? className : undefined,
        )}
      >
        <SelectValue />
        <span className="v-select__chev" aria-hidden="true" />
      </Button>
      {help && !error && (
        <Text slot="description" className="v-help">
          {help}
        </Text>
      )}
      <FieldError className="v-help v-help--error">{error}</FieldError>
      <Popover className="v-select__popover">
        <ListBox className="v-select__listbox">
          {options.map((option) =>
            typeof option === "string" ? (
              <ListBoxItem key={option} id={option} className="v-select__option">
                {option}
              </ListBoxItem>
            ) : (
              <ListBoxItem
                key={option.value}
                id={option.value}
                isDisabled={option.disabled}
                className="v-select__option"
              >
                {option.label}
              </ListBoxItem>
            ),
          )}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
