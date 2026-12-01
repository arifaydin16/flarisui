import * as React from "react";
import { Info } from "lucide-react";
import { cn } from "../utils/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  resize?: "none" | "vertical" | "both";
  label?: React.ReactNode;
  required?: boolean;
  info?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      invalid = false,
      resize = "vertical",
      label,
      required = false,
      info,
      hint,
      error,
      className,
      style,
      id,
      ...props
    },
    ref
  ) {
    const generatedId = React.useId();
    const textareaId = id ?? (label ? generatedId : undefined);
    const isInvalid = invalid || Boolean(error);

    const textareaEl = (
      <textarea
        ref={ref}
        id={textareaId}
        required={required}
        aria-invalid={isInvalid || undefined}
        data-invalid={isInvalid ? "true" : undefined}
        className={cn("fl-textarea", className)}
        style={{ resize, ...style }}
        {...props}
      />
    );

    if (!label && !hint && !error) {
      return textareaEl;
    }

    return (
      <div className="fl-field">
        {label && (
          <label htmlFor={textareaId} className="fl-field-label">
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
        {textareaEl}
        {error ? (
          <div className="fl-field-error">{error}</div>
        ) : hint ? (
          <p className="fl-field-description">{hint}</p>
        ) : null}
      </div>
    );
  }
);
