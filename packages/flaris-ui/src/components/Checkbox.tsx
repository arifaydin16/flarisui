import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { Check, Minus } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export interface CheckboxProps
  extends React.ComponentPropsWithRef<typeof BaseCheckbox.Root> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  disableAnimation?: boolean;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox(
    { label, description, disableAnimation, className, id, ...props },
    ref
  ) {
    const generatedId = React.useId();
    const controlId = id ?? generatedId;
    const { motionProps } = useFlarisMotion({ disableAnimation });

    const control = (
      <BaseCheckbox.Root
        ref={ref}
        id={controlId}
        {...motionProps}
        className={mergeClassName("fl-checkbox", className)}
        {...props}
      >
        <BaseCheckbox.Indicator
          className="fl-checkbox-indicator"
          render={(indicatorProps, state) => (
            <span {...indicatorProps}>
              {state.indeterminate ? (
                <Minus size={12} strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <Check size={12} strokeWidth={2.6} aria-hidden="true" />
              )}
            </span>
          )}
        />
      </BaseCheckbox.Root>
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

export const CheckboxGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseCheckboxGroup>
>(function CheckboxGroup({ className, ...props }, ref) {
  return (
    <BaseCheckboxGroup
      ref={ref}
      className={mergeClassName("fl-choice-group", className)}
      {...props}
    />
  );
});
