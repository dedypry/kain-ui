import type { ComponentProps, JSX, ValidComponent } from "solid-js";
import {
  createContext,
  createSignal,
  Show,
  splitProps,
  useContext,
} from "solid-js";
import * as DialogPrimitive from "@kobalte/core/dialog";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { X } from "lucide-solid";
import { cn } from "../lib/utils";

export type DialogSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "full";

export type DialogRadius = "none" | "sm" | "md" | "lg";
export type DialogBackdrop = "transparent" | "opaque" | "blur";
export type DialogPlacement = "auto" | "top" | "center" | "bottom";
export type DialogScrollBehavior = "normal" | "inside" | "outside";

export interface DialogClassNames {
  wrapper?: string;
  base?: string;
  backdrop?: string;
  header?: string;
  body?: string;
  footer?: string;
  closeButton?: string;
}

interface DialogContextValue {
  size: () => DialogSize | undefined;
  radius: () => DialogRadius;
  backdrop: () => DialogBackdrop | undefined;
  placement: () => DialogPlacement | undefined;
  scrollBehavior: () => DialogScrollBehavior;
  isDismissable: () => boolean;
  isKeyboardDismissDisabled: () => boolean;
  hideCloseButton: () => boolean;
  classNames: () => DialogClassNames | undefined;
  close: () => void;
}

const DialogContext = createContext<DialogContextValue>();

const SIZE_CLASSES: Record<DialogSize, string> = {
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "my-0 mx-0 h-dvh max-h-dvh w-screen max-w-full rounded-none",
};

const RADIUS_CLASSES: Record<DialogRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
};

const BACKDROP_CLASSES: Record<DialogBackdrop, string> = {
  transparent: "bg-transparent",
  opaque: "bg-black/50 dark:bg-black/70",
  blur: "bg-black/35 backdrop-blur-md dark:bg-black/60",
};

const PLACEMENT_CLASSES: Record<DialogPlacement, string> = {
  auto: "items-end sm:items-center",
  top: "items-start pt-12",
  center: "items-center",
  bottom: "items-end pb-6",
};

export interface UseDisclosureOptions {
  defaultOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

export function useDisclosure(options: UseDisclosureOptions = {}) {
  const [isOpen, setIsOpen] = createSignal(Boolean(options.defaultOpen));

  const onOpen = () => {
    setIsOpen(true);
    options.onOpen?.();
  };

  const onClose = () => {
    setIsOpen(false);
    options.onClose?.();
  };

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) options.onOpen?.();
    else options.onClose?.();
  };

  const onToggle = () => {
    onOpenChange(!isOpen());
  };

  return {
    isOpen,
    onOpen,
    onClose,
    onOpenChange,
    onToggle,
  };
}

export interface DialogProps {
  isOpen?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  size?: DialogSize;
  radius?: DialogRadius;
  backdrop?: DialogBackdrop;
  placement?: DialogPlacement;
  scrollBehavior?: DialogScrollBehavior;
  isDismissable?: boolean;
  isKeyboardDismissDisabled?: boolean;
  hideCloseButton?: boolean;
  classNames?: DialogClassNames;
  children?: JSX.Element;
}

export function Dialog(props: DialogProps) {
  const [internalOpen, setInternalOpen] = createSignal(
    Boolean(props.defaultOpen),
  );

  const isControlled = () =>
    props.isOpen !== undefined || props.open !== undefined;

  const currentOpen = () =>
    isControlled() ? Boolean(props.isOpen ?? props.open) : internalOpen();

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isControlled()) {
      setInternalOpen(nextOpen);
    }
    props.onOpenChange?.(nextOpen);
    if (!nextOpen) {
      props.onClose?.();
    }
  };

  const contextValue: DialogContextValue = {
    size: () => props.size,
    radius: () => props.radius ?? "lg",
    backdrop: () => props.backdrop,
    placement: () => props.placement,
    scrollBehavior: () => props.scrollBehavior ?? "normal",
    isDismissable: () => props.isDismissable !== false,
    isKeyboardDismissDisabled: () => Boolean(props.isKeyboardDismissDisabled),
    hideCloseButton: () => Boolean(props.hideCloseButton),
    classNames: () => props.classNames,
    close: () => handleOpenChange(false),
  };

  return (
    <DialogContext.Provider value={contextValue}>
      <DialogPrimitive.Root
        open={currentOpen()}
        onOpenChange={handleOpenChange}
        modal
      >
        {props.children}
      </DialogPrimitive.Root>
    </DialogContext.Provider>
  );
}

export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.CloseButton;

export type DialogOverlayProps<T extends ValidComponent = "div"> =
  DialogPrimitive.DialogOverlayProps<T> & {
    class?: string;
  };

export function DialogOverlay<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, DialogOverlayProps<T>>,
) {
  const ctx = useContext(DialogContext);
  const [local, others] = splitProps(props as DialogOverlayProps, ["class"]);

  const backdrop = () => ctx?.backdrop();

  return (
    <DialogPrimitive.Overlay
      class={cn(
        "kain-overlay fixed inset-0 z-50 transition-opacity",
        backdrop()
          ? BACKDROP_CLASSES[backdrop()!]
          : "bg-[var(--dialog-backdrop-bg,rgb(0_0_0/0.5))] backdrop-blur-[var(--dialog-backdrop-blur,0px)]",
        ctx?.classNames()?.backdrop,
        local.class,
      )}
      {...others}
    />
  );
}

