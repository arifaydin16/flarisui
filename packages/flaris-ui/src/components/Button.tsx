import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { cn, mergeClassName } from "../utils/cn";

export type ButtonVariant = "solid" | "soft" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ComponentPropsWithRef<typeof BaseButton> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  /**
   * Disable press and hover animations for this instance.
   */
  disableAnimation?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "solid",
      size = "md",
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disableAnimation,
      className,
      children,
      ...props
    },
    ref
  ) {
    const { motionProps } = useFlarisMotion({ disableAnimation });
    const isDisabled = disabled || loading;

    return (
      <BaseButton
        ref={ref}
        disabled={isDisabled}
        data-variant={variant}
        data-size={size}
        data-loading={loading ? "true" : undefined}
        data-full-width={fullWidth ? "true" : undefined}
        {...motionProps}
        className={mergeClassName("fl-button", className)}
        {...props}
      >
        {loading ? (
          <span className="fl-spinner" aria-hidden="true" />
        ) : leftIcon ? (
          <span className="fl-button-icon" aria-hidden="true">
            {leftIcon}
          </span>
        ) : null}
        {children != null && <span className="fl-button-label">{children}</span>}
        {!loading && rightIcon ? (
          <span className="fl-button-icon" aria-hidden="true">
            {rightIcon}
          </span>
        ) : null}
      </BaseButton>
    );
  }
);
