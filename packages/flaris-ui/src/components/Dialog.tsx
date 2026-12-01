import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { cn, mergeClassName } from "../utils/cn";

export interface DialogContentProps
  extends React.ComponentPropsWithRef<typeof BaseDialog.Popup> {
  size?: "sm" | "md" | "lg";
  showCloseButton?: boolean;
  disableAnimation?: boolean;
}

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent(
    {
      size = "md",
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
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fl-dialog-backdrop" {...portalProps} />
        <BaseDialog.Viewport className="fl-dialog-viewport" {...portalProps}>
          <BaseDialog.Popup
            ref={ref}
            data-size={size}
            {...portalProps}
            className={mergeClassName("fl-dialog-popup", className)}
            {...props}
          >
            {children}
            {showCloseButton && (
              <BaseDialog.Close className="fl-icon-close" aria-label="Close dialog">
                <X size={16} aria-hidden="true" />
              </BaseDialog.Close>
            )}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    );
  }
);

export const DialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function DialogHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn("fl-dialog-header", className)} {...props} />;
});

export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithRef<typeof BaseDialog.Title>
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <BaseDialog.Title ref={ref} className={mergeClassName("fl-dialog-title", className)} {...props} />
  );
});

export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithRef<typeof BaseDialog.Description>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <BaseDialog.Description
      ref={ref}
      className={mergeClassName("fl-dialog-description", className)}
      {...props}
    />
  );
});

export const DialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function DialogFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn("fl-dialog-footer", className)} {...props} />;
});

export const Dialog = {
  Root: BaseDialog.Root,
  Trigger: BaseDialog.Trigger,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Footer: DialogFooter,
  Close: BaseDialog.Close,
};
