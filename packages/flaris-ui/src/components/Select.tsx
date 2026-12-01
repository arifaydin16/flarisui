import * as React from "react";
import { Select as BaseSelect, type SelectRootProps } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export function SelectRoot<Value, Multiple extends boolean | undefined = false>({
  modal = false,
  ...props
}: SelectRootProps<Value, Multiple>) {
  return <BaseSelect.Root modal={modal} {...props} />;
}

export interface SelectTriggerProps
  extends React.ComponentPropsWithRef<typeof BaseSelect.Trigger> {
  placeholder?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  invalid?: boolean;
}

export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger(
    { placeholder = "Select an option", size = "md", invalid = false, className, children, ...props },
    ref
  ) {
    return (
      <BaseSelect.Trigger
        ref={ref}
        data-size={size}
        data-invalid={invalid ? "true" : undefined}
        className={mergeClassName("fl-select-trigger", className)}
        {...props}
      >
        {children ?? <BaseSelect.Value placeholder={placeholder} className="fl-select-value" />}
        <BaseSelect.Icon className="fl-select-icon">
          <ChevronDown size={15} aria-hidden="true" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
    );
  }
);

export interface SelectContentProps
  extends React.ComponentPropsWithRef<typeof BaseSelect.Popup> {
  sideOffset?: number;
  disableAnimation?: boolean;
}

export const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  function SelectContent(
    { sideOffset = 6, disableAnimation, className, children, ...props },
    ref
  ) {
    const { portalProps } = useFlarisMotion({ disableAnimation });

    return (
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          sideOffset={sideOffset}
          alignItemWithTrigger={false}
          className="fl-positioner"
          {...portalProps}
        >
          <BaseSelect.Popup
            ref={ref}
            {...portalProps}
            className={mergeClassName("fl-select-popup", className)}
            {...props}
          >
            <BaseSelect.List className="fl-select-list">{children}</BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    );
  }
);

export const SelectItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseSelect.Item>
>(function SelectItem({ className, children, ...props }, ref) {
  return (
    <BaseSelect.Item
      ref={ref}
      className={mergeClassName("fl-select-item", className)}
      {...props}
    >
      <BaseSelect.ItemText className="fl-select-item-text">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="fl-select-item-indicator">
        <Check size={14} strokeWidth={2.4} aria-hidden="true" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
});

export const SelectGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseSelect.GroupLabel>
>(function SelectGroupLabel({ className, ...props }, ref) {
  return (
    <BaseSelect.GroupLabel
      ref={ref}
      className={mergeClassName("fl-menu-group-label", className)}
      {...props}
    />
  );
});

export const SelectSeparator = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseSelect.Separator>
>(function SelectSeparator({ className, ...props }, ref) {
  return (
    <BaseSelect.Separator
      ref={ref}
      className={mergeClassName("fl-menu-separator", className)}
      {...props}
    />
  );
});

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: BaseSelect.Value,
  Content: SelectContent,
  Item: SelectItem,
  Group: BaseSelect.Group,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
};
