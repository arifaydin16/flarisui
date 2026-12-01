import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { mergeClassName } from "../utils/cn";

export const FieldRoot = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseField.Root>
>(function FieldRoot({ className, ...props }, ref) {
  return <BaseField.Root ref={ref} className={mergeClassName("fl-field", className)} {...props} />;
});

export const FieldLabel = React.forwardRef<
  HTMLLabelElement,
  React.ComponentPropsWithRef<typeof BaseField.Label> & { required?: boolean }
>(function FieldLabel({ className, required, children, ...props }, ref) {
  return (
    <BaseField.Label ref={ref} className={mergeClassName("fl-field-label", className)} {...props}>
      {children}
      {required && (
        <span className="fl-field-required" aria-hidden="true">
          *
        </span>
      )}
    </BaseField.Label>
  );
});

export const FieldDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithRef<typeof BaseField.Description>
>(function FieldDescription({ className, ...props }, ref) {
  return (
    <BaseField.Description
      ref={ref}
      className={mergeClassName("fl-field-description", className)}
      {...props}
    />
  );
});

export const FieldError = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseField.Error>
>(function FieldError({ className, ...props }, ref) {
  return (
    <BaseField.Error ref={ref} className={mergeClassName("fl-field-error", className)} {...props} />
  );
});

export const FieldControl = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithRef<typeof BaseField.Control>
>(function FieldControl({ className, ...props }, ref) {
  return (
    <BaseField.Control ref={ref} className={mergeClassName("fl-input", className)} {...props} />
  );
});

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Validity: BaseField.Validity,
  Item: BaseField.Item,
};
