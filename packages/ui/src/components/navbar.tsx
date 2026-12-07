import type { ComponentProps, JSX } from "solid-js";
import {
  createContext,
  createSignal,
  For,
  Show,
  splitProps,
  useContext,
} from "solid-js";
import { Menu, X } from "lucide-solid";
import { cn } from "../lib/utils";

export type NavbarVariant = "default" | "floating" | "transparent";
export type NavbarPosition = "static" | "sticky" | "fixed";
export type NavbarMaxWidth = "sm" | "md" | "lg" | "xl" | "2xl" | "full";
export type NavbarJustify = "start" | "center" | "end";

export interface NavbarClassNames {
  base?: string;
  wrapper?: string;
  brand?: string;
  content?: string;
  menu?: string;
}

export interface NavbarItemConfig {
  key: string;
  label: JSX.Element;
  icon?: JSX.Element;
  badge?: JSX.Element;
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
}

interface NavbarContextValue {
  menuOpen: () => boolean;
  setMenuOpen: (next: boolean) => void;
  toggleMenu: () => void;
  activeKey: () => string | undefined;
  selectKey: (key: string) => void;
}

const NavbarContext = createContext<NavbarContextValue>();

export function useNavbar() {
  const ctx = useContext(NavbarContext);
  if (!ctx) {
    throw new Error("useNavbar must be used within a <Navbar> component.");
  }
  return ctx;
}

const MAX_WIDTH_CLASSES: Record<NavbarMaxWidth, string> = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  full: "max-w-full",
};

const POSITION_CLASSES: Record<NavbarPosition, string> = {
  static: "static",
  sticky: "sticky top-0",
  fixed: "fixed inset-x-0 top-0",
};

export type NavbarProps = ComponentProps<"header"> & {
  variant?: NavbarVariant;
  position?: NavbarPosition;
  maxWidth?: NavbarMaxWidth;
  isBordered?: boolean;
  isBlurred?: boolean;
  isMenuOpen?: boolean;
  defaultMenuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
  activeKey?: string;
  defaultActiveKey?: string;
  onSelect?: (key: string) => void;
  /** Optional data-driven brand slot */
  brand?: JSX.Element;
  /** Optional data-driven navigation items (auto-renders desktop links & mobile menu) */
  items?: NavbarItemConfig[];
  /** Optional data-driven right-side actions slot */
  endContent?: JSX.Element;
  classNames?: NavbarClassNames;
};

