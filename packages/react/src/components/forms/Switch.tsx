import { SwitchButton, SwitchField, Text } from "react-aria-components";
import type { SwitchFieldProps } from "react-aria-components";
import type { ReactNode } from "react";
import { cx } from "../../cx";

export interface SwitchProps extends SwitchFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

/** On/off toggle with immediate effect. Outline track when off, filled track when on. */
export function Switch({ label, description, className, ...rest }: SwitchProps) {
  return (
    <SwitchField className="v-check-field" {...rest}>
      <SwitchButton className={cx("v-check", className)}>
        <span className="v-switch__track" aria-hidden="true" />
        {label}
      </SwitchButton>
      {description && (
        <Text slot="description" className="v-check__desc">
          {description}
        </Text>
      )}
    </SwitchField>
  );
}
