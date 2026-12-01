import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export function MenuRoot<Payload = unknown>({
  modal = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseMenu.Root<Payload>>) {
  return <BaseMenu.Root modal={modal} {...props} />;
}

export interface MenuContentProps
  extends React.ComponentPropsWithRef<typeof BaseMenu.Popup> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  disableAnimation?: boolean;
}

export const MenuContent = React.forwardRef<HTMLDivElement, MenuContentProps>(
  function MenuContent(
    {
      side = "bottom",
      align = "start",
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
      <BaseMenu.Portal>
        <BaseMenu.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="fl-positioner"
          {...portalProps}
        >
          <BaseMenu.Popup
            ref={ref}
            {...portalProps}
            className={mergeClassName("fl-menu-popup", className)}
            {...props}
          >
            {children}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    );
  }
);

export interface MenuItemProps
  extends React.ComponentPropsWithRef<typeof BaseMenu.Item> {
  tone?: "default" | "danger";
  icon?: React.ReactNode;
  shortcut?: React.ReactNode;
}

export const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(
  function MenuItem(
    { tone = "default", icon, shortcut, className, children, ...props },
    ref
  ) {
    return (
      <BaseMenu.Item
        ref={ref}
        data-tone={tone}
        className={mergeClassName("fl-menu-item", className)}
        {...props}
      >
        {icon && (
          <span className="fl-menu-item-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <span className="fl-menu-item-label">{children}</span>
        {shortcut && <span className="fl-menu-item-shortcut">{shortcut}</span>}
      </BaseMenu.Item>
    );
  }
);

export const MenuCheckboxItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseMenu.CheckboxItem>
>(function MenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <BaseMenu.CheckboxItem
      ref={ref}
      className={mergeClassName("fl-menu-item fl-menu-checkbox-item", className)}
      {...props}
    >
      <BaseMenu.CheckboxItemIndicator className="fl-menu-check-indicator">
        <Check size={14} strokeWidth={2.4} aria-hidden="true" />
      </BaseMenu.CheckboxItemIndicator>
      <span className="fl-menu-item-label">{children}</span>
    </BaseMenu.CheckboxItem>
  );
});

export const MenuSeparator = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseMenu.Separator>
>(function MenuSeparator({ className, ...props }, ref) {
  return (
    <BaseMenu.Separator
      ref={ref}
      className={mergeClassName("fl-menu-separator", className)}
      {...props}
    />
  );
});

export const MenuGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseMenu.GroupLabel>
>(function MenuGroupLabel({ className, ...props }, ref) {
  return (
    <BaseMenu.GroupLabel
      ref={ref}
      className={mergeClassName("fl-menu-group-label", className)}
      {...props}
    />
  );
});

export const Menu = {
  Root: MenuRoot,
  Trigger: BaseMenu.Trigger,
  Content: MenuContent,
  Item: MenuItem,
  CheckboxItem: MenuCheckboxItem,
  Separator: MenuSeparator,
  Group: BaseMenu.Group,
  GroupLabel: MenuGroupLabel,
};
