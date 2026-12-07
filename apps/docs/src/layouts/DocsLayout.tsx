import { createSignal, For, type JSX, Show } from "solid-js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  cn,
} from "@kain-ui/ui";
import {
  AlertCircle,
  AlignLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Box,
  CheckSquare,
  ChevronDownSquare,
  ChevronsUpDown,
  CircleDot,
  Columns3,
  CreditCard,
  Hash,
  KeyRound,
  LayoutGrid,
  LayoutPanelTop,
  List as ListIcon,
  ListFilter,
  Lock,
  Menu,
  MessageSquare,
  MessageSquareWarning,
  Moon,
  MousePointerClick,
  PanelLeft,
  PanelTop,
  ScanLine,
  Search,
  SquareMenu,
  Sun,
  Tag,
  Terminal,
  TextCursorInput,
  Timer,
  ToggleLeft,
  Type,
  UploadCloud,
  UserCircle,
  X,
} from "lucide-solid";
import { KainLogo } from "../components/KainLogo";
import { SHOWCASE_ITEMS } from "../data/showcase";
import type { ThemeMode } from "../App";

export interface TocItem {
  id: string;
  label: string;
}

export interface DocsLayoutProps {
  currentRoute: () => string;
  toc: () => readonly TocItem[];
  resolvedTheme: () => "light" | "dark";
  onChangeTheme: (mode: ThemeMode) => void;
  onNavigate: (route: string) => void;
  children: JSX.Element;
}

function getComponentIcon(id: string) {
  switch (id) {
    case "button":
      return MousePointerClick;
    case "input":
      return TextCursorInput;
    case "label":
      return Type;
    case "card":
      return CreditCard;
    case "badge":
      return Tag;
    case "dialog":
      return Box;
    case "tabs":
      return Columns3;
    case "switch":
      return ToggleLeft;
    case "select":
      return ChevronDownSquare;
    case "autocomplete":
      return ListFilter;
    case "confirm-dialog":
      return MessageSquareWarning;
    case "notification":
      return Bell;
    case "alert":
      return AlertCircle;
    case "button-group":
      return LayoutGrid;
    case "input-otp":
      return KeyRound;
    case "input-debounce":
      return Timer;
    case "textarea":
      return AlignLeft;
    case "dropdown":
      return SquareMenu;
    case "popover":
      return PanelTop;
    case "accordion":
      return ChevronsUpDown;
    case "input-number":
      return Hash;
    case "input-password":
      return Lock;
    case "checkbox":
      return CheckSquare;
    case "radio":
      return CircleDot;
    case "input-mask":
      return ScanLine;
    case "file-upload":
      return UploadCloud;
    case "list":
      return ListIcon;
    case "avatar":
      return UserCircle;
    case "sidebar":
      return PanelLeft;
    case "navbar":
      return LayoutPanelTop;
    case "tooltip":
      return MessageSquare;
    default:
      return CheckSquare;
  }
}

