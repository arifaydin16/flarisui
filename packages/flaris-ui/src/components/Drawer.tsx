import * as React from "react";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { cn, mergeClassName } from "../utils/cn";

export interface DrawerRootProps
  extends React.ComponentPropsWithRef<typeof BaseDrawer.Root> {
  swipeDirection?: "right" | "left" | "down" | "up";
}

export function DrawerRoot({
  swipeDirection = "right",
  ...props
}: DrawerRootProps) {
  return <BaseDrawer.Root swipeDirection={swipeDirection} {...props} />;
}

export interface DrawerContentProps
  extends React.ComponentPropsWithRef<typeof BaseDrawer.Popup> {
  side?: "right" | "left" | "bottom";
  showCloseButton?: boolean;
  disableAnimation?: boolean;
}

export const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  function DrawerContent(
    {
      side = "right",
      showCloseButton = true,
      disableAnimation,
      className,
      children,
      ...props
    },
    ref
  ) {
    const { portalProps } = useFlarisMotion({ disableAnimation });

    return (
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="fl-drawer-backdrop" {...portalProps} />
        <BaseDrawer.Viewport
          className="fl-drawer-viewport"
          data-side={side}
          {...portalProps}
        >
          <BaseDrawer.Popup
            ref={ref}
            data-side={side}
            {...portalProps}
            className={mergeClassName("fl-drawer-popup", className)}
            {...props}
          >
            <BaseDrawer.Content className="fl-drawer-inner">
              {children}
            </BaseDrawer.Content>
            {showCloseButton && (
              <BaseDrawer.Close className="fl-icon-close" aria-label="Close drawer">
                <X size={16} aria-hidden="true" />
              </BaseDrawer.Close>
            )}
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    );
  }
);

export const DrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function DrawerHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn("fl-dialog-header", className)} {...props} />;
});

export const DrawerTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithRef<typeof BaseDrawer.Title>
>(function DrawerTitle({ className, ...props }, ref) {
  return (
    <BaseDrawer.Title ref={ref} className={mergeClassName("fl-dialog-title", className)} {...props} />
  );
});

export const DrawerDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithRef<typeof BaseDrawer.Description>
>(function DrawerDescription({ className, ...props }, ref) {
  return (
    <BaseDrawer.Description
      ref={ref}
      className={mergeClassName("fl-dialog-description", className)}
      {...props}
    />
  );
});

export const DrawerFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function DrawerFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn("fl-dialog-footer", className)} {...props} />;
});

export const Drawer = {
  Root: DrawerRoot,
  Trigger: BaseDrawer.Trigger,
  Content: DrawerContent,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Footer: DrawerFooter,
  Close: BaseDrawer.Close,
};
