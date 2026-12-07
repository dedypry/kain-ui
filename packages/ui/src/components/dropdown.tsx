import type { JSX, ValidComponent } from "solid-js";
import { Show, splitProps } from "solid-js";
import * as DropdownMenuPrimitive from "@kobalte/core/dropdown-menu";
import type { PolymorphicProps } from "@kobalte/core/polymorphic";
import { Check } from "lucide-solid";
import { cn } from "../lib/utils";

export type DropdownProps = DropdownMenuPrimitive.DropdownMenuRootProps;

export function Dropdown(props: DropdownProps) {
  return <DropdownMenuPrimitive.Root gutter={6} {...props} />;
}

export const DropdownTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownGroup = DropdownMenuPrimitive.Group;
export const DropdownPortal = DropdownMenuPrimitive.Portal;

export type DropdownContentProps<T extends ValidComponent = "div"> =
  DropdownMenuPrimitive.DropdownMenuContentProps<T> & {
    class?: string;
    children?: JSX.Element;
  };

export function DropdownContent<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, DropdownContentProps<T>>,
) {
  const [local, others] = splitProps(props as DropdownContentProps, [
    "class",
    "children",
  ]);

  return (
    <DropdownPortal>
      <DropdownMenuPrimitive.Content
        class={cn(
          "kain-popover-content z-50 min-w-[12rem] overflow-hidden rounded-lg border border-border/90 bg-popover p-1 text-popover-foreground shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] focus:outline-none",
          local.class,
        )}
        {...others}
      >
        {local.children}
      </DropdownMenuPrimitive.Content>
    </DropdownPortal>
  );
}

export type DropdownItemColor =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "info"
  | "danger";

const ITEM_COLOR_CLASSES: Record<DropdownItemColor, string> = {
  default:
    "text-popover-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
  primary:
    "text-[hsl(var(--primary))] data-[highlighted]:bg-[hsl(var(--primary)/0.12)]",
  success:
    "text-[hsl(var(--success))] data-[highlighted]:bg-[hsl(var(--success)/0.12)]",
  warning:
    "text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))] data-[highlighted]:bg-[hsl(var(--warning)/0.16)]",
  info: "text-[hsl(var(--info))] data-[highlighted]:bg-[hsl(var(--info)/0.12)]",
  danger:
    "text-[hsl(var(--danger))] data-[highlighted]:bg-[hsl(var(--danger)/0.12)]",
};

export type DropdownItemProps<T extends ValidComponent = "div"> =
  DropdownMenuPrimitive.DropdownMenuItemProps<T> & {
    class?: string;
    color?: DropdownItemColor;
    startContent?: JSX.Element;
    endContent?: JSX.Element;
    description?: JSX.Element;
    shortcut?: string;
    children?: JSX.Element;
  };

export function DropdownItem<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, DropdownItemProps<T>>,
) {
  const [local, others] = splitProps(props as DropdownItemProps, [
    "class",
    "color",
    "startContent",
    "endContent",
    "description",
    "shortcut",
    "children",
  ]);

  const color = () => local.color ?? "default";

  return (
    <DropdownMenuPrimitive.Item
      class={cn(
        "relative flex cursor-pointer select-none items-center gap-2.5 rounded-md px-2.5 py-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-45",
        ITEM_COLOR_CLASSES[color()],
        local.class,
      )}
      {...others}
    >
      <Show when={local.startContent !== undefined}>
        <span class="flex shrink-0 items-center opacity-80 [&_svg]:size-4">
          {local.startContent}
        </span>
      </Show>

      <div class="flex min-w-0 flex-1 flex-col">
        <span class="truncate font-medium">{local.children}</span>
        <Show when={local.description !== undefined}>
          <span class="truncate text-xs text-muted-foreground">
            {local.description}
          </span>
        </Show>
      </div>

      <Show when={local.shortcut}>
        <kbd class="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">
          {local.shortcut}
        </kbd>
      </Show>

      <Show when={local.endContent !== undefined}>
        <span class="ml-auto flex shrink-0 items-center opacity-80 [&_svg]:size-4">
          {local.endContent}
        </span>
      </Show>
    </DropdownMenuPrimitive.Item>
  );
}

export type DropdownCheckboxItemProps<T extends ValidComponent = "div"> =
  DropdownMenuPrimitive.DropdownMenuCheckboxItemProps<T> & {
    class?: string;
    children?: JSX.Element;
  };

export function DropdownCheckboxItem<T extends ValidComponent = "div">(
  props: PolymorphicProps<T, DropdownCheckboxItemProps<T>>,
) {
  const [local, others] = splitProps(props as DropdownCheckboxItemProps, [
    "class",
    "children",
  ]);

  return (
    <DropdownMenuPrimitive.CheckboxItem
      class={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-md py-2 pl-8 pr-2.5 text-sm font-medium text-popover-foreground outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        local.class,
      )}
      {...others}
    >
      <span class="absolute left-2.5 flex size-4 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator class="text-[hsl(var(--primary))]">
          <Check class="size-3.5" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {local.children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

export type DropdownLabelProps<T extends ValidComponent = "span"> =
  DropdownMenuPrimitive.DropdownMenuGroupLabelProps<T> & {
    class?: string;
  };

export function DropdownLabel<T extends ValidComponent = "span">(
  props: PolymorphicProps<T, DropdownLabelProps<T>>,
) {
  const [local, others] = splitProps(props as DropdownLabelProps, ["class"]);

  return (
    <DropdownMenuPrimitive.GroupLabel
      class={cn(
        "block px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
        local.class,
      )}
      {...others}
    />
  );
}

export type DropdownSeparatorProps<T extends ValidComponent = "hr"> =
  DropdownMenuPrimitive.DropdownMenuSeparatorProps<T> & {
    class?: string;
  };

export function DropdownSeparator<T extends ValidComponent = "hr">(
  props: PolymorphicProps<T, DropdownSeparatorProps<T>>,
) {
  const [local, others] = splitProps(props as DropdownSeparatorProps, [
    "class",
  ]);

  return (
    <DropdownMenuPrimitive.Separator
      class={cn("-mx-1 my-1 h-px border-0 bg-border/80", local.class)}
      {...others}
    />
  );
}