export function Navbar(props: NavbarProps) {
  const [local, others] = splitProps(props, [
    "variant",
    "position",
    "maxWidth",
    "isBordered",
    "isBlurred",
    "isMenuOpen",
    "defaultMenuOpen",
    "onMenuOpenChange",
    "activeKey",
    "defaultActiveKey",
    "onSelect",
    "brand",
    "items",
    "endContent",
    "class",
    "classNames",
    "children",
  ]);

  const [internalMenuOpen, setInternalMenuOpen] = createSignal(
    Boolean(local.defaultMenuOpen),
  );
  const [internalActiveKey, setInternalActiveKey] = createSignal<
    string | undefined
  >(local.defaultActiveKey);

  const menuOpen = () =>
    local.isMenuOpen !== undefined ? local.isMenuOpen : internalMenuOpen();

  const setMenuOpen = (next: boolean) => {
    if (local.isMenuOpen === undefined) {
      setInternalMenuOpen(next);
    }
    local.onMenuOpenChange?.(next);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen());

  const activeKey = () =>
    local.activeKey !== undefined ? local.activeKey : internalActiveKey();

  const selectKey = (key: string) => {
    if (local.activeKey === undefined) {
      setInternalActiveKey(key);
    }
    local.onSelect?.(key);
  };

  const variant = () => local.variant ?? "default";
  const position = () => local.position ?? "sticky";
  const maxWidth = () => local.maxWidth ?? "xl";
  const isBordered = () => local.isBordered ?? true;
  const isBlurred = () => local.isBlurred ?? true;

  const hasDataDriven = () =>
    local.brand !== undefined ||
    local.items !== undefined ||
    local.endContent !== undefined;

  const contextValue: NavbarContextValue = {
    menuOpen,
    setMenuOpen,
    toggleMenu,
    activeKey,
    selectKey,
  };

  return (
    <NavbarContext.Provider value={contextValue}>
      <header
        data-menu-open={menuOpen() ? "true" : "false"}
        class={cn(
          "z-40 w-full text-foreground transition-colors duration-200",
          POSITION_CLASSES[position()],
          variant() === "default" &&
            cn(
              isBlurred() ? "bg-card/85 backdrop-blur-md" : "bg-card",
              isBordered() && "border-b border-border/80",
            ),
          variant() === "floating" &&
            cn(
              "rounded-lg shadow-[0_8px_24px_-10px_rgba(15,23,42,0.12)]",
              isBlurred() ? "bg-card/85 backdrop-blur-md" : "bg-card",
              isBordered() && "border border-border/80",
            ),
          variant() === "transparent" &&
            cn(
              "bg-transparent",
              isBordered() && "border-b border-border/60",
            ),
          local.classNames?.base,
          local.class,
        )}
        {...others}
      >
        <nav
          class={cn(
            "mx-auto flex h-14 w-full items-center justify-between gap-4 px-4",
            MAX_WIDTH_CLASSES[maxWidth()],
            local.classNames?.wrapper,
          )}
        >
          <Show when={hasDataDriven()}>
            <Show when={local.brand !== undefined || (local.items && local.items.length > 0)}>
              <NavbarBrand class={local.classNames?.brand}>
                <Show when={local.items && local.items.length > 0}>
                  <NavbarMenuToggle class="md:hidden" />
                </Show>
                {local.brand}
              </NavbarBrand>
            </Show>

            <Show when={local.items && local.items.length > 0}>
              <NavbarContent
                justify="center"
                class={cn("hidden md:flex", local.classNames?.content)}
              >
                <For each={local.items}>
                  {(item) => (
                    <NavbarItem
                      itemKey={item.key}
                      label={item.label}
                      icon={item.icon}
                      badge={item.badge}
                      href={item.href}
                      disabled={item.disabled}
                      onClick={item.onClick}
                    />
                  )}
                </For>
              </NavbarContent>
            </Show>

            <Show when={local.endContent !== undefined}>
              <NavbarContent justify="end">{local.endContent}</NavbarContent>
            </Show>
          </Show>

          {local.children}
        </nav>

        <Show when={local.items && local.items.length > 0}>
          <NavbarMenu class={local.classNames?.menu}>
            <For each={local.items}>
              {(item) => (
                <NavbarMenuItem
                  itemKey={item.key}
                  label={item.label}
                  icon={item.icon}
                  badge={item.badge}
                  href={item.href}
                  disabled={item.disabled}
                  onClick={item.onClick}
                />
              )}
            </For>
          </NavbarMenu>
        </Show>
      </header>
    </NavbarContext.Provider>
  );
}

export type NavbarBrandProps = ComponentProps<"div">;

export function NavbarBrand(props: NavbarBrandProps) {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (
    <div
      class={cn("flex shrink-0 items-center gap-2.5", local.class)}
      {...others}
    >
      {local.children}
    </div>
  );
}

const JUSTIFY_CLASSES: Record<NavbarJustify, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

export type NavbarContentProps = ComponentProps<"div"> & {
  justify?: NavbarJustify;
};

export function NavbarContent(props: NavbarContentProps) {
  const [local, others] = splitProps(props, ["justify", "class", "children"]);
  const justify = () => local.justify ?? "start";

  return (
    <div
      class={cn(
        "flex items-center gap-1.5",
        JUSTIFY_CLASSES[justify()],
        local.class,
      )}
      {...others}
    >
      {local.children}
    </div>
  );
}

export interface NavbarItemProps {
  itemKey?: string;
  label?: JSX.Element;
  icon?: JSX.Element;
  badge?: JSX.Element;
  href?: string;
  isActive?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  class?: string;
  children?: JSX.Element;
}

export function NavbarItem(props: NavbarItemProps) {
  const ctx = useContext(NavbarContext);

  const isActive = () => {
    if (props.isActive !== undefined) return props.isActive;
    if (props.itemKey !== undefined && ctx) {
      return ctx.activeKey() === props.itemKey;
    }
    return false;
  };

  const labelContent = () => props.label ?? props.children;

  function handleClick() {
    if (props.disabled) return;
    if (props.itemKey !== undefined) {
      ctx?.selectKey(props.itemKey);
    }
    props.onClick?.();
  }

  const itemClass = () =>
    cn(
      "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors duration-150 focus-visible:outline-none",
      isActive()
        ? "bg-[hsl(var(--primary)/0.12)] font-medium text-[hsl(var(--primary))]"
        : "text-muted-foreground hover:bg-accent/80 hover:text-foreground",
      props.disabled && "pointer-events-none opacity-45",
      props.class,
    );

  const innerContent = (
    <>
      <Show when={props.icon !== undefined}>
        <span class="flex shrink-0 items-center [&_svg]:size-4">
          {props.icon}
        </span>
      </Show>
      <span class="whitespace-nowrap">{labelContent()}</span>
      <Show when={props.badge !== undefined}>
        <span class="flex shrink-0 items-center">{props.badge}</span>
      </Show>
    </>
  );

  return (
    <Show
      when={props.href}
      fallback={
        <button
          type="button"
          disabled={props.disabled}
          aria-current={isActive() ? "page" : undefined}
          onClick={handleClick}
          class={itemClass()}
        >
          {innerContent}
        </button>
      }
    >
      {(href) => (
        <a
          href={href()}
          aria-current={isActive() ? "page" : undefined}
          onClick={handleClick}
          class={itemClass()}
        >
          {innerContent}
        </a>
      )}
    </Show>
  );
}

