import "./radio-group.scss";

import { useEffect, useId, useImperativeHandle, useReducer, useRef, useState, type ComponentProps, type ReactNode } from "react";

import type { RadioSize } from "../radio/radio";
import { cn } from "../utils/cn";
import { RadioGroupContext } from "./radio-group-context";

export type RadioGroupOrientation = "horizontal" | "vertical";

export type RadioGroupProps = Omit<ComponentProps<"fieldset">, "defaultValue"> & {
  /** Accessible group name, rendered as a native legend. */
  label: ReactNode;
  /** Controlled selected value. Do not mix with defaultValue. */
  value?: string;
  /** Initial selection for an uncontrolled group; native form reset restores it. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  size?: RadioSize;
  /** Visual layout only; keyboard behavior remains native. */
  orientation?: RadioGroupOrientation;
};

export function RadioGroup({
  label,
  children,
  name,
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  required = false,
  size = "md",
  orientation = "vertical",
  className,
  form,
  ref,
  ...props
}: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name ?? `lc-radio-group-${generatedName}`;
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [, syncAfterReset] = useReducer((revision: number) => revision + 1, 0);
  const controlled = value !== undefined;
  useImperativeHandle(ref, () => fieldsetRef.current!, []);

  useEffect(() => {
    const ownerForm = fieldsetRef.current?.form;
    if (!ownerForm) return;

    let mounted = true;
    const handleReset = (event: Event) => {
      // Wait until all reset handlers can cancel the native reset.
      queueMicrotask(() => {
        if (!mounted || event.defaultPrevented) return;
        if (!controlled) setUncontrolledValue(defaultValue);
        // Native reset mutates checked without changing React state. Reapply the
        // current selection even when the controlled value (or default) is unchanged.
        syncAfterReset();
      });
    };
    ownerForm.addEventListener("reset", handleReset);
    return () => {
      mounted = false;
      ownerForm.removeEventListener("reset", handleReset);
    };
  }, [controlled, defaultValue, form]);

  return (
    <RadioGroupContext.Provider
      value={{
        name: groupName,
        value: controlled ? value : uncontrolledValue,
        onValueChange: (nextValue) => {
          if (!controlled) setUncontrolledValue(nextValue);
          onValueChange?.(nextValue);
        },
        disabled,
        required,
        size,
        form,
      }}
    >
      <fieldset
        {...props}
        ref={fieldsetRef}
        name={groupName}
        form={form}
        disabled={disabled}
        className={cn("lc-radio-group", className)}
        data-orientation={orientation}
        data-size={size}
      >
        <legend className="lc-radio-group__legend">{label}</legend>
        <div className="lc-radio-group__items">{children}</div>
      </fieldset>
    </RadioGroupContext.Provider>
  );
}
