import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export const RadioGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseRadioGroup>
>(function RadioGroup({ className, ...props }, ref) {
  return (
    <BaseRadioGroup
      ref={ref}
      className={mergeClassName("fl-choice-group", className)}
      {...props}
    />
  );
});

export interface RadioProps
  extends React.ComponentPropsWithRef<typeof BaseRadio.Root> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  disableAnimation?: boolean;
}

export const Radio = React.forwardRef<HTMLButtonElement, RadioProps>(
  function Radio(
    { label, description, disableAnimation, className, id, ...props },
    ref
  ) {
    const generatedId = React.useId();
    const controlId = id ?? generatedId;
    const { motionProps } = useFlarisMotion({ disableAnimation });

    const control = (
      <BaseRadio.Root
        ref={ref}
        id={controlId}
        {...motionProps}
        className={mergeClassName("fl-radio", className)}
        {...props}
      >
        <BaseRadio.Indicator className="fl-radio-indicator" />
      </BaseRadio.Root>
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
