import "./checkbox.scss";

import type {
  ComponentProps,
  ReactNode,
} from "react";

import { cn } from "../utils/cn";

export type CheckboxSize =
  | "sm"
  | "md";

export type CheckboxProps =
  Omit<
    ComponentProps<"input">,
    "type" | "size" | "children" | "className"
  > & {
    children?: ReactNode;
    size?: CheckboxSize;
    className?: string;
  };

export function Checkbox({
  children,
  size = "md",
  className,
  ref,
  ...props
}: CheckboxProps) {
  return (
    <label
      className={cn(
        "lc-checkbox",
        className,
      )}
      data-size={size}
    >
      <input
        {...props}
        ref={ref}
        type="checkbox"
        className="lc-checkbox__input"
      />

      <span
        className="lc-checkbox__control"
        aria-hidden="true"
      />

      {children && (
        <span className="lc-checkbox__label">
          {children}
        </span>
      )}
    </label>
  );
}