import "./radio.scss";

import type {
  ComponentProps,
  ReactNode,
} from "react";

import { useRadioGroupContext } from "../radio-group/radio-group-context";
import { cn } from "../utils/cn";

export type RadioSize =
  | "sm"
  | "md";

export type RadioProps =
  Omit<
    ComponentProps<"input">,
    "type" | "size" | "children" | "className"
  > & {
    children?: ReactNode;
    size?: RadioSize;
    className?: string;
  };

export function Radio({
  children,
  size,
  className,
  ref,
  ...props
}: RadioProps) {
  const group = useRadioGroupContext();

  return (
    <label
      className={cn(
        "lc-radio",
        className,
      )}
      data-size={size ?? group?.size ?? "md"}
    >
      <input
        {...props}
        ref={ref}
        type="radio"
        className="lc-radio__input"
        name={group ? group.name : props.name}
        form={group?.form ?? props.form}
        checked={group ? group.value === String(props.value ?? "on") : props.checked}
        defaultChecked={group ? undefined : props.defaultChecked}
        disabled={group?.disabled || props.disabled}
        required={group?.required || props.required}
        onChange={group ? (event) => {
          const selectedValue = event.currentTarget.value;
          props.onChange?.(event);
          group.onValueChange?.(selectedValue);
        } : props.onChange}
      />

      <span
        className="lc-radio__control"
        aria-hidden="true"
      />

      {children && (
        <span className="lc-radio__label">
          {children}
        </span>
      )}
    </label>
  );
}
