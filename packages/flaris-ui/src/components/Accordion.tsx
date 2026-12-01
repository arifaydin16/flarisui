import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

const AccordionMotionContext = React.createContext<{ disableAnimation?: boolean }>({});

export interface AccordionRootProps
  extends React.ComponentPropsWithRef<typeof BaseAccordion.Root> {
  variant?: "outlined" | "plain";
  disableAnimation?: boolean;
}

export const AccordionRoot = React.forwardRef<HTMLDivElement, AccordionRootProps>(
  function AccordionRoot(
    { variant = "outlined", disableAnimation, className, ...props },
    ref
  ) {
    const { motionProps } = useFlarisMotion({ disableAnimation });

    return (
      <AccordionMotionContext.Provider value={{ disableAnimation }}>
        <BaseAccordion.Root
          ref={ref}
          data-variant={variant}
          {...motionProps}
          className={mergeClassName("fl-accordion", className)}
          {...props}
        />
      </AccordionMotionContext.Provider>
    );
  }
);

export const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseAccordion.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <BaseAccordion.Item
      ref={ref}
      className={mergeClassName("fl-accordion-item", className)}
      {...props}
    />
  );
});

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithRef<typeof BaseAccordion.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  const { disableAnimation } = React.useContext(AccordionMotionContext);
  const { motionProps } = useFlarisMotion({ disableAnimation });

  return (
    <BaseAccordion.Header className="fl-accordion-header">
      <BaseAccordion.Trigger
        ref={ref}
        {...motionProps}
        className={mergeClassName("fl-accordion-trigger", className)}
        {...props}
      >
        <span className="fl-accordion-trigger-text">{children}</span>
        <ChevronDown className="fl-accordion-chevron" size={16} aria-hidden="true" />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
});

export const AccordionPanel = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithRef<typeof BaseAccordion.Panel>
>(function AccordionPanel({ className, children, ...props }, ref) {
  const { disableAnimation } = React.useContext(AccordionMotionContext);
  const { motionProps } = useFlarisMotion({ disableAnimation });

  return (
    <BaseAccordion.Panel
      ref={ref}
      {...motionProps}
      className={mergeClassName("fl-accordion-panel", className)}
      {...props}
    >
      <div className="fl-accordion-panel-inner">{children}</div>
    </BaseAccordion.Panel>
  );
});

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
};
