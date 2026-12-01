import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import { Info } from "lucide-react";
import { mergeClassName } from "../utils/cn";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps extends Omit<React.ComponentPropsWithRef<typeof BaseInput>, "size"> {
  size?: InputSize;
  invalid?: boolean;
  label?: React.ReactNode;
  required?: boolean;
  info?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  leftAdornment?: React.ReactNode;
  rightAdornment?: React.ReactNode;
  wrapperClassName?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      size = "md",
      invalid = false,
      label,
      required = false,
      info,
      hint,
      error,
      leftAdornment,
      rightAdornment,
      wrapperClassName,
      className,
      disabled,
      id,
      ...props
    },
    ref
  ) {
    const generatedId = React.useId();
    const inputId = id ?? (label ? generatedId : undefined);
    const isInvalid = invalid || Boolean(error);

    const inputControl =
      leftAdornment || rightAdornment ? (
        <div
          className={`fl-input-group ${wrapperClassName ?? ""}`.trim()}
          data-size={size}
          data-invalid={isInvalid ? "true" : undefined}
          data-disabled={disabled ? "true" : undefined}
        >
          {leftAdornment && (
            <span className="fl-input-adornment" aria-hidden="true">
              {leftAdornment}
            </span>
          )}
          <BaseInput
            ref={ref}
            id={inputId}
            required={required}
            disabled={disabled}
            aria-invalid={isInvalid || undefined}
            data-size={size}
            data-invalid={isInvalid ? "true" : undefined}
            className={mergeClassName("fl-input fl-input-grouped", className)}
            {...props}
          />
          {rightAdornment && (
            <span className="fl-input-adornment" aria-hidden="true">
              {rightAdornment}
            </span>
          )}
        </div>
      ) : (
        <BaseInput
          ref={ref}
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          data-size={size}
          data-invalid={isInvalid ? "true" : undefined}
          className={mergeClassName("fl-input", className)}
          {...props}
        />
      );

    if (!label && !hint && !error) {
      return inputControl;
    }

    return (
      <div className="fl-field">
        {label && (
          <label htmlFor={inputId} className="fl-field-label">
            <span>{label}</span>
            {required && (
              <span className="fl-field-required" aria-hidden="true">
                *
              </span>
            )}
            {info && (
              <span className="fl-field-info" title={info} aria-label={info}>
                <Info size={13} aria-hidden="true" />
              </span>
            )}
          </label>
        )}
        {inputControl}
        {error ? (
          <div className="fl-field-error">{error}</div>
        ) : hint ? (
          <p className="fl-field-description">{hint}</p>
        ) : null}
      </div>
    );
  }
);