export type DialogContentProps = {
  class?: string;
  hideClose?: boolean;
  children?: JSX.Element | ((onClose: () => void) => JSX.Element);
};

export function DialogContent(props: DialogContentProps) {
  const ctx = useContext(DialogContext);
  const size = () => ctx?.size();
  const radius = () => ctx?.radius() ?? "lg";
  const placement = () => ctx?.placement();
  const scrollBehavior = () => ctx?.scrollBehavior() ?? "normal";
  const isHideClose = () =>
    Boolean(props.hideClose ?? ctx?.hideCloseButton() ?? false);

  const resolvedChildren = () => {
    const ch = props.children;
    if (typeof ch === "function") {
      return ch(() => ctx?.close());
    }
    return ch;
  };

  return (
    <DialogPortal>
      <DialogOverlay />
      <div
        class={cn(
          "fixed inset-0 z-50 flex justify-center p-4",
          placement()
            ? PLACEMENT_CLASSES[placement()!]
            : "[align-items:var(--dialog-placement,center)]",
          scrollBehavior() === "outside" ? "overflow-y-auto" : "overflow-hidden",
          size() === "full" && "p-0",
          ctx?.classNames()?.wrapper,
        )}
      >
        <DialogPrimitive.Content
          onPointerDownOutside={(e) => {
            if (ctx && !ctx.isDismissable()) {
              e.preventDefault();
            }
          }}
          onInteractOutside={(e) => {
            if (ctx && !ctx.isDismissable()) {
              e.preventDefault();
            }
          }}
          onEscapeKeyDown={(e) => {
            if (ctx && ctx.isKeyboardDismissDisabled()) {
              e.preventDefault();
            }
          }}
          class={cn(
            "kain-modal-content relative z-50 flex w-full flex-col border border-border/80 bg-popover text-popover-foreground shadow-[0_24px_64px_-16px_rgba(15,23,42,0.24)] focus:outline-none",
            size()
              ? SIZE_CLASSES[size()!]
              : "max-w-[var(--dialog-max-width,42rem)]",
            size() !== "full" && RADIUS_CLASSES[radius()],
            scrollBehavior() === "inside" && "max-h-[calc(100dvh-4rem)]",
            ctx?.classNames()?.base,
            props.class,
          )}
        >
          {resolvedChildren()}

          <Show when={!isHideClose()}>
            <DialogPrimitive.CloseButton
              aria-label="Close dialog"
              class={cn(
                "absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                ctx?.classNames()?.closeButton,
              )}
            >
              <X class="size-4" />
            </DialogPrimitive.CloseButton>
          </Show>
        </DialogPrimitive.Content>
      </div>
    </DialogPortal>
  );
}

export type DialogHeaderProps = ComponentProps<"header">;

export function DialogHeader(props: DialogHeaderProps) {
  const ctx = useContext(DialogContext);
  const [local, others] = splitProps(props, ["class"]);

  return (
    <header
      class={cn(
        "flex flex-col gap-1 px-6 pt-5 pb-3 pr-12 text-lg font-semibold tracking-[-0.02em] text-foreground",
        ctx?.classNames()?.header,
        local.class,
      )}
      {...others}
    />
  );
}

export type DialogBodyProps = ComponentProps<"div">;

export function DialogBody(props: DialogBodyProps) {
  const ctx = useContext(DialogContext);
  const [local, others] = splitProps(props, ["class"]);

  return (
    <div
      class={cn(
        "flex flex-1 flex-col gap-3 px-6 py-2 text-sm leading-relaxed text-muted-foreground",
        ctx?.scrollBehavior() === "inside" && "overflow-y-auto",
        ctx?.classNames()?.body,
        local.class,
      )}
      {...others}
    />
  );
}

export type DialogFooterProps = ComponentProps<"footer">;

export function DialogFooter(props: DialogFooterProps) {
  const ctx = useContext(DialogContext);
  const [local, others] = splitProps(props, ["class"]);

  return (
    <footer
      class={cn(
        "flex flex-row items-center justify-end gap-2 px-6 pt-3 pb-5",
        ctx?.classNames()?.footer,
        local.class,
      )}
      {...others}
    />
  );
}

export type DialogTitleProps<T extends ValidComponent = "h2"> =
  DialogPrimitive.DialogTitleProps<T> & {
    class?: string;
  };

export function DialogTitle<T extends ValidComponent = "h2">(
  props: PolymorphicProps<T, DialogTitleProps<T>>,
) {
  const [local, others] = splitProps(props as DialogTitleProps, ["class"]);

  return (
    <DialogPrimitive.Title
      class={cn(
        "text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground",
        local.class,
      )}
      {...others}
    />
  );
}

export type DialogDescriptionProps<T extends ValidComponent = "p"> =
  DialogPrimitive.DialogDescriptionProps<T> & {
    class?: string;
  };

export function DialogDescription<T extends ValidComponent = "p">(
  props: PolymorphicProps<T, DialogDescriptionProps<T>>,
) {
  const [local, others] = splitProps(props as DialogDescriptionProps, ["class"]);

  return (
    <DialogPrimitive.Description
      class={cn(
        "text-sm font-normal leading-relaxed text-muted-foreground",
        local.class,
      )}
      {...others}
    />
  );
}
