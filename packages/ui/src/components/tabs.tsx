import type { JSX, ValidComponent } from "solid-js";
import { splitProps } from "solid-js";
import * as TabsPrimitive from "@kobalte/core/tabs";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { cn } from "../lib/utils";

export const Tabs = TabsPrimitive.Root;

export type TabsListProps<T extends ValidComponent = "div"> =
  TabsPrimitive.TabsListProps<T> & {
    class?: string;
    children?: JSX.Element;
  };

export function TabsList<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, TabsListProps<T>>,
) {
  const [local, others] = splitProps(props as TabsListProps, [
    "class",
    "children",
  ]);

  return (
    <TabsPrimitive.List
      class={cn(
        "relative inline-flex h-10 items-center justify-center rounded-lg bg-muted/90 p-1 text-muted-foreground",
        local.class,
      )}
      {...others}
    >
      <TabsPrimitive.Indicator class="pointer-events-none absolute top-1 bottom-1 left-0 z-0 rounded-[inherit] bg-card shadow-xs transition-[transform,width,height] duration-200 ease-out" />
      {local.children}
    </TabsPrimitive.List>
  );
}

export type TabsTriggerProps<T extends ValidComponent = "button"> =
  TabsPrimitive.TabsTriggerProps<T> & {
    class?: string;
  };

export function TabsTrigger<T extends ValidComponent = "button">(
  props: PolymorphicProps<T, TabsTriggerProps<T>>,
) {
  const [local, others] = splitProps(props as TabsTriggerProps, ["class"]);

  return (
    <TabsPrimitive.Trigger
      class={cn(
        "relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 data-[selected]:text-foreground",
        local.class,
      )}
      {...others}
    />
  );
}

export type TabsContentProps<T extends ValidComponent = "div"> =
  TabsPrimitive.TabsContentProps<T> & {
    class?: string;
  };

export function TabsContent<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, TabsContentProps<T>>,
) {
  const [local, others] = splitProps(props as TabsContentProps, ["class"]);

  return (
    <TabsPrimitive.Content
      class={cn(
        "kain-tab-content mt-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        local.class,
      )}
      {...others}
    />
  );
}

export type TabsIndicatorProps<T extends ValidComponent = "div"> =
  TabsPrimitive.TabsIndicatorProps<T> & {
    class?: string;
  };

export function TabsIndicator<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, TabsIndicatorProps<T>>,
) {
  const [local, others] = splitProps(props as TabsIndicatorProps, ["class"]);

  return (
    <TabsPrimitive.Indicator
      class={cn(
        "absolute bg-primary transition-all duration-200 data-[orientation=horizontal]:-bottom-px data-[orientation=horizontal]:h-[2px] data-[orientation=vertical]:-right-px data-[orientation=vertical]:w-[2px]",
        local.class,
      )}
      {...others}
    />
  );
}
