import "./input.scss";

import type { ComponentProps } from "react";

import { cn } from "../utils/cn";

export type InputSize = "sm" | "md";

export type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  size?: InputSize;
};

export function Input({
  size = "md",
  className,
  ref,
  ...props
}: InputProps) {
  return (
    <input
      ref={ref}
      className={cn("lc-input", className)}
      data-size={size}
      {...props}
    />
  );
}