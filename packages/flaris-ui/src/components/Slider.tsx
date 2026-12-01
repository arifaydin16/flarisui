import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useFlarisMotion } from "../provider/FlarisProvider";
import { mergeClassName } from "../utils/cn";

export interface SliderProps
  extends React.ComponentPropsWithRef<typeof BaseSlider.Root> {
  label?: React.ReactNode;
  showValue?: boolean;
  formatValue?: (value: number | readonly number[]) => string;
  disableAnimation?: boolean;
}

export const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  function Slider(
    {
      label,
      showValue = false,
      formatValue,
      disableAnimation,
      className,
      value,
      defaultValue,
      ...props
    },
    ref
  ) {
    const { motionProps } = useFlarisMotion({ disableAnimation });
    const thumbCount = Array.isArray(value)
      ? value.length
      : Array.isArray(defaultValue)
        ? defaultValue.length
        : 1;

    return (
      <BaseSlider.Root
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        {...motionProps}
        className={mergeClassName("fl-slider", className)}
        {...props}
      >
        {(label || showValue) && (
          <div className="fl-slider-header">
            {label ? <span className="fl-slider-label">{label}</span> : <span />}
            {showValue && (
              <BaseSlider.Value className="fl-slider-value">
                {(_, val) =>
                  formatValue
                    ? formatValue(val)
                    : Array.isArray(val)
                      ? val.join(" – ")
                      : String(val)
                }
              </BaseSlider.Value>
            )}
          </div>
        )}
        <BaseSlider.Control className="fl-slider-control">
          <BaseSlider.Track className="fl-slider-track">
            <BaseSlider.Indicator className="fl-slider-indicator" />
            {Array.from({ length: thumbCount }, (_, i) => (
              <BaseSlider.Thumb key={i} index={i} className="fl-slider-thumb" />
            ))}
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    );
  }
);
