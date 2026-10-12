import type { ComponentProps } from "react";

import { cn } from "../utils/cn";
import "./textarea.scss";

export type TextareaSize = "sm" | "md";

export type TextareaProps = ComponentProps<"textarea"> & {
  size?: TextareaSize;
};

export function Textarea({
  size = "md",
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      className={cn("lc-textarea", className)}
      data-size={size}
      {...props}
    />
  );
}