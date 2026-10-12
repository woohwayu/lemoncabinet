import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
  type ComponentProps,
  type ReactElement,
} from "react";

import { cn } from "../utils/cn";
import "./form-field.scss";

type FormFieldContextValue = {
  id: string;
  descriptionId: string;
  messageId: string;
  invalid: boolean;
  hasDescription: boolean;
  hasMessage: boolean;
};

const FormFieldContext =
  createContext<FormFieldContextValue | null>(null);

function useFormFieldContext() {
  const context = useContext(FormFieldContext);

  if (!context) {
    throw new Error(
      "FormField components must be used within FormField",
    );
  }

  return context;
}

export type FormFieldProps = ComponentProps<"div"> & {
  invalid?: boolean;
  hasDescription?: boolean;
  hasMessage?: boolean;
};

export function FormField({
  children,
  className,
  invalid = false,
  hasDescription = false,
  hasMessage = false,
  ...props
}: FormFieldProps) {
  const id = useId();

  const context: FormFieldContextValue = {
    id: `${id}-control`,
    descriptionId: `${id}-description`,
    messageId: `${id}-message`,
    invalid,
    hasDescription,
    hasMessage,
  };

  return (
    <FormFieldContext.Provider value={context}>
      <div
        className={cn("lc-form-field", className)}
        data-invalid={invalid || undefined}
        {...props}
      >
        {children}
      </div>
    </FormFieldContext.Provider>
  );
}

// FormControl
type ControlProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false";
};

export type FormControlProps = {
  children: ReactElement<ControlProps>;
};

export function FormControl({ children }: FormControlProps) {
  const {
    id,
    descriptionId,
    messageId,
    invalid,
    hasDescription,
    hasMessage,
  } = useFormFieldContext();

  const child = Children.only(children);

  if (!isValidElement<ControlProps>(child)) {
    throw new Error("FormControl requires a single React element");
  }

  const describedBy = [
    child.props["aria-describedby"],
    hasDescription ? descriptionId : undefined,
    invalid && hasMessage ? messageId : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return cloneElement(child, {
    id,
    "aria-describedby": describedBy || undefined,
    "aria-invalid": invalid ? true : child.props["aria-invalid"],
  });
}

export type FormLabelProps = ComponentProps<"label">;

export function FormLabel({
  className,
  ...props
}: FormLabelProps) {
  const { id } = useFormFieldContext();

  return (
    <label
      htmlFor={id}
      className={cn("lc-form-field__label", className)}
      {...props}
    />
  );
}

export type FormDescriptionProps = ComponentProps<"p">;

export function FormDescription({
  className,
  ...props
}: FormDescriptionProps) {
  const { descriptionId } = useFormFieldContext();

  return (
    <p
      id={descriptionId}
      className={cn("lc-form-field__description", className)}
      {...props}
    />
  );
}

export type FormMessageProps = ComponentProps<"p">;

export function FormMessage({
  className,
  ...props
}: FormMessageProps) {
  const { messageId } = useFormFieldContext();

  return (
    <p
      id={messageId}
      className={cn("lc-form-field__message", className)}
      {...props}
    />
  );
}
