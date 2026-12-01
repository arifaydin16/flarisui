import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export type SwitchSize = "sm" | "md";

export interface SwitchProps
  extends React.ComponentPropsWithRef<typeof BaseSwitch.Root> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  size?: SwitchSize;
  disableAnimation?: boolean;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  function Switch(
    { label, description, size = "md", disableAnimation, className, id, ...props },
    ref
  ) {
    const generatedId = React.useId();
    const controlId = id ?? generatedId;
    const { motionProps } = useFlarisMotion({ disableAnimation });

    const control = (
      <BaseSwitch.Root
        ref={ref}
        id={controlId}
        data-size={size}
        {...motionProps}
        className={mergeClassName("fl-switch", className)}
        {...props}
      >
        <BaseSwitch.Thumb className="fl-switch-thumb" />
      </BaseSwitch.Root>
    );

    if (!label && !description) return control;

    return (
      <div className="fl-choice-row">
        {control}
        <div className="fl-choice-text">
          {label && (
            <label htmlFor={controlId} className="fl-choice-label">
              {label}
            </label>
          )}
          {description && <p className="fl-choice-description">{description}</p>}
        </div>
      </div>
    );
  }
);
