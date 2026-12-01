import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export type TabsVariant = "underline" | "pill";

const TabsMotionContext = React.createContext<{
  variant: TabsVariant;
  disableAnimation?: boolean;
}>({ variant: "underline" });

export interface TabsRootProps
  extends React.ComponentPropsWithRef<typeof BaseTabs.Root> {
  variant?: TabsVariant;
  disableAnimation?: boolean;
}

export const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(
  function TabsRoot(
    { variant = "underline", disableAnimation, className, ...props },
    ref
  ) {
    const { motionProps } = useFlarisMotion({ disableAnimation });

    return (
      <TabsMotionContext.Provider value={{ variant, disableAnimation }}>
        <BaseTabs.Root
          ref={ref}
          data-variant={variant}
          {...motionProps}
          className={mergeClassName("fl-tabs", className)}
          {...props}
        />
      </TabsMotionContext.Provider>
    );
  }
);

export const TabsList = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseTabs.List> & { showIndicator?: boolean }
>(function TabsList({ className, children, showIndicator = true, ...props }, ref) {
  const { variant, disableAnimation } = React.useContext(TabsMotionContext);
  const { motionProps } = useFlarisMotion({ disableAnimation });

  return (
    <BaseTabs.List
      ref={ref}
      data-variant={variant}
      {...motionProps}
      className={mergeClassName("fl-tabs-list", className)}
      {...props}
    >
      {children}
      {showIndicator && (
        <BaseTabs.Indicator
          data-variant={variant}
          {...motionProps}
          className="fl-tabs-indicator"
        />
      )}
    </BaseTabs.List>
  );
});

export const TabsTab = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithRef<typeof BaseTabs.Tab>
>(function TabsTab({ className, ...props }, ref) {
  const { variant, disableAnimation } = React.useContext(TabsMotionContext);
  const { motionProps } = useFlarisMotion({ disableAnimation });

  return (
    <BaseTabs.Tab
      ref={ref}
      data-variant={variant}
      {...motionProps}
      className={mergeClassName("fl-tabs-tab", className)}
      {...props}
    />
  );
});

export const TabsPanel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseTabs.Panel>
>(function TabsPanel({ className, ...props }, ref) {
  const { disableAnimation } = React.useContext(TabsMotionContext);
  const { motionProps } = useFlarisMotion({ disableAnimation });

  return (
    <BaseTabs.Panel
      ref={ref}
      {...motionProps}
      className={mergeClassName("fl-tabs-panel", className)}
      {...props}
    />
  );
});

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
  Indicator: BaseTabs.Indicator,
};