export function DocsLayout(props: DocsLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = createSignal(false);
  const [searchOpen, setSearchOpen] = createSignal(false);
  const [searchQuery, setSearchQuery] = createSignal("");
  const [sidebarMode, setSidebarMode] = createSignal<"solid" | "cli">("solid");

  const filteredResults = () => {
    const q = searchQuery().trim().toLowerCase();
    const pages = [
      {
        title: "Quick Start",
        subtitle: "Install Kain UI and configure your SolidJS project",
        route: "/docs/quick-start",
      },
      ...SHOWCASE_ITEMS.map((item) => ({
        title: item.name,
        subtitle: item.description,
        route: `/docs/components/${item.id}`,
      })),
    ];
    if (!q) return pages;
    return pages.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q),
    );
  };

  function navigateAndClose(route: string) {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    props.onNavigate(route);
  }

  return (
    <div class="min-h-screen bg-background text-foreground transition-colors duration-200">
      {/* Borderless Floating Top Utility Row (HeroUI v3 Docs style) */}
      <header class="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
        <div class="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div class="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              class="kain-surface inline-flex size-9 items-center justify-center rounded-full text-foreground lg:hidden"
            >
              {mobileMenuOpen() ? (
                <X class="size-4" />
              ) : (
                <Menu class="size-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => props.onNavigate("/")}
              class="focus:outline-none"
            >
              <KainLogo />
            </button>

            <span class="kain-surface hidden rounded-full px-2.5 py-0.5 text-xs font-medium text-muted-foreground sm:inline-flex">
              v0.1.0
            </span>
          </div>

          {/* Right Soft Gray Utility Pills */}
          <div class="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search documentation"
              class="kain-surface inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Search class="size-3.5" />
              <span class="hidden sm:inline">Search docs...</span>
            </button>

            <button
              type="button"
              onClick={() => props.onNavigate("/docs/quick-start")}
              class="kain-surface hidden h-9 items-center gap-1.5 rounded-full px-3 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
            >
              <Terminal class="size-3.5 text-[#0485F7]" />
              <span>kain-ui</span>
            </button>

            <button
              type="button"
              onClick={() =>
                props.onChangeTheme(
                  props.resolvedTheme() === "dark" ? "light" : "dark",
                )
              }
              aria-label="Toggle theme"
              class="kain-surface inline-flex h-9 items-center gap-2 rounded-full px-3 text-foreground transition-colors hover:bg-black/[0.08] dark:hover:bg-white/[0.1]"
            >
              {props.resolvedTheme() === "dark" ? (
                <Sun class="size-3.5" />
              ) : (
                <Moon class="size-3.5" />
              )}
              <span class="size-2.5 rounded-full bg-[#0485F7]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      <Show when={mobileMenuOpen()}>
        <div class="fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto bg-background px-4 py-6 lg:hidden">
          <div class="space-y-6">
            <div>
              <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
                Getting Started
              </p>
              <button
                type="button"
                onClick={() => navigateAndClose("/docs/quick-start")}
                class={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium",
                  props.currentRoute() === "/docs/quick-start"
                    ? "bg-black/[0.06] text-foreground dark:bg-white/[0.08]"
                    : "text-muted-foreground",
                )}
              >
                <BookOpen class="size-4" />
                Quick Start
              </button>
            </div>
            <div>
              <p class="mb-2 px-3 text-xs font-medium text-muted-foreground">
                Components
              </p>
              <div class="space-y-0.5">
                <For each={SHOWCASE_ITEMS}>
                  {(comp) => {
                    const Icon = getComponentIcon(comp.id);
                    const route = `/docs/components/${comp.id}`;
                    return (
                      <button
                        type="button"
                        onClick={() => navigateAndClose(route)}
                        class={cn(
                          "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium",
                          props.currentRoute() === route
                            ? "bg-black/[0.06] text-foreground dark:bg-white/[0.08]"
                            : "text-muted-foreground",
                        )}
                      >
                        <Icon class="size-4" />
                        {comp.name}
                      </button>
                    );
                  }}
                </For>
              </div>
            </div>
          </div>
        </div>
      </Show>

      {/* 3-Column Borderless Layout */}
      <div class="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 pt-6 sm:px-6 lg:grid-cols-[256px_minmax(0,1fr)] lg:px-8 xl:grid-cols-[256px_minmax(0,1fr)_224px]">
        {/* Left Sticky Sidebar */}
        <aside class="hidden lg:block">
          <div class="sticky top-20 max-h-[calc(100vh-5.5rem)] space-y-6 overflow-y-auto pr-1 pb-10">
            {/* Segmented Pill Switcher (SolidJS / CLI) */}
            <div class="kain-surface grid grid-cols-2 rounded-full p-1">
              <button
                type="button"
                onClick={() => setSidebarMode("solid")}
                class={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-medium transition-all",
                  sidebarMode() === "solid"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span class="size-1.5 rounded-full bg-[#0485F7]" />
                SolidJS
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarMode("cli");
                  props.onNavigate("/docs/quick-start");
                }}
                class={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-medium transition-all",
                  sidebarMode() === "cli"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Terminal class="size-3" />
                CLI
              </button>
            </div>

            {/* Getting Started Group */}
            <div class="space-y-1">
              <p class="px-3 pb-1 text-xs font-medium text-muted-foreground">
                Getting Started
              </p>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/quick-start")}
                class={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] transition-colors",
                  props.currentRoute() === "/docs/quick-start"
                    ? "bg-black/[0.06] font-medium text-foreground dark:bg-white/[0.08]"
                    : "text-muted-foreground hover:bg-black/[0.03] hover:text-foreground dark:hover:bg-white/[0.04]",
                )}
              >
                <BookOpen class="size-4 shrink-0" />
                <span>Quick Start</span>
              </button>
            </div>

            {/* Components Group */}
            <div class="space-y-1">
              <p class="px-3 pb-1 text-xs font-medium text-muted-foreground">
                Components
              </p>
              <For each={SHOWCASE_ITEMS}>
                {(comp) => {
                  const Icon = getComponentIcon(comp.id);
                  const route = `/docs/components/${comp.id}`;
                  const isKobalte =
                    comp.id === "dialog" ||
                    comp.id === "tabs" ||
                    comp.id === "switch" ||
                    comp.id === "select" ||
                    comp.id === "autocomplete" ||
                    comp.id === "confirm-dialog" ||
                    comp.id === "dropdown" ||
                    comp.id === "popover" ||
                    comp.id === "accordion" ||
                    comp.id === "checkbox" ||
                    comp.id === "radio";
                  return (
                    <button
                      type="button"
                      onClick={() => props.onNavigate(route)}
                      class={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-[14px] transition-colors",
                        props.currentRoute() === route
                          ? "bg-black/[0.06] font-medium text-foreground dark:bg-white/[0.08]"
                          : "text-muted-foreground hover:bg-black/[0.03] hover:text-foreground dark:hover:bg-white/[0.04]",
                      )}
                    >
                      <span class="flex items-center gap-2.5">
                        <Icon class="size-4 shrink-0" />
                        <span>{comp.name}</span>
                      </span>
                      <Show when={isKobalte}>
                        <span class="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                          A11Y
                        </span>
                      </Show>
                    </button>
                  );
                }}
              </For>
            </div>
          </div>
        </aside>

        {/* Center Main Prose Column */}
        <main class="mx-auto w-full max-w-[820px] min-w-0">
          {props.children}
        </main>

        {/* Right Sticky "On this page" TOC */}
        <aside class="hidden xl:block">
          <div class="sticky top-20 space-y-6 pb-10">
            <div>
              <p class="mb-3 text-[13px] font-medium text-muted-foreground">
                On this page
              </p>
              <nav class="space-y-2">
                <For each={props.toc()}>
                  {(entry, i) => (
                    <a
                      href={`#${entry.id}`}
                      class={cn(
                        "block text-[13px] transition-colors hover:text-foreground",
                        i() === 0
                          ? "font-medium text-foreground"
                          : "text-muted-foreground",
                      )}
                    >
                      {entry.label}
                    </a>
                  )}
                </For>
              </nav>
            </div>

            {/* Compact Rounded Promo Card below TOC */}
            <div class="kain-surface rounded-2xl p-4">
              <p class="text-xs font-semibold text-foreground">
                Copy-paste ownership
              </p>
              <p class="mt-1 text-xs leading-relaxed text-muted-foreground">
                Every component lives in your repository with full Tailwind
                control.
              </p>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/components/button")}
                class="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-card px-3.5 text-xs font-medium text-foreground shadow-xs transition-opacity hover:opacity-90"
              >
                Explore UI
                <ArrowRight class="size-3" />
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Quick Search Dialog */}
      <Dialog open={searchOpen()} onOpenChange={setSearchOpen}>
        <DialogContent class="max-w-md p-4">
          <DialogHeader class="sr-only">
            <DialogTitle>Search Kain UI Docs</DialogTitle>
            <DialogDescription>
              Find guides and components quickly.
            </DialogDescription>
          </DialogHeader>
          <div class="space-y-3">
            <Input
              placeholder="Search Quick Start or components..."
              value={searchQuery()}
              onInput={(e) => setSearchQuery(e.currentTarget.value)}
              autofocus
            />
            <div class="max-h-72 space-y-1 overflow-y-auto">
              <For each={filteredResults()}>
                {(res) => (
                  <button
                    type="button"
                    onClick={() => navigateAndClose(res.route)}
                    class="flex w-full flex-col items-start rounded-xl px-3 py-2 text-left transition-colors hover:bg-accent"
                  >
                    <span class="text-sm font-medium text-foreground">
                      {res.title}
                    </span>
                    <span class="line-clamp-1 text-xs text-muted-foreground">
                      {res.subtitle}
                    </span>
                  </button>
                )}
              </For>
              <Show when={filteredResults().length === 0}>
                <p class="py-6 text-center text-xs text-muted-foreground">
                  No matching documentation found.
                </p>
              </Show>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