export type NavbarMenuToggleProps = Omit<ComponentProps<"button">, "children"> & {
  icon?: (isOpen: boolean) => JSX.Element;
};

export function NavbarMenuToggle(props: NavbarMenuToggleProps) {
  const ctx = useContext(NavbarContext);
  const [local, others] = splitProps(props, ["icon", "class", "onClick"]);
  const isOpen = () => Boolean(ctx?.menuOpen());

  return (
    <button
      type="button"
      aria-label={isOpen() ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen()}
      onClick={(e) => {
        ctx?.toggleMenu();
        if (typeof local.onClick === "function") {
          local.onClick(e);
        }
      }}
      class={cn(
        "inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none [&_svg]:size-5",
        local.class,
      )}
      {...others}
    >
      <Show
        when={local.icon}
        fallback={isOpen() ? <X /> : <Menu />}
      >
        {(renderIcon) => renderIcon()(isOpen())}
      </Show>
    </button>
  );
}

export type NavbarMenuProps = ComponentProps<"div">;

export function NavbarMenu(props: NavbarMenuProps) {
  const ctx = useContext(NavbarContext);
  const [local, others] = splitProps(props, ["class", "children"]);
  const isOpen = () => Boolean(ctx?.menuOpen());

  return (
    <div
      class={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        isOpen()
          ? "grid-rows-[1fr] opacity-100"
          : "pointer-events-none grid-rows-[0fr] opacity-0",
      )}
    >
      <div class="overflow-hidden">
        <div
          class={cn(
            "flex flex-col gap-1 border-t border-border/70 px-4 py-3",
            local.class,
          )}
          {...others}
        >
          {local.children}
        </div>
      </div>
    </div>
  );
}

export type NavbarMenuItemProps = NavbarItemProps;

export function NavbarMenuItem(props: NavbarMenuItemProps) {
  const ctx = useContext(NavbarContext);

  const isActive = () => {
    if (props.isActive !== undefined) return props.isActive;
    if (props.itemKey !== undefined && ctx) {
      return ctx.activeKey() === props.itemKey;
    }
    return false;
  };

  const labelContent = () => props.label ?? props.children;

  function handleClick() {
    if (props.disabled) return;
    if (props.itemKey !== undefined) {
      ctx?.selectKey(props.itemKey);
    }
    ctx?.setMenuOpen(false);
    props.onClick?.();
  }

  const itemClass = () =>
    cn(
      "flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors duration-150 focus-visible:outline-none",
      isActive()
        ? "bg-[hsl(var(--primary)/0.12)] font-medium text-[hsl(var(--primary))]"
        : "text-muted-foreground hover:bg-accent/80 hover:text-foreground",
      props.disabled && "pointer-events-none opacity-45",
      props.class,
    );

  const innerContent = (
    <>
      <Show when={props.icon !== undefined}>
        <span class="flex shrink-0 items-center [&_svg]:size-4">
          {props.icon}
        </span>
      </Show>
      <span class="flex-1 text-left">{labelContent()}</span>
      <Show when={props.badge !== undefined}>
        <span class="flex shrink-0 items-center">{props.badge}</span>
      </Show>
    </>
  );

  return (
    <Show
      when={props.href}
      fallback={
        <button
          type="button"
          disabled={props.disabled}
          aria-current={isActive() ? "page" : undefined}
          onClick={handleClick}
          class={itemClass()}
        >
          {innerContent}
        </button>
      }
    >
      {(href) => (
        <a
          href={href()}
          aria-current={isActive() ? "page" : undefined}
          onClick={handleClick}
          class={itemClass()}
        >
          {innerContent}
        </a>
      )}
    </Show>
  );
}
