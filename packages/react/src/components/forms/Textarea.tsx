import { FieldError, Label, Text, TextArea as AriaTextArea, TextField } from "react-aria-components";
import type { TextAreaProps as AriaTextAreaProps, TextFieldProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface TextareaProps
  extends
    Omit<TextFieldProps, "children">,
    Pick<AriaTextAreaProps, "placeholder" | "rows" | "maxLength" | "minLength"> {
  label?: ReactNode;
  help?: ReactNode;
  error?: ReactNode;
}

/** Multi-line text field. */
export function Textarea({
  label,
  help,
  error,
  isInvalid,
  isRequired,
  className,
  placeholder,
  rows = 5,
  maxLength,
  minLength,
  ...rest
}: TextareaProps) {
  return (
    <TextField className="v-field" isInvalid={isInvalid || Boolean(error)} isRequired={isRequired} {...rest}>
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
      <AriaTextArea
        className={cx("v-input", "v-input--textarea", typeof className === "string" ? className : undefined)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        minLength={minLength}
      />
      {help && !error && (
        <Text slot="description" className="v-help">
          {help}
        </Text>
      )}
      <FieldError className="v-help v-help--error">{error}</FieldError>
    </TextField>
  );
}
