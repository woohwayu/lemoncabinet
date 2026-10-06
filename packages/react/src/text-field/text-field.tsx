import "./text-field.scss";

import { useId } from "react";

import {
  Input,
  type InputProps,
} from "../input/input";

export type TextFieldProps = Omit<InputProps, 'aria-describedby'> & {
  label: string;
  description?: string;
  errorMessage?: string;
};

export function TextField({
  label,
  description,
  errorMessage,
  id,
  ref,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const descriptionId = description
    ? `${inputId}-description`
    : undefined;

  const errorId = errorMessage
    ? `${inputId}-error`
    : undefined;

  const describedBy = [
    descriptionId,
    errorId,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className="lc-text-field">
      <label
        className="lc-text-field__label"
        htmlFor={inputId}
      >
        {label}

        {inputProps.required && (
          <span
            className="lc-text-field__required"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      <Input
        {...inputProps}
        ref={ref}
        id={inputId}
        aria-describedby={describedBy}
        aria-invalid={
          errorMessage
            ? true
            : inputProps["aria-invalid"]
        }
      />

      {description && (
        <p
          id={descriptionId}
          className="lc-text-field__description"
        >
          {description}
        </p>
      )}

      {errorMessage && (
        <p
          id={errorId}
          className="lc-text-field__error"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}