import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export interface ProgressProps
  extends React.ComponentPropsWithRef<typeof BaseProgress.Root> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  showValue?: boolean;
  size?: "sm" | "md";
  disableAnimation?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  function Progress(
    {
      label,
      description,
      showValue = false,
      size = "md",
      disableAnimation,
      value,
      className,
      ...props
    },
    ref
  ) {
    const { motionProps } = useFlarisMotion({ disableAnimation });
    const isIndeterminate = value === null || value === undefined;

    return (
      <BaseProgress.Root
        ref={ref}
        value={value ?? null}
        data-size={size}
        data-indeterminate={isIndeterminate ? "true" : undefined}
        {...motionProps}
        className={mergeClassName("fl-progress", className)}
        {...props}
      >
        {(label || (showValue && !isIndeterminate)) && (
          <div className="fl-progress-header">
            {label ? (
              <BaseProgress.Label className="fl-progress-label">
                {label}
              </BaseProgress.Label>
            ) : (
              <span />
            )}
            {showValue && !isIndeterminate && (
              <BaseProgress.Value className="fl-progress-value" />
            )}
          </div>
        )}
        <BaseProgress.Track className="fl-progress-track">
          <BaseProgress.Indicator className="fl-progress-indicator" />
        </BaseProgress.Track>
        {description && <p className="fl-progress-description">{description}</p>}
      </BaseProgress.Root>
    );
  }
);

export interface MeterProps
  extends React.ComponentPropsWithRef<typeof BaseMeter.Root> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  showValue?: boolean;
  tone?: "accent" | "success" | "warning" | "danger";
}

export const Meter = React.forwardRef<HTMLDivElement, MeterProps>(
  function Meter(
    { label, description, showValue = true, tone = "accent", className, ...props },
    ref
  ) {
    return (
      <BaseMeter.Root
        ref={ref}
        data-tone={tone}
        className={mergeClassName("fl-meter", className)}
        {...props}
      >
        {(label || showValue) && (
          <div className="fl-progress-header">
            {label ? (
              <BaseMeter.Label className="fl-progress-label">{label}</BaseMeter.Label>
            ) : (
              <span />
            )}
            {showValue && <BaseMeter.Value className="fl-progress-value" />}
          </div>
        )}
        <BaseMeter.Track className="fl-progress-track">
          <BaseMeter.Indicator className="fl-meter-indicator" />
        </BaseMeter.Track>
        {description && <p className="fl-progress-description">{description}</p>}
      </BaseMeter.Root>
    );
  }
);
