import type { ComponentProps, JSX } from "solid-js";
import { createContext, Show, splitProps, useContext } from "solid-js";
import { Check } from "lucide-solid";
import { cn } from "../lib/utils";

export type ListVariant = "flat" | "bordered" | "shadow";
export type ListSelectionMode = "none" | "single" | "multiple";
export type ListItemColor =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "info"
  | "danger";

export interface ListClassNames {
  base?: string;
  list?: string;
}

export interface ListItemClassNames {
  base?: string;
  startContent?: string;
  content?: string;
  title?: string;
  description?: string;
  endContent?: string;
}

interface ListContextValue {
  selectionMode: () => ListSelectionMode;
  selectedKeys: () => string[];
  toggleKey: (key: string) => void;
  divided: () => boolean;
}

const ListContext = createContext<ListContextValue>();

const LIST_VARIANT_CLASSES: Record<ListVariant, string> = {
  flat: "rounded-lg bg-muted/45 p-1.5",
  bordered: "rounded-lg border border-border/90 bg-card p-1.5",
  shadow:
    "rounded-lg border border-border/70 bg-card p-1.5 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.12)]",
};

export type ListProps = ComponentProps<"div"> & {
  variant?: ListVariant;
  divided?: boolean;
  selectionMode?: ListSelectionMode;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  classNames?: ListClassNames;
};

export function List(props: ListProps) {
  const [local, others] = splitProps(props, [
    "variant",
    "divided",
    "selectionMode",
    "selectedKeys",
    "onSelectionChange",
    "class",
    "classNames",
    "children",
  ]);

  const variant = () => local.variant ?? "bordered";
  const selectionMode = () => local.selectionMode ?? "none";
  const selectedKeys = () => local.selectedKeys ?? [];
  const divided = () => Boolean(local.divided);

  function toggleKey(key: string) {
    const mode = selectionMode();
    if (mode === "none") return;

    const current = selectedKeys();
    if (mode === "single") {
      const next = current.includes(key) ? [] : [key];
      local.onSelectionChange?.(next);
      return;
    }

    const next = current.includes(key)
      ? current.filter((k) => k !== key)
      : [...current, key];
    local.onSelectionChange?.(next);
  }

  const contextValue: ListContextValue = {
    selectionMode,
    selectedKeys,
    toggleKey,
    divided,
  };

  return (
    <ListContext.Provider value={contextValue}>
      <div
        class={cn(
          "w-full",
          LIST_VARIANT_CLASSES[variant()],
          divided() && "p-0 overflow-hidden",
          local.classNames?.base,
          local.class,
        )}
        {...others}
      >
        <ul
          role={selectionMode() !== "none" ? "listbox" : "list"}
          aria-multiselectable={selectionMode() === "multiple" ? "true" : undefined}
          class={cn(
            "flex w-full flex-col",
            divided() ? "divide-y divide-border/75" : "gap-0.5",
            local.classNames?.list,
          )}
        >
          {local.children}
        </ul>
      </div>
    </ListContext.Provider>
  );
}

const ITEM_COLOR_CLASSES: Record<ListItemColor, string> = {
  default: "text-foreground hover:bg-accent/80",
  primary:
    "text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.1)]",
  success:
    "text-[hsl(var(--success))] hover:bg-[hsl(var(--success)/0.1)]",
  warning:
    "text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))] hover:bg-[hsl(var(--warning)/0.14)]",
  info: "text-[hsl(var(--info))] hover:bg-[hsl(var(--info)/0.1)]",
  danger: "text-[hsl(var(--danger))] hover:bg-[hsl(var(--danger)/0.1)]",
};

export interface ListItemProps {
  keyValue?: string;
  title?: JSX.Element;
  description?: JSX.Element;
  startContent?: JSX.Element;
  endContent?: JSX.Element;
  shortcut?: string;
  color?: ListItemColor;
  selected?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  class?: string;
  classNames?: ListItemClassNames;
  children?: JSX.Element;
}

