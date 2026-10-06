import "./switch.scss";

import type {
  ComponentProps,
  ReactNode,
} from "react";

import { cn } from "../utils/cn";

export type SwitchSize =
  | "sm"
  | "md";

export type SwitchProps =
  Omit<
    ComponentProps<"input">,
    "type" | "size" | "role" | "children" | "className"
  > & {
    children?: ReactNode;
    size?: SwitchSize;
    className?: string;
  };

export function Switch({
  children,
  size = "md",
  className,
  ref,
  ...props
}: SwitchProps) {
  return (
    <label
      className={cn(
        "lc-switch",
        className,
      )}
      data-size={size}
    >
      <input
        {...props}
        ref={ref}
        type="checkbox"
        role="switch"
        className="lc-switch__input"
      />

      <span
        className="lc-switch__track"
        aria-hidden="true"
      >
        <span className="lc-switch__thumb" />
      </span>

      {children && (
        <span className="lc-switch__label">
          {children}
        </span>
      )}
    </label>
  );
}