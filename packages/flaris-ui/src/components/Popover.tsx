import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export interface PopoverContentProps
  extends React.ComponentPropsWithRef<typeof BasePopover.Popup> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  disableAnimation?: boolean;
}

export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent(
    {
      side = "bottom",
      align = "center",
      sideOffset = 8,
      disableAnimation,
      className,
      children,
      ...props
    },
    ref
  ) {
    const { portalProps } = useFlarisMotion({ disableAnimation });

    return (
      <BasePopover.Portal>
        <BasePopover.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="fl-positioner"
          {...portalProps}
        >
          <BasePopover.Popup
            ref={ref}
            {...portalProps}
            className={mergeClassName("fl-popover-popup", className)}
            {...props}
          >
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    );
  }
);

export const PopoverTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithRef<typeof BasePopover.Title>
>(function PopoverTitle({ className, ...props }, ref) {
  return (
    <BasePopover.Title ref={ref} className={mergeClassName("fl-popover-title", className)} {...props} />
  );
});

export const PopoverDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithRef<typeof BasePopover.Description>
>(function PopoverDescription({ className, ...props }, ref) {
  return (
    <BasePopover.Description
      ref={ref}
      className={mergeClassName("fl-popover-description", className)}
      {...props}
    />
  );
});

export const Popover = {
  Root: BasePopover.Root,
  Trigger: BasePopover.Trigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: BasePopover.Close,
};
