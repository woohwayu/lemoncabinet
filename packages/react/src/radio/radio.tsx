import "./radio.scss";

import type {
  ComponentProps,
  ReactNode,
} from "react";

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
  size = "md",
  className,
  ref,
  ...props
}: RadioProps) {
  return (
    <label
      className={cn(
        "lc-radio",
        className,
      )}
      data-size={size}
    >
      <input
        {...props}
        ref={ref}
        type="radio"
        className="lc-radio__input"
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