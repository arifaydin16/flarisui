import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export interface TooltipContentProps
  extends React.ComponentPropsWithRef<typeof BaseTooltip.Popup> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  disableAnimation?: boolean;
}

export const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  function TooltipContent(
    {
      side = "top",
      align = "center",
      sideOffset = 6,
      disableAnimation,
      className,
      children,
      ...props
    },
    ref
  ) {
    const { portalProps } = useFlarisMotion({ disableAnimation });

    return (
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="fl-positioner"
          {...portalProps}
        >
          <BaseTooltip.Popup
            ref={ref}
            {...portalProps}
            className={mergeClassName("fl-tooltip-popup", className)}
            {...props}
          >
            {children}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    );
  }
);

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  delay?: number;
  disableAnimation?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function TooltipRoot({
  content,
  children,
  side = "top",
  align = "center",
  sideOffset = 6,
  delay = 180,
  disableAnimation,
  open,
  defaultOpen,
  onOpenChange,
}: TooltipProps) {
  const triggerNode = React.isValidElement(children) ? (
    <BaseTooltip.Trigger delay={delay} render={children} />
  ) : (
    <BaseTooltip.Trigger delay={delay} className="fl-tooltip-fallback-trigger">
      {children}
    </BaseTooltip.Trigger>
  );

  return (
    <BaseTooltip.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (nextOpen) => onOpenChange(nextOpen) : undefined}
    >
      {triggerNode}
      <TooltipContent
        side={side}
        align={align}
        sideOffset={sideOffset}
        disableAnimation={disableAnimation}
      >
        {content}
      </TooltipContent>
    </BaseTooltip.Root>
  );
}

export const Tooltip = Object.assign(TooltipRoot, {
  Provider: BaseTooltip.Provider,
  Root: BaseTooltip.Root,
  Trigger: BaseTooltip.Trigger,
  Content: TooltipContent,
});
