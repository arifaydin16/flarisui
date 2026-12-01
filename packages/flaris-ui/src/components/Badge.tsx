import * as React from "react";
import { cn } from "../utils/cn";

export type BadgeVariant =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "outline";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(
    { variant = "neutral", size = "md", dot = false, className, children, ...props },
    ref
  ) {
    return (
      <span
        ref={ref}
        data-variant={variant}
        data-size={size}
        className={cn("fl-badge", className)}
        {...props}
      >
        {dot && <span className="fl-badge-dot" aria-hidden="true" />}
        {children}
      </span>
    );
  }
);
