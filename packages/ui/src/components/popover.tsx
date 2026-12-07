import type { ComponentProps, JSX, ValidComponent } from "solid-js";
import { Show, splitProps } from "solid-js";
import * as PopoverPrimitive from "@kobalte/core/popover";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { X } from "lucide-solid";
import { cn } from "../lib/utils";

export type PopoverProps = PopoverPrimitive.PopoverRootProps;

export function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Root gutter={8} {...props} />;
}

export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverPortal = PopoverPrimitive.Portal;
export const PopoverClose = PopoverPrimitive.CloseButton;

export type PopoverContentProps<T extends ValidComponent = "div"> =
  PopoverPrimitive.PopoverContentProps<T> & {
    class?: string;
    showArrow?: boolean;
    showCloseButton?: boolean;
    children?: JSX.Element;
  };

export function PopoverContent<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, PopoverContentProps<T>>,
) {
  const [local, others] = splitProps(props as PopoverContentProps, [
    "class",
    "showArrow",
    "showCloseButton",
    "children",
  ]);

  return (
    <PopoverPortal>
      <PopoverPrimitive.Content
        class={cn(
          "kain-popover-content z-50 w-72 rounded-lg border border-border/90 bg-popover p-4 text-popover-foreground shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] focus:outline-none",
          local.class,
        )}
        {...others}
      >
        <Show when={local.showArrow}>
          <PopoverPrimitive.Arrow />
        </Show>

        {local.children}

        <Show when={local.showCloseButton}>
          <PopoverPrimitive.CloseButton
            aria-label="Close popover"
            class="absolute right-2.5 top-2.5 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none"
          >
            <X class="size-3.5" />
          </PopoverPrimitive.CloseButton>
        </Show>
      </PopoverPrimitive.Content>
    </PopoverPortal>
  );
}

export type PopoverHeaderProps = ComponentProps<"div">;

export function PopoverHeader(props: PopoverHeaderProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <div
      class={cn("mb-2 flex flex-col space-y-1", local.class)}
      {...others}
    />
  );
}

export type PopoverTitleProps<T extends ValidComponent = "h2"> =
  PopoverPrimitive.PopoverTitleProps<T> & {
    class?: string;
  };

export function PopoverTitle<T extends ValidComponent = "h2">(
  props: PolymorphicProps<T, PopoverTitleProps<T>>,
) {
  const [local, others] = splitProps(props as PopoverTitleProps, ["class"]);

  return (
    <PopoverPrimitive.Title
      class={cn(
        "text-sm font-semibold leading-none tracking-[-0.01em] text-foreground",
        local.class,
      )}
      {...others}
    />
  );
}

export type PopoverDescriptionProps<T extends ValidComponent = "p"> =
  PopoverPrimitive.PopoverDescriptionProps<T> & {
    class?: string;
  };

export function PopoverDescription<T extends ValidComponent = "p">(
  props: PolymorphicProps<T, PopoverDescriptionProps<T>>,
) {
  const [local, others] = splitProps(props as PopoverDescriptionProps, [
    "class",
  ]);

  return (
    <PopoverPrimitive.Description
      class={cn("text-xs leading-relaxed text-muted-foreground", local.class)}
      {...others}
    />
  );
}