export function ListItem(props: ListItemProps) {
  const ctx = useContext(ListContext);
  const color = () => props.color ?? "default";
  const isDivided = () => Boolean(ctx?.divided());
  const isSelectable = () =>
    Boolean(ctx && ctx.selectionMode() !== "none" && props.keyValue !== undefined);
  const isSelected = () => {
    if (props.selected !== undefined) return props.selected;
    if (isSelectable()) {
      return ctx!.selectedKeys().includes(props.keyValue!);
    }
    return false;
  };
  const isInteractive = () =>
    Boolean(!props.disabled && (props.onClick || props.href || isSelectable()));

  function handleClick() {
    if (props.disabled) return;
    if (isSelectable()) {
      ctx!.toggleKey(props.keyValue!);
    }
    props.onClick?.();
  }

  const titleContent = () => props.title ?? props.children;

  const innerContent = (
    <>
      <Show when={props.startContent !== undefined}>
        <span
          class={cn(
            "flex shrink-0 items-center opacity-85 [&_svg]:size-4",
            props.classNames?.startContent,
          )}
        >
          {props.startContent}
        </span>
      </Show>

      <div class={cn("flex min-w-0 flex-1 flex-col", props.classNames?.content)}>
        <Show when={titleContent() !== undefined}>
          <span
            class={cn(
              "truncate text-sm font-medium leading-snug",
              props.classNames?.title,
            )}
          >
            {titleContent()}
          </span>
        </Show>
        <Show when={props.description !== undefined}>
          <span
            class={cn(
              "truncate text-xs leading-relaxed text-muted-foreground",
              props.classNames?.description,
            )}
          >
            {props.description}
          </span>
        </Show>
      </div>

      <Show when={props.shortcut}>
        <kbd class="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">
          {props.shortcut}
        </kbd>
      </Show>

      <Show when={props.endContent !== undefined}>
        <span
          class={cn(
            "ml-auto flex shrink-0 items-center gap-1.5 text-muted-foreground [&_svg]:size-4",
            props.classNames?.endContent,
          )}
        >
          {props.endContent}
        </span>
      </Show>

      <Show when={isSelectable() && isSelected()}>
        <span class="ml-1 inline-flex shrink-0 items-center text-[hsl(var(--primary))]">
          <Check class="size-4" />
        </span>
      </Show>
    </>
  );

  const itemClass = () =>
    cn(
      "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none",
      !isDivided() && "rounded-md",
      isInteractive()
        ? cn("cursor-pointer", ITEM_COLOR_CLASSES[color()])
        : "text-foreground",
      isSelected() && "bg-accent/90",
      props.disabled && "pointer-events-none opacity-45",
      props.classNames?.base,
      props.class,
    );

  return (
    <li
      role={isSelectable() ? "option" : "listitem"}
      aria-selected={isSelectable() ? isSelected() : undefined}
      aria-disabled={props.disabled ? "true" : undefined}
    >
      <Show
        when={props.href}
        fallback={
          <Show
            when={isInteractive()}
            fallback={<div class={itemClass()}>{innerContent}</div>}
          >
            <button
              type="button"
              disabled={props.disabled}
              onClick={handleClick}
              class={itemClass()}
            >
              {innerContent}
            </button>
          </Show>
        }
      >
        {(href) => (
          <a href={href()} onClick={handleClick} class={itemClass()}>
            {innerContent}
          </a>
        )}
      </Show>
    </li>
  );
}

export interface ListSectionProps {
  title?: JSX.Element;
  class?: string;
  children?: JSX.Element;
}

export function ListSection(props: ListSectionProps) {
  return (
    <li class={cn("flex flex-col", props.class)}>
      <Show when={props.title !== undefined}>
        <span class="px-3 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {props.title}
        </span>
      </Show>
      <ul class="flex flex-col gap-0.5">{props.children}</ul>
    </li>
  );
}

export type ListSeparatorProps = ComponentProps<"li">;

export function ListSeparator(props: ListSeparatorProps) {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <li
      role="separator"
      class={cn("my-1 h-px w-full bg-border/80", local.class)}
      {...others}
    />
  );
}
