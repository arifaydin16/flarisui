import * as React from "react";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { cn, mergeClassName } from "../utils/cn";

export const Separator = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseSeparator>
>(function Separator({ className, orientation = "horizontal", ...props }, ref) {
  return (
    <BaseSeparator
      ref={ref}
      orientation={orientation}
      className={mergeClassName("fl-separator", className)}
      {...props}
    />
  );
});

export const Kbd = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(function Kbd({ className, ...props }, ref) {
  return <kbd ref={ref} className={cn("fl-kbd", className)} {...props} />;
});

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  circle?: boolean;
  disableAnimation?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton({ circle = false, disableAnimation, className, style, ...props }, ref) {
    const { motionProps } = useFlarisMotion({ disableAnimation });

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-circle={circle ? "true" : undefined}
        {...motionProps}
        className={cn("fl-skeleton", className)}
        style={style}
        {...props}
      />
    );
  }
);
