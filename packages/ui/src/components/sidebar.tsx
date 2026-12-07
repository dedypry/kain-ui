import type { ComponentProps, JSX } from "solid-js";
import {
  createContext,
  createSignal,
  For,
  onCleanup,
  Show,
  splitProps,
  useContext,
} from "solid-js";
import { Portal } from "solid-js/web";
import {
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-solid";
import { cn } from "../lib/utils";

export type SidebarVariant = "default" | "floating" | "inset";
export type SidebarItemColor = "default" | "primary" | "danger";

export interface SidebarClassNames {
  base?: string;
}

export interface SidebarItemClassNames {
  base?: string;
  icon?: string;
  label?: string;
  endContent?: string;
}

export interface SidebarMenuItem {
  key: string;
  label: JSX.Element;
  icon?: JSX.Element;
  badge?: JSX.Element;
  endContent?: JSX.Element;
  href?: string;
  color?: SidebarItemColor;
  disabled?: boolean;
  defaultOpen?: boolean;
  onClick?: () => void;
  children?: SidebarMenuItem[];
}

export interface SidebarMenuGroup {
  group: JSX.Element;
  items: SidebarMenuItem[];
}

export interface SidebarMenuSeparator {
  type: "separator";
}

export type SidebarItemConfig =
  | SidebarMenuItem
  | SidebarMenuGroup
  | SidebarMenuSeparator;

export type SidebarSlotRender =
  | JSX.Element
  | ((state: { collapsed: () => boolean; toggle: () => void }) => JSX.Element);

export interface SidebarState {
  collapsed: () => boolean;
  setCollapsed: (next: boolean) => void;
  toggle: () => void;
  toggleCollapsed: () => void;
  expand: () => void;
  collapse: () => void;
  activeKey: () => string | undefined;
  setActiveKey: (key: string) => void;
  selectKey: (key: string) => void;
}

const SidebarContext = createContext<SidebarState>();
const SubmenuDepthContext = createContext<number>(0);

// Global reactive store so useSidebar() works across separate files even without <SidebarProvider>
const [globalCollapsed, setGlobalCollapsedSignal] = createSignal(false);
const [globalActiveKey, setGlobalActiveKeySignal] = createSignal<
  string | undefined
>(undefined);

const globalSidebarState: SidebarState = {
  collapsed: globalCollapsed,
  setCollapsed: (next) => setGlobalCollapsedSignal(next),
  toggle: () => setGlobalCollapsedSignal((prev) => !prev),
  toggleCollapsed: () => setGlobalCollapsedSignal((prev) => !prev),
  expand: () => setGlobalCollapsedSignal(false),
  collapse: () => setGlobalCollapsedSignal(true),
  activeKey: globalActiveKey,
  setActiveKey: (key) => setGlobalActiveKeySignal(key),
  selectKey: (key) => setGlobalActiveKeySignal(key),
};

export interface SidebarProviderProps {
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  activeKey?: string;
  defaultActiveKey?: string;
  onSelect?: (key: string) => void;
  children?: JSX.Element;
}

export function SidebarProvider(props: SidebarProviderProps) {
  const [internalCollapsed, setInternalCollapsed] = createSignal(
    Boolean(props.defaultCollapsed),
  );
  const [internalActiveKey, setInternalActiveKey] = createSignal<
    string | undefined
  >(props.defaultActiveKey);

  const isCollapsed = () =>
    props.collapsed !== undefined ? props.collapsed : internalCollapsed();

  const setCollapsed = (next: boolean) => {
    if (props.collapsed === undefined) {
      setInternalCollapsed(next);
    }
    props.onCollapsedChange?.(next);
  };

  const toggle = () => setCollapsed(!isCollapsed());

  const activeKey = () =>
    props.activeKey !== undefined ? props.activeKey : internalActiveKey();

  const selectKey = (key: string) => {
    if (props.activeKey === undefined) {
      setInternalActiveKey(key);
    }
    props.onSelect?.(key);
  };

  const state: SidebarState = {
    collapsed: isCollapsed,
    setCollapsed,
    toggle,
    toggleCollapsed: toggle,
    expand: () => setCollapsed(false),
    collapse: () => setCollapsed(true),
    activeKey,
    setActiveKey: selectKey,
    selectKey,
  };

  return (
    <SidebarContext.Provider value={state}>
      {props.children}
    </SidebarContext.Provider>
  );
}

/**
 * Access sidebar collapse & activeKey state from any file/component.
 * - Inside `<SidebarProvider>` or `<Sidebar>`: uses that scoped context state.
 * - Outside any provider: uses the shared global reactive sidebar store.
 */
export function useSidebar(): SidebarState {
  return useContext(SidebarContext) ?? globalSidebarState;
}

const SIDEBAR_VARIANT_CLASSES: Record<SidebarVariant, string> = {
  default: "border-r border-border/80 bg-card",
  floating:
    "rounded-lg border border-border/80 bg-card shadow-[0_8px_24px_-10px_rgba(15,23,42,0.12)]",
  inset: "rounded-lg bg-muted/45",
};

export type SidebarProps = ComponentProps<"aside"> & {
  variant?: SidebarVariant;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  activeKey?: string;
  defaultActiveKey?: string;
  onSelect?: (key: string) => void;
  /** Keep state local to this Sidebar instead of syncing with the global useSidebar() store when no SidebarProvider is present. */
  isolated?: boolean;
  header?: SidebarSlotRender;
  items?: SidebarItemConfig[];
  footer?: SidebarSlotRender;
  classNames?: SidebarClassNames;
};

function isMenuSeparator(
  entry: SidebarItemConfig,
): entry is SidebarMenuSeparator {
  return "type" in entry && entry.type === "separator";
}

function isMenuGroup(entry: SidebarItemConfig): entry is SidebarMenuGroup {
  return "group" in entry && "items" in entry;
}

function renderSlot(
  slot: SidebarSlotRender | undefined,
  state: { collapsed: () => boolean; toggle: () => void },
): JSX.Element {
  if (typeof slot === "function") {
    return (
      slot as (s: {
        collapsed: () => boolean;
        toggle: () => void;
      }) => JSX.Element
    )(state);
  }
  return slot;
}

function RenderSidebarMenuItem(props: { item: SidebarMenuItem }) {
  const hasChildren = () =>
    Boolean(props.item.children && props.item.children.length > 0);

  return (
    <Show
      when={hasChildren()}
      fallback={
        <SidebarItem
          itemKey={props.item.key}
          label={props.item.label}
          icon={props.item.icon}
          badge={props.item.badge}
          endContent={props.item.endContent}
          href={props.item.href}
          color={props.item.color}
          disabled={props.item.disabled}
          onClick={props.item.onClick}
        />
      }
    >
      <SidebarSubmenu
        label={props.item.label}
        icon={props.item.icon}
        badge={props.item.badge}
        defaultOpen={props.item.defaultOpen}
      >
        <For each={props.item.children}>
          {(child) => <RenderSidebarMenuItem item={child} />}
        </For>
      </SidebarSubmenu>
    </Show>
  );
}

export function Sidebar(props: SidebarProps) {
  const parentCtx = useContext(SidebarContext);
  const [local, others] = splitProps(props, [
    "variant",
    "collapsed",
    "defaultCollapsed",
    "onCollapsedChange",
    "activeKey",
    "defaultActiveKey",
    "onSelect",
    "isolated",
    "header",
    "items",
    "footer",
    "class",
    "classNames",
    "children",
  ]);

  const [internalCollapsed, setInternalCollapsed] = createSignal(
    Boolean(local.defaultCollapsed),
  );
  const [internalActiveKey, setInternalActiveKey] = createSignal<
    string | undefined
  >(local.defaultActiveKey);

  // Use parent SidebarProvider if present; otherwise sync with global store unless isolated
  const sharedStore = () =>
    parentCtx ?? (local.isolated ? undefined : globalSidebarState);

  if (
    !parentCtx &&
    !local.isolated &&
    local.collapsed === undefined &&
    local.defaultCollapsed !== undefined
  ) {
    globalSidebarState.setCollapsed(local.defaultCollapsed);
  }
  if (
    !parentCtx &&
    !local.isolated &&
    local.activeKey === undefined &&
    local.defaultActiveKey !== undefined
  ) {
    globalSidebarState.selectKey(local.defaultActiveKey);
  }

  const isCollapsed = () => {
    if (local.collapsed !== undefined) return local.collapsed;
    const store = sharedStore();
    return store ? store.collapsed() : internalCollapsed();
  };

  const setCollapsed = (next: boolean) => {
    if (local.collapsed === undefined) {
      const store = sharedStore();
      if (store) {
        store.setCollapsed(next);
      } else {
        setInternalCollapsed(next);
      }
    }
    local.onCollapsedChange?.(next);
  };

  const toggleCollapsed = () => setCollapsed(!isCollapsed());

  const activeKey = () => {
    if (local.activeKey !== undefined) return local.activeKey;
    const store = sharedStore();
    return store ? store.activeKey() : internalActiveKey();
  };

  const selectKey = (key: string) => {
    if (local.activeKey === undefined) {
      const store = sharedStore();
      if (store) {
        store.selectKey(key);
      } else {
        setInternalActiveKey(key);
      }
    }
    local.onSelect?.(key);
  };

  const variant = () => local.variant ?? "default";

  const contextValue: SidebarState = {
    collapsed: isCollapsed,
    setCollapsed,
    toggle: toggleCollapsed,
    toggleCollapsed,
    expand: () => setCollapsed(false),
    collapse: () => setCollapsed(true),
    activeKey,
    setActiveKey: selectKey,
    selectKey,
  };

  const slotState = {
    collapsed: isCollapsed,
    toggle: toggleCollapsed,
  };

  return (
    <SidebarContext.Provider value={contextValue}>
      <aside
        data-collapsed={isCollapsed() ? "true" : "false"}
        class={cn(
          "flex h-full shrink-0 flex-col overflow-hidden text-foreground transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[width]",
          isCollapsed() ? "w-16" : "w-64",
          SIDEBAR_VARIANT_CLASSES[variant()],
          local.classNames?.base,
          local.class,
        )}
        {...others}
      >
        <Show when={local.header !== undefined}>
          <SidebarHeader>{renderSlot(local.header, slotState)}</SidebarHeader>
        </Show>

        <Show when={local.items !== undefined}>
          <SidebarContent>
            <For each={local.items}>
              {(entry) => (
                <Show
                  when={!isMenuSeparator(entry)}
                  fallback={<SidebarSeparator />}
                >
                  <Show
                    when={isMenuGroup(entry)}
                    fallback={
                      <RenderSidebarMenuItem
                        item={entry as SidebarMenuItem}
                      />
                    }
                  >
                    <SidebarGroup title={(entry as SidebarMenuGroup).group}>
                      <For each={(entry as SidebarMenuGroup).items}>
                        {(item) => <RenderSidebarMenuItem item={item} />}
                      </For>
                    </SidebarGroup>
                  </Show>
                </Show>
              )}
            </For>
          </SidebarContent>
        </Show>

        {local.children}

        <Show when={local.footer !== undefined}>
          <SidebarFooter>{renderSlot(local.footer, slotState)}</SidebarFooter>
        </Show>
      </aside>
    </SidebarContext.Provider>
  );
}

export type SidebarHeaderProps = ComponentProps<"div">;

export function SidebarHeader(props: SidebarHeaderProps) {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <div
      class={cn(
        "flex shrink-0 items-center justify-between gap-2 overflow-hidden border-b border-border/70 px-3 py-3",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </div>
  );
}

export type SidebarContentProps = ComponentProps<"div">;

export function SidebarContent(props: SidebarContentProps) {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <div
      class={cn(
        "flex-1 space-y-3 overflow-x-hidden overflow-y-auto px-2 py-3",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </div>
  );
}

export type SidebarFooterProps = ComponentProps<"div">;

export function SidebarFooter(props: SidebarFooterProps) {
  const [local, others] = splitProps(props, ["class", "children"]);

  return (
    <div
      class={cn(
        "shrink-0 overflow-hidden border-t border-border/70 px-3 py-2.5",
        local.class,
      )}
      {...others}
    >
      {local.children}
    </div>
  );
}

export interface SidebarGroupProps {
  title?: JSX.Element;
  class?: string;
  children?: JSX.Element;
}

export function SidebarGroup(props: SidebarGroupProps) {
  const ctx = useContext(SidebarContext);
  const collapsed = () => Boolean(ctx?.collapsed());

  return (
    <div class={cn("space-y-1", props.class)}>
      <Show when={props.title !== undefined}>
        <div
          class={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            collapsed()
              ? "pointer-events-none grid-rows-[0fr] opacity-0"
              : "grid-rows-[1fr] opacity-100",
          )}
        >
          <div class="overflow-hidden">
            <div class="whitespace-nowrap px-3.5 pt-1 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {props.title}
            </div>
          </div>
        </div>
      </Show>
      <nav class="flex flex-col gap-0.5">{props.children}</nav>
    </div>
  );
}

export interface SidebarItemProps {
  itemKey?: string;
  label?: JSX.Element;
  icon?: JSX.Element;
  badge?: JSX.Element;
  endContent?: JSX.Element;
  href?: string;
  isActive?: boolean;
  disabled?: boolean;
  color?: SidebarItemColor;
  onClick?: () => void;
  class?: string;
  classNames?: SidebarItemClassNames;
  children?: JSX.Element;
}

const ITEM_COLOR_CLASSES: Record<
  SidebarItemColor,
  { idle: string; active: string }
> = {
  default: {
    idle: "text-muted-foreground hover:bg-accent/80 hover:text-foreground",
    active:
      "bg-[hsl(var(--primary)/0.12)] font-medium text-[hsl(var(--primary))]",
  },
  primary: {
    idle: "text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.1)]",
    active:
      "bg-[hsl(var(--primary))] font-medium text-[hsl(var(--primary-foreground))]",
  },
  danger: {
    idle: "text-[hsl(var(--danger))] hover:bg-[hsl(var(--danger)/0.1)]",
    active:
      "bg-[hsl(var(--danger)/0.14)] font-medium text-[hsl(var(--danger))]",
  },
};

function createHoverPopover() {
  const [open, setOpen] = createSignal(false);
  const [pos, setPos] = createSignal({ top: 0, left: 0 });
  let closeTimer: ReturnType<typeof setTimeout> | undefined;

  const cancelClose = () => {
    if (closeTimer !== undefined) {
      clearTimeout(closeTimer);
      closeTimer = undefined;
    }
  };

  const openFromElement = (el: HTMLElement) => {
    cancelClose();
    const rect = el.getBoundingClientRect();
    const clampedTop = Math.max(
      8,
      Math.min(rect.top, window.innerHeight - 64),
    );
    setPos({ top: clampedTop, left: rect.right + 10 });
    setOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer = setTimeout(() => {
      setOpen(false);
      closeTimer = undefined;
    }, 140);
  };

  const closeNow = () => {
    cancelClose();
    setOpen(false);
  };

  onCleanup(cancelClose);

  return { open, pos, openFromElement, scheduleClose, cancelClose, closeNow };
}

export function SidebarItem(props: SidebarItemProps) {
  const ctx = useContext(SidebarContext);
  const depth = useContext(SubmenuDepthContext);
  const collapsed = () => Boolean(ctx?.collapsed());
  const color = () => props.color ?? "default";
  const hoverPopover = createHoverPopover();

  const isActive = () => {
    if (props.isActive !== undefined) return props.isActive;
    if (props.itemKey !== undefined && ctx) {
      return ctx.activeKey() === props.itemKey;
    }
    return false;
  };

  const labelContent = () => props.label ?? props.children;
  const trailingContent = () => props.endContent ?? props.badge;

  function handleClick() {
    if (props.disabled) return;
    hoverPopover.closeNow();
    if (props.itemKey !== undefined) {
      ctx?.selectKey(props.itemKey);
    }
    props.onClick?.();
  }

  function handleMouseEnter(e: MouseEvent & { currentTarget: HTMLElement }) {
    if (!collapsed() || props.disabled) return;
    hoverPopover.openFromElement(e.currentTarget);
  }

  function handleMouseLeave() {
    if (!collapsed()) return;
    hoverPopover.scheduleClose();
  }

  const itemClass = () => {
    const scheme = ITEM_COLOR_CLASSES[color()];
    return cn(
      "group flex w-full cursor-pointer items-center overflow-hidden rounded-md transition-colors duration-150 focus-visible:outline-none",
      depth > 0 ? "px-2.5 py-1.5 text-[13px]" : "px-4 py-2 text-sm",
      isActive() ? scheme.active : scheme.idle,
      props.disabled && "pointer-events-none opacity-45",
      props.classNames?.base,
      props.class,
    );
  };

  const innerContent = (
    <>
      <Show when={props.icon !== undefined}>
        <span
          class={cn(
            "flex shrink-0 items-center justify-center [&_svg]:size-4",
            props.classNames?.icon,
          )}
        >
          {props.icon}
        </span>
      </Show>

      <span
        class={cn(
          "min-w-0 truncate whitespace-nowrap text-left transition-[opacity,max-width,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          collapsed()
            ? "pointer-events-none ml-0 max-w-0 flex-none opacity-0"
            : cn(
                props.icon !== undefined ? "ml-2.5" : "ml-0",
                "max-w-[180px] flex-1 opacity-100",
              ),
          props.classNames?.label,
        )}
      >
        {labelContent()}
      </span>

      <Show when={trailingContent() !== undefined}>
        <span
          class={cn(
            "flex shrink-0 items-center overflow-hidden transition-[opacity,max-width,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            collapsed()
              ? "pointer-events-none ml-0 max-w-0 opacity-0"
              : "ml-2 max-w-[80px] opacity-100",
            props.classNames?.endContent,
          )}
        >
          {trailingContent()}
        </span>
      </Show>
    </>
  );

  return (
    <>
      <Show
        when={props.href}
        fallback={
          <button
            type="button"
            disabled={props.disabled}
            aria-current={isActive() ? "page" : undefined}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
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
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            class={itemClass()}
          >
            {innerContent}
          </a>
        )}
      </Show>

      <Show when={hoverPopover.open() && collapsed()}>
        <Portal>
          <div
            onMouseEnter={hoverPopover.cancelClose}
            onMouseLeave={hoverPopover.scheduleClose}
            style={{
              top: `${hoverPopover.pos().top}px`,
              left: `${hoverPopover.pos().left}px`,
            }}
            class="fixed z-50 flex items-center gap-2 rounded-md border border-border/80 bg-popover px-3 py-1.5 text-xs font-medium text-popover-foreground shadow-[0_10px_28px_-8px_rgba(15,23,42,0.22)] animate-in fade-in-0 zoom-in-95 duration-150"
          >
            {/* Invisible hover bridge so moving pointer from icon to popover stays open */}
            <span class="absolute inset-y-0 -left-3 w-3" aria-hidden="true" />
            <span class="whitespace-nowrap">{labelContent()}</span>
            <Show when={trailingContent() !== undefined}>
              <span class="flex shrink-0 items-center">{trailingContent()}</span>
            </Show>
          </div>
        </Portal>
      </Show>
    </>
  );
}

export interface SidebarSubmenuProps {
  label: JSX.Element;
  icon?: JSX.Element;
  badge?: JSX.Element;
  defaultOpen?: boolean;
  class?: string;
  children?: JSX.Element;
}

export function SidebarSubmenu(props: SidebarSubmenuProps) {
  const ctx = useContext(SidebarContext);
  const depth = useContext(SubmenuDepthContext);
  const [open, setOpen] = createSignal(Boolean(props.defaultOpen));
  const collapsed = () => Boolean(ctx?.collapsed());
  const isExpanded = () => open() && !collapsed();
  const hoverPopover = createHoverPopover();

  const popoverContextValue: SidebarState = {
    collapsed: () => false,
    setCollapsed: (next) => ctx?.setCollapsed(next),
    toggle: () => ctx?.toggle(),
    toggleCollapsed: () => ctx?.toggleCollapsed(),
    expand: () => ctx?.expand(),
    collapse: () => ctx?.collapse(),
    activeKey: () => ctx?.activeKey(),
    setActiveKey: (key) => {
      ctx?.setActiveKey(key);
      hoverPopover.closeNow();
    },
    selectKey: (key) => {
      ctx?.selectKey(key);
      hoverPopover.closeNow();
    },
  };

  return (
    <div class={cn("space-y-0.5", props.class)}>
      <button
        type="button"
        aria-expanded={isExpanded()}
        onMouseEnter={(e) => {
          if (collapsed()) {
            hoverPopover.openFromElement(e.currentTarget);
          }
        }}
        onMouseLeave={() => {
          if (collapsed()) {
            hoverPopover.scheduleClose();
          }
        }}
        onClick={() => {
          if (collapsed()) {
            hoverPopover.closeNow();
            ctx?.setCollapsed(false);
            setOpen(true);
            return;
          }
          setOpen((prev) => !prev);
        }}
        class={cn(
          "flex w-full cursor-pointer items-center overflow-hidden rounded-md text-muted-foreground transition-colors duration-150 hover:bg-accent/80 hover:text-foreground focus-visible:outline-none",
          depth > 0 ? "px-2.5 py-1.5 text-[13px]" : "px-4 py-2 text-sm",
        )}
      >
        <Show when={props.icon !== undefined}>
          <span class="flex shrink-0 items-center justify-center [&_svg]:size-4">
            {props.icon}
          </span>
        </Show>

        <span
          class={cn(
            "min-w-0 truncate whitespace-nowrap text-left transition-[opacity,max-width,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            collapsed()
              ? "pointer-events-none ml-0 max-w-0 flex-none opacity-0"
              : cn(
                  props.icon !== undefined ? "ml-2.5" : "ml-0",
                  "max-w-[160px] flex-1 opacity-100",
                ),
          )}
        >
          {props.label}
        </span>

        <Show when={props.badge !== undefined}>
          <span
            class={cn(
              "flex shrink-0 items-center overflow-hidden transition-[opacity,max-width,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              collapsed()
                ? "pointer-events-none ml-0 max-w-0 opacity-0"
                : "ml-2 max-w-[80px] opacity-100",
            )}
          >
            {props.badge}
          </span>
        </Show>

        <ChevronDown
          class={cn(
            "shrink-0 text-muted-foreground transition-[transform,opacity,max-width,margin] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
            collapsed()
              ? "pointer-events-none ml-0 size-0 opacity-0"
              : "ml-2 size-4 opacity-100",
            isExpanded() && "rotate-180",
          )}
        />
      </button>

      <div
        class={cn(
          "grid transition-[grid-template-rows,opacity] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
          isExpanded()
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
      >
        <div class="overflow-hidden">
          <div
            class={cn(
              "flex flex-col gap-0.5 border-l border-border/70 py-0.5 pl-2",
              depth > 0 ? "ml-3" : "ml-6",
            )}
          >
            <SubmenuDepthContext.Provider value={depth + 1}>
              {props.children}
            </SubmenuDepthContext.Provider>
          </div>
        </div>
      </div>

      {/* Hover Popover showing nested children menu when sidebar is collapsed */}
      <Show when={hoverPopover.open() && collapsed()}>
        <Portal>
          <div
            onMouseEnter={hoverPopover.cancelClose}
            onMouseLeave={hoverPopover.scheduleClose}
            style={{
              top: `${hoverPopover.pos().top}px`,
              left: `${hoverPopover.pos().left}px`,
            }}
            class="fixed z-50 min-w-[210px] max-w-[260px] rounded-lg border border-border/80 bg-popover p-1.5 text-popover-foreground shadow-[0_14px_36px_-10px_rgba(15,23,42,0.24)] animate-in fade-in-0 zoom-in-95 duration-150"
          >
            {/* Invisible hover bridge so pointer smoothly enters popover */}
            <span class="absolute inset-y-0 -left-3 w-3" aria-hidden="true" />
            <div class="flex items-center justify-between gap-2 border-b border-border/70 px-2.5 py-1.5 mb-1">
              <span class="text-xs font-semibold text-foreground">
                {props.label}
              </span>
              <Show when={props.badge !== undefined}>
                <span class="flex shrink-0 items-center">{props.badge}</span>
              </Show>
            </div>
            <SidebarContext.Provider value={popoverContextValue}>
              <SubmenuDepthContext.Provider value={1}>
                <div class="flex max-h-[60vh] flex-col gap-0.5 overflow-y-auto">
                  {props.children}
                </div>
              </SubmenuDepthContext.Provider>
            </SidebarContext.Provider>
          </div>
        </Portal>
      </Show>
    </div>
  );
}

export type SidebarSeparatorProps = ComponentProps<"hr">;

export function SidebarSeparator(props: SidebarSeparatorProps) {
  const [local, others] = splitProps(props, ["class"]);
  return (
    <hr
      class={cn("my-2 border-0 border-t border-border/70", local.class)}
      {...others}
    />
  );
}

export type SidebarTriggerProps = Omit<ComponentProps<"button">, "children"> & {
  children?: JSX.Element;
};

export function SidebarTrigger(props: SidebarTriggerProps) {
  const sidebar = useSidebar();
  const [local, others] = splitProps(props, ["class", "children", "onClick"]);
  const collapsed = () => sidebar.collapsed();

  return (
    <button
      type="button"
      aria-label={collapsed() ? "Expand sidebar" : "Collapse sidebar"}
      onClick={(e) => {
        sidebar.toggle();
        if (typeof local.onClick === "function") {
          local.onClick(e);
        }
      }}
      class={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none [&_svg]:size-4",
        local.class,
      )}
      {...others}
    >
      <Show
        when={local.children !== undefined}
        fallback={
          collapsed() ? <PanelLeftOpen /> : <PanelLeftClose />
        }
      >
        {local.children}
      </Show>
    </button>
  );
}
