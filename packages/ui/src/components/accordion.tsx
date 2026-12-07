import type { JSX, ValidComponent } from "solid-js";
import { createContext, Show, splitProps, useContext } from "solid-js";
import * as AccordionPrimitive from "@kobalte/core/accordion";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { ChevronDown } from "lucide-solid";
import { cn } from "../lib/utils";

export type AccordionVariant = "light" | "bordered" | "splitted" | "shadow";

const AccordionContext = createContext<() => AccordionVariant>(
  () => "light" as AccordionVariant,
);

export type AccordionProps<T extends ValidComponent = "div"> =
  AccordionPrimitive.AccordionRootProps<T> & {
    variant?: AccordionVariant;
    class?: string;
    children?: JSX.Element;
  };

const ROOT_VARIANT_CLASSES: Record<AccordionVariant, string> = {
  light: "flex w-full flex-col divide-y divide-border/80",
  bordered:
    "flex w-full flex-col divide-y divide-border/80 rounded-lg border border-border/90 bg-card px-4",
  splitted: "flex w-full flex-col gap-2.5",
  shadow:
    "flex w-full flex-col divide-y divide-border/80 rounded-lg border border-border/70 bg-card px-4 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.12)]",
};

export function Accordion<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, AccordionProps<T>>,
) {
  const [local, others] = splitProps(props as AccordionProps, [
    "variant",
    "collapsible",
    "class",
    "children",
  ]);

  const variant = () => local.variant ?? "light";

  return (
    <AccordionContext.Provider value={variant}>
      <AccordionPrimitive.Root
        collapsible={local.collapsible ?? true}
        class={cn(ROOT_VARIANT_CLASSES[variant()], local.class)}
        {...others}
      >
        {local.children}
      </AccordionPrimitive.Root>
    </AccordionContext.Provider>
  );
}

export type AccordionItemProps<T extends ValidComponent = "div"> =
  AccordionPrimitive.AccordionItemProps<T> & {
    class?: string;
  };

export function AccordionItem<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, AccordionItemProps<T>>,
) {
  const variant = useContext(AccordionContext);
  const [local, others] = splitProps(props as AccordionItemProps, ["class"]);

  return (
    <AccordionPrimitive.Item
      class={cn(
        "w-full",
        variant() === "splitted" &&
          "rounded-lg border border-border/90 bg-card px-4 shadow-xs",
        local.class,
      )}
      {...others}
    />
  );
}

export type AccordionTriggerProps<T extends ValidComponent = "button"> =
  AccordionPrimitive.AccordionTriggerProps<T> & {
    class?: string;
    subtitle?: JSX.Element;
    startContent?: JSX.Element;
    children?: JSX.Element;
  };

export function AccordionTrigger<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, AccordionTriggerProps<T>>,
) {
  const [local, others] = splitProps(props as AccordionTriggerProps, [
    "class",
    "subtitle",
    "startContent",
    "children",
  ]);

  return (
    <AccordionPrimitive.Header class="flex w-full">
      <AccordionPrimitive.Trigger
        class={cn(
          "group flex w-full flex-1 items-center justify-between gap-3 py-3.5 text-left text-sm font-medium text-foreground transition-colors hover:text-foreground/85 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          local.class,
        )}
        {...others}
      >
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <Show when={local.startContent !== undefined}>
            <span class="flex shrink-0 items-center text-muted-foreground [&_svg]:size-4">
              {local.startContent}
            </span>
          </Show>
          <div class="flex min-w-0 flex-1 flex-col gap-0.5">
            <span class="truncate font-medium">{local.children}</span>
            <Show when={local.subtitle !== undefined}>
              <span class="truncate text-xs font-normal text-muted-foreground">
                {local.subtitle}
              </span>
            </Show>
          </div>
        </div>

        <ChevronDown class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-data-[expanded]:rotate-180" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export type AccordionContentProps<T extends ValidComponent = "div"> =
  AccordionPrimitive.AccordionContentProps<T> & {
    class?: string;
    children?: JSX.Element;
  };

export function AccordionContent<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, AccordionContentProps<T>>,
) {
  const [local, others] = splitProps(props as AccordionContentProps, [
    "class",
    "children",
  ]);

  return (
    <AccordionPrimitive.Content
      class={cn(
        "kain-accordion-content text-sm leading-relaxed text-muted-foreground",
        local.class,
      )}
      {...others}
    >
      <div class="pb-4 pt-0.5">{local.children}</div>
    </AccordionPrimitive.Content>
  );
}
