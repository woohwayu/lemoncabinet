import "./button.scss";

import type { ComponentProps } from "react";

import { cn } from "../utils/cn";

export type ButtonVariant =
  | 'primary'
  | 'secondary';

export type ButtonSize =
  | "sm"
  | "md";

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  children,
  className,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn("lc-button", className)}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {children}
    </button>
  );
}