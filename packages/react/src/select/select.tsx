import "./select.scss";

import * as SelectPrimitive from "@radix-ui/react-select";
import type { ComponentProps } from "react";

import { cn } from "../utils/cn";

export type SelectSize = "sm" | "md";

export type SelectProps =
  ComponentProps<typeof SelectPrimitive.Root>;

export function Select(props: SelectProps) {
  return <SelectPrimitive.Root {...props} />;
}

export type SelectTriggerProps =
  ComponentProps<typeof SelectPrimitive.Trigger> & {
    size?: SelectSize;
  };

export function SelectTrigger({
  size = "md",
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      className={cn("lc-select__trigger", className)}
      data-size={size}
      {...props}
    >
      {children}

      <SelectPrimitive.Icon
        className="lc-select__icon"
        aria-hidden="true"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export type SelectValueProps =
  ComponentProps<typeof SelectPrimitive.Value>;

export function SelectValue(props: SelectValueProps) {
  return <SelectPrimitive.Value {...props} />;
}

export type SelectContentProps =
  ComponentProps<typeof SelectPrimitive.Content>;

export function SelectContent({
  children,
  className,
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        position="popper"
        sideOffset={4}
        className={cn("lc-select__content", className)}
        {...props}
      >
        <SelectPrimitive.Viewport className="lc-select__viewport">
          {children}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export type SelectItemProps =
  ComponentProps<typeof SelectPrimitive.Item>;

export function SelectItem({
  children,
  className,
  ...props
}: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      className={cn("lc-select__item", className)}
      {...props}
    >
      <SelectPrimitive.ItemText>
        {children}
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}