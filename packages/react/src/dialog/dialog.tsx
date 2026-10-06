import "./dialog.scss";

import type {
  ComponentProps,
  ReactNode,
} from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";

import { cn } from "../utils/cn";

export type DialogProps =
  ComponentProps<typeof DialogPrimitive.Root>;

export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root {...props} />;
}

export type DialogTriggerProps =
  ComponentProps<typeof DialogPrimitive.Trigger>;

export function DialogTrigger(
  props: DialogTriggerProps,
) {
  return <DialogPrimitive.Trigger {...props} />;
}

export type DialogCloseProps =
  ComponentProps<typeof DialogPrimitive.Close>;

export function DialogClose(
  props: DialogCloseProps,
) {
  return <DialogPrimitive.Close {...props} />;
}

export type DialogTitleProps =
  ComponentProps<typeof DialogPrimitive.Title>;

export function DialogTitle({
  className,
  ...props
}: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      className={cn(
        "lc-dialog__title",
        className,
      )}
      {...props}
    />
  );
}

export type DialogDescriptionProps =
  ComponentProps<
    typeof DialogPrimitive.Description
  >;

export function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      className={cn(
        "lc-dialog__description",
        className,
      )}
      {...props}
    />
  );
}

export type DialogContentProps =
  ComponentProps<typeof DialogPrimitive.Content> & {
    children?: ReactNode;
  };

export function DialogContent({
  children,
  className,
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="lc-dialog__overlay"
      />

      <DialogPrimitive.Content
        className={cn(
          "lc-dialog__content",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}