import { createSignal, For, onCleanup, onMount, Show } from "solid-js";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  cn,
} from "@kain-ui/ui";
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Dices,
  Laptop,
  Moon,
  Palette,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-solid";
import { KainLogo } from "../../components/KainLogo";
import type { ThemeMode } from "../../App";

export interface HomePageProps {
  themeMode: () => ThemeMode;
  resolvedTheme: () => "light" | "dark";
  onChangeTheme: (mode: ThemeMode) => void;
  onNavigate: (route: string) => void;
}

const ACCENT_PRESETS = [
  { name: "Hero Blue", hex: "#0485F7", hsl: "208 97% 49%" },
  { name: "Violet", hex: "#7C3AED", hsl: "262 83% 58%" },
  { name: "Emerald", hex: "#10B981", hsl: "160 84% 39%" },
  { name: "Amber", hex: "#F59E0B", hsl: "38 92% 50%" },
  { name: "Rose", hex: "#F43F5E", hsl: "350 89% 60%" },
] as const;

const RADIUS_PRESETS = [
  { label: "S", value: "2px" },
  { label: "M", value: "5px" },
  { label: "L", value: "12px" },
] as const;

export function HomePage(props: HomePageProps) {
  const [scrolled, setScrolled] = createSignal(false);
  const [copiedInit, setCopiedInit] = createSignal(false);
  const [activePillar, setActivePillar] = createSignal(0);

  // Live Theme Customizer state
  const [accentIdx, setAccentIdx] = createSignal(0);
  const [radiusIdx, setRadiusIdx] = createSignal(1);
  const [previewNotify, setPreviewNotify] = createSignal(true);
  const [previewSync, setPreviewSync] = createSignal(false);
  const [previewName, setPreviewName] = createSignal("Kain Design System");

  onMount(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    onCleanup(() => window.removeEventListener("scroll", onScroll));
  });

  async function copyInitCmd() {
    try {
      await navigator.clipboard.writeText("bun add @kain-ui/ui");
      setCopiedInit(true);
      setTimeout(() => setCopiedInit(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  function randomizeTheme() {
    setAccentIdx(Math.floor(Math.random() * ACCENT_PRESETS.length));
    setRadiusIdx(Math.floor(Math.random() * RADIUS_PRESETS.length));
  }

  const currentAccent = () => ACCENT_PRESETS[accentIdx()] ?? ACCENT_PRESETS[0];
  const currentRadius = () => RADIUS_PRESETS[radiusIdx()] ?? RADIUS_PRESETS[1];

  const pillars = [
    {
      title: "Core Components",
      subtitle: "31 polished SolidJS components ready in one single package.",
      gradient: "from-[#67BAFF] via-[#3A95FF] to-[#0485F7]",
    },
    {
      title: "One-Line Install",
      subtitle: "Install once with bun add @kain-ui/ui and import directly.",
      gradient: "from-[#A78BFA] via-[#8B5CF6] to-[#6D28D9]",
    },
    {
      title: "Kobalte A11y",
      subtitle: "Full keyboard navigation, focus traps, and ARIA semantics.",
      gradient: "from-[#34D399] via-[#10B981] to-[#059669]",
    },
    {
      title: "Soft Design Tokens",
      subtitle: "Semantic :root and .dark CSS variables with zero runtime cost.",
      gradient: "from-[#FBBF24] via-[#F59E0B] to-[#D97706]",
    },
  ];

  return (
    <div class="min-h-screen bg-background text-foreground transition-colors duration-200">
      {/* Morphing Floating Navbar */}
      <div class="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 transition-all duration-300">
        <header
          class={cn(
            "flex h-14 w-full items-center justify-between transition-all duration-300",
            scrolled()
              ? "kain-glass max-w-3xl rounded-full border border-black/[0.08] px-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:border-white/[0.1]"
              : "max-w-6xl bg-transparent px-2",
          )}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            class="flex items-center gap-2 focus:outline-none"
          >
            <KainLogo />
          </button>

          <nav class="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={() => props.onNavigate("/docs/quick-start")}
              class="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Docs
            </button>
            <button
              type="button"
              onClick={() => props.onNavigate("/docs/components/button")}
              class="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Components
            </button>
            <a
              href="#showcase"
              class="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#customizer"
              class="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Themes
            </a>
          </nav>

          <div class="flex items-center gap-2">
            <Show when={!scrolled()}>
              <span class="hidden items-center gap-1.5 rounded-full bg-black/[0.05] px-3 py-1 text-xs font-medium text-muted-foreground dark:bg-white/[0.08] sm:inline-flex">
                v0.1.0
              </span>
            </Show>
            <button
              type="button"
              onClick={() =>
                props.onChangeTheme(
                  props.resolvedTheme() === "dark" ? "light" : "dark",
                )
              }
              aria-label="Toggle theme"
              class="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/[0.06] hover:text-foreground dark:hover:bg-white/[0.08]"
            >
              {props.resolvedTheme() === "dark" ? (
                <Sun class="size-4" />
              ) : (
                <Moon class="size-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => props.onNavigate("/docs/quick-start")}
              class="inline-flex h-9 items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-all hover:opacity-90 active:scale-[0.98]"
            >
              Get started
            </button>
          </div>
        </header>
      </div>

      {/* Hero Section */}
      <section class="mx-auto max-w-5xl px-4 pt-32 pb-20 text-center sm:px-6 sm:pt-40 sm:pb-24">
        <h1 class="mx-auto max-w-4xl text-[42px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-[74px]">
          <span class="block text-foreground">
            Never weave{" "}
            <span class="inline-flex size-10 -translate-y-1 items-center justify-center rounded-2xl bg-[#0485F7]/12 text-[#0485F7] shadow-xs sm:size-14 sm:-translate-y-2">
              <Sparkles class="size-5 sm:size-7" />
            </span>{" "}
            UI from
          </span>
          <span class="mt-1 block text-muted-foreground/75">
            scratch{" "}
            <span class="inline-flex size-10 -translate-y-1 items-center justify-center rounded-2xl bg-foreground/[0.06] text-foreground shadow-xs sm:size-14 sm:-translate-y-2">
              <Command class="size-5 sm:size-7" />
            </span>{" "}
            again.
          </span>
        </h1>

        <p class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          All-in-one SolidJS component library built with Tailwind CSS and
          accessible Kobalte primitives. Install once, import everywhere.
        </p>

        {/* Hero Pill CTAs */}
        <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => props.onNavigate("/docs/quick-start")}
            class="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Get started
          </button>

          <button
            type="button"
            onClick={copyInitCmd}
            class="kain-surface inline-flex h-11 items-center gap-2.5 rounded-full border border-black/[0.06] px-5 font-mono text-sm text-foreground transition-all hover:bg-black/[0.08] dark:border-white/[0.08] dark:hover:bg-white/[0.1]"
          >
            <Terminal class="size-4 text-[#0485F7]" />
            <span>bun add @kain-ui/ui</span>
            {copiedInit() ? (
              <Check class="size-3.5 text-success" />
            ) : (
              <Copy class="size-3.5 text-muted-foreground" />
            )}
          </button>
        </div>

        <div class="mt-5">
          <button
            type="button"
            onClick={() => props.onNavigate("/docs/components/button")}
            class="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Browse all 26 components
            <ArrowRight class="size-3.5" />
          </button>
        </div>

        {/* Foundations Strip */}
        <div class="mt-20 border-t border-black/[0.06] pt-10 dark:border-white/[0.06]">
          <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground/80">
            Powered by modern open-source foundations
          </p>
          <div class="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold tracking-tight text-muted-foreground/65">
            <span>SolidJS</span>
            <span>Tailwind CSS</span>
            <span>@kobalte/core</span>
            <span>Bun</span>
            <span>TypeScript</span>
            <span>Lucide</span>
          </div>
        </div>
      </section>

      {/* Expandable 4-Card Showcase Section */}
      <section id="showcase" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div class="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
          <h2 class="text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            <span class="block text-foreground">All you need to ship</span>
            <span class="block text-muted-foreground/75">
              beautiful interfaces.
            </span>
          </h2>
          <p class="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:justify-self-end">
            Every Kain UI component is copied directly into your SolidJS project
            with clean Tailwind classes, strict TypeScript types, and zero
            black-box dependencies.
          </p>
        </div>

        <div class="flex flex-col gap-4 lg:flex-row">
          <For each={pillars}>
            {(pillar, index) => {
              const isActive = () => activePillar() === index();
              return (
                <div
                  onClick={() => setActivePillar(index())}
                  class={cn(
                    "group flex cursor-pointer flex-col transition-all duration-500 ease-out",
                    isActive() ? "lg:flex-[3.2]" : "lg:flex-1",
                  )}
                >
                  {/* Visual Frame */}
                  <div
                    class={cn(
                      "relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-[24px] bg-gradient-to-br p-6 transition-all duration-500",
                      pillar.gradient,
                    )}
                  >
                    <Show
                      when={isActive()}
                      fallback={
                        <div class="flex flex-col items-center gap-2 text-center text-white/90">
                          <span class="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
                            0{index() + 1}
                          </span>
                          <span class="text-sm font-medium">{pillar.title}</span>
                        </div>
                      }
                    >
                      <Show when={index() === 0}>
                        <Card class="w-full max-w-sm border-white/25 bg-card/95 shadow-2xl backdrop-blur-md">
                          <CardHeader class="pb-3">
                            <div class="flex items-center justify-between">
                              <CardTitle class="text-base">
                                Deployment Ready
                              </CardTitle>
                              <Badge color="success" variant="flat">Live</Badge>
                            </div>
                            <CardDescription>
                              Interactive components imported from @kain-ui/ui.
                            </CardDescription>
                          </CardHeader>
                          <CardContent class="space-y-3">
                            <div class="flex items-center justify-between rounded-xl bg-muted/60 px-3.5 py-2.5">
                              <span class="text-xs font-medium">
                                Edge Caching
                              </span>
                              <Switch defaultChecked />
                            </div>
                            <div class="flex gap-2">
                              <Button
                                size="sm"
                                class="flex-1"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  props.onNavigate("/docs/components/button");
                                }}
                              >
                                Open Playground
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  props.onNavigate("/docs/quick-start");
                                }}
                              >
                                Docs
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </Show>

                      <Show when={index() === 1}>
                        <div class="w-full max-w-md rounded-2xl border border-white/20 bg-[#0F0F12]/92 p-5 font-mono text-xs text-zinc-200 shadow-2xl backdrop-blur-md">
                          <div class="mb-3 flex items-center gap-1.5">
                            <span class="size-2.5 rounded-full bg-rose-400/80" />
                            <span class="size-2.5 rounded-full bg-amber-400/80" />
                            <span class="size-2.5 rounded-full bg-emerald-400/80" />
                            <span class="ml-2 text-[11px] text-zinc-400">
                              terminal
                            </span>
                          </div>
                          <div class="space-y-1.5 leading-relaxed">
                            <p class="text-sky-400">$ bun add @kain-ui/ui</p>
                            <p class="text-emerald-400">✔ Installed @kain-ui/ui (all 8 components)</p>
                            <p class="pt-1 text-zinc-400">// src/App.tsx</p>
                            <p class="text-zinc-100">import &#123; Button, Input, Dialog &#125; from &quot;@kain&quot;;</p>
                          </div>
                        </div>
                      </Show>

                      <Show when={index() === 2}>
                        <div
                          onClick={(e) => e.stopPropagation()}
                          class="w-full max-w-sm rounded-2xl border border-white/25 bg-card/95 p-5 shadow-2xl backdrop-blur-md"
                        >
                          <div class="mb-3 flex items-center gap-2 text-sm font-semibold">
                            <ShieldCheck class="size-4 text-emerald-500" />
                            WAI-ARIA Compliant Dialog
                          </div>
                          <p class="mb-4 text-xs leading-relaxed text-muted-foreground">
                            Built on @kobalte/core with automatic focus trapping,
                            Escape dismissal, and screen-reader announcements.
                          </p>
                          <Dialog>
                            <DialogTrigger as={Button} size="sm" class="w-full">
                              Test Accessible Dialog
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Kobalte Primitives</DialogTitle>
                                <DialogDescription>
                                  Press Escape or click outside to close cleanly.
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter>
                                <DialogClose as={Button} size="sm">
                                  Got it
                                </DialogClose>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </Show>

                      <Show when={index() === 3}>
                        <div class="w-full max-w-sm rounded-2xl border border-white/25 bg-card/95 p-5 font-mono text-xs shadow-2xl backdrop-blur-md">
                          <div class="mb-2 flex items-center gap-2 font-sans text-sm font-semibold">
                            <Palette class="size-4 text-amber-500" />
                            kain.css
                          </div>
                          <div class="space-y-1 text-muted-foreground">
                            <p>:root {"{"}</p>
                            <p class="pl-3 text-foreground">--background: 40 20% 99%;</p>
                            <p class="pl-3 text-foreground">--primary: 224 32% 18%;</p>
                            <p class="pl-3 text-foreground">--radius: 5px;</p>
                            <p>{"}"}</p>
                          </div>
                        </div>
                      </Show>
                    </Show>
                  </div>

                  {/* Thin progress bar + label below */}
                  <div class="mt-3.5 px-1">
                    <div class="h-[2px] w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.1]">
                      <div
                        class={cn(
                          "h-full rounded-full bg-foreground transition-all duration-500",
                          isActive() ? "w-full" : "w-0",
                        )}
                      />
                    </div>
                    <h3 class="mt-3 text-sm font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p class="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </section>

      {/* Live Theme Customizer Section */}
      <section id="customizer" class="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div class="mb-10 text-center">
          <h2 class="text-3xl font-medium tracking-[-0.03em] sm:text-5xl">
            One look, <span class="text-muted-foreground/75">any theme.</span>
          </h2>
          <p class="mx-auto mt-3 max-w-lg text-sm text-muted-foreground sm:text-base">
            Tune accent color, corner radius, and light or dark mode live below.
            Every token maps directly to CSS variables in{" "}
            <code class="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-xs dark:bg-white/[0.08]">
              kain.css
            </code>
            .
          </p>
        </div>

        <div
          style={{
            "--primary": currentAccent().hsl,
            "--ring": currentAccent().hsl,
            "--radius": currentRadius().value,
          }}
          class="relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-gradient-to-br from-[#EAF3FF] via-[#F3F4F6] to-[#EDE9FE] p-6 pb-24 dark:border-white/[0.08] dark:from-[#0F172A] dark:via-[#111114] dark:to-[#1B132A] sm:p-10 sm:pb-28"
        >
          <div class="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            <Card style={{ "border-radius": currentRadius().value }}>
              <CardHeader>
                <div class="flex items-center justify-between">
                  <CardTitle>Workspace Settings</CardTitle>
                  <Badge>Pro</Badge>
                </div>
                <CardDescription>
                  Live preview adapting to your selected accent &amp; radius.
                </CardDescription>
              </CardHeader>
              <CardContent class="space-y-4">
                <div class="space-y-1.5">
                  <Label for="customizer-name">Project Name</Label>
                  <Input
                    id="customizer-name"
                    value={previewName()}
                    onInput={(e) => setPreviewName(e.currentTarget.value)}
                  />
                </div>
                <div class="flex items-center justify-between pt-1">
                  <Switch
                    label="Release notifications"
                    checked={previewNotify()}
                    onChange={setPreviewNotify}
                  />
                </div>
                <div class="flex items-center justify-between">
                  <Switch
                    label="Auto-sync CLI registry"
                    checked={previewSync()}
                    onChange={setPreviewSync}
                  />
                </div>
              </CardContent>
              <CardFooter class="justify-end gap-2">
                <Button variant="outline" size="sm">
                  Cancel
                </Button>
                <Button size="sm">Save Changes</Button>
              </CardFooter>
            </Card>

            <Card style={{ "border-radius": currentRadius().value }}>
              <CardHeader>
                <CardTitle>Component Status</CardTitle>
                <CardDescription>
                  Switch tabs or trigger interactive elements right here.
                </CardDescription>
              </CardHeader>
              <CardContent class="space-y-4">
                <Tabs defaultValue="tokens">
                  <TabsList class="grid w-full grid-cols-2">
                    <TabsTrigger value="tokens">Tokens</TabsTrigger>
                    <TabsTrigger value="badges">Badges</TabsTrigger>
                  </TabsList>
                  <TabsContent value="tokens" class="space-y-2.5 pt-1">
                    <div class="flex items-center justify-between rounded-xl bg-muted/60 px-3.5 py-2.5 text-xs">
                      <span class="text-muted-foreground">Accent</span>
                      <span class="font-mono font-medium">
                        {currentAccent().name} ({currentAccent().hex})
                      </span>
                    </div>
                    <div class="flex items-center justify-between rounded-xl bg-muted/60 px-3.5 py-2.5 text-xs">
                      <span class="text-muted-foreground">Radius</span>
                      <span class="font-mono font-medium">
                        {currentRadius().label} ({currentRadius().value})
                      </span>
                    </div>
                  </TabsContent>
                  <TabsContent value="badges" class="pt-2">
                    <div class="flex flex-wrap gap-2">
                      <Badge color="primary">Primary</Badge>
                      <Badge color="secondary">Secondary</Badge>
                      <Badge color="info" variant="outline">Info</Badge>
                      <Badge color="success" variant="flat">Operational</Badge>
                      <Badge color="warning" variant="flat">Beta</Badge>
                      <Badge color="danger" variant="flat">Danger</Badge>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Dark Floating Pill Theme Customizer Dock */}
          <div class="absolute inset-x-0 bottom-5 flex justify-center px-4">
            <div class="flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/15 bg-[#141417]/95 px-4 py-2 text-xs text-zinc-200 shadow-2xl backdrop-blur-xl">
              {/* Accent Swatches */}
              <div class="flex items-center gap-1.5">
                <For each={ACCENT_PRESETS}>
                  {(preset, i) => (
                    <button
                      type="button"
                      onClick={() => setAccentIdx(i())}
                      aria-label={`Select ${preset.name}`}
                      style={{ "background-color": preset.hex }}
                      class={cn(
                        "size-5 rounded-full transition-transform",
                        accentIdx() === i()
                          ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#141417]"
                          : "opacity-75 hover:opacity-100",
                      )}
                    />
                  )}
                </For>
              </div>

              <span class="h-4 w-px bg-white/15" />

              {/* Radius Selector */}
              <div class="flex items-center gap-1">
                <For each={RADIUS_PRESETS}>
                  {(r, i) => (
                    <button
                      type="button"
                      onClick={() => setRadiusIdx(i())}
                      class={cn(
                        "flex size-6 items-center justify-center rounded-full text-[11px] font-medium transition-colors",
                        radiusIdx() === i()
                          ? "bg-white text-zinc-950"
                          : "text-zinc-400 hover:text-white",
                      )}
                    >
                      {r.label}
                    </button>
                  )}
                </For>
              </div>

              <span class="h-4 w-px bg-white/15" />

              {/* Light / Dark */}
              <button
                type="button"
                onClick={() =>
                  props.onChangeTheme(
                    props.resolvedTheme() === "dark" ? "light" : "dark",
                  )
                }
                aria-label="Toggle light or dark mode"
                class="inline-flex size-7 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {props.resolvedTheme() === "dark" ? (
                  <Sun class="size-3.5" />
                ) : (
                  <Moon class="size-3.5" />
                )}
              </button>

              {/* Randomize */}
              <button
                type="button"
                onClick={randomizeTheme}
                aria-label="Randomize theme"
                class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/20"
              >
                <Dices class="size-3.5" />
                Random
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section class="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h2 class="text-3xl font-medium tracking-[-0.03em] sm:text-5xl">
          Ready to start weaving?
        </h2>
        <p class="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Initialize Kain UI in seconds and copy only the components your
          SolidJS app actually needs.
        </p>
        <div class="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => props.onNavigate("/docs/quick-start")}
            class="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-all hover:opacity-90"
          >
            Read Quick Start
            <ArrowRight class="size-4" />
          </button>
        </div>
      </section>

      {/* Minimal Footer with 3-Way Theme Toggle & Watermark */}
      <footer class="border-t border-black/[0.06] pt-14 pb-8 dark:border-white/[0.06]">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <div class="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <KainLogo />
              <p class="mt-3 text-xs leading-relaxed text-muted-foreground">
                Modern SolidJS components built with Tailwind CSS &amp;
                @kobalte/core.
              </p>
            </div>
            <div class="space-y-2 text-xs">
              <p class="font-semibold text-foreground">Documentation</p>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/quick-start")}
                class="block text-muted-foreground hover:text-foreground"
              >
                Quick Start
              </button>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/components/button")}
                class="block text-muted-foreground hover:text-foreground"
              >
                Components
              </button>
            </div>
            <div class="space-y-2 text-xs">
              <p class="font-semibold text-foreground">Primitives</p>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/components/dialog")}
                class="block text-muted-foreground hover:text-foreground"
              >
                Dialog
              </button>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/components/tabs")}
                class="block text-muted-foreground hover:text-foreground"
              >
                Tabs
              </button>
              <button
                type="button"
                onClick={() => props.onNavigate("/docs/components/switch")}
                class="block text-muted-foreground hover:text-foreground"
              >
                Switch
              </button>
            </div>
            <div class="space-y-2 text-xs">
              <p class="font-semibold text-foreground">CLI</p>
              <p class="font-mono text-muted-foreground">kain-ui init</p>
              <p class="font-mono text-muted-foreground">kain-ui add</p>
              <p class="font-mono text-muted-foreground">kain-ui list</p>
            </div>
          </div>

          <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.06] sm:flex-row">
            <p class="text-xs text-muted-foreground">
              © 2026 Kain UI. MIT Licensed. Inspired by HeroUI, Solid UI &amp; Kobalte.
            </p>

            {/* Segmented 3-Way Light / Dark / System Theme Toggle */}
            <div class="kain-surface inline-flex items-center gap-0.5 rounded-full p-1">
              {(
                [
                  { id: "light", icon: Sun, label: "Light" },
                  { id: "dark", icon: Moon, label: "Dark" },
                  { id: "system", icon: Laptop, label: "System" },
                ] as const
              ).map((opt) => (
                <button
                  type="button"
                  onClick={() => props.onChangeTheme(opt.id)}
                  aria-label={`${opt.label} theme`}
                  class={cn(
                    "inline-flex size-7 items-center justify-center rounded-full transition-all",
                    props.themeMode() === opt.id
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <opt.icon class="size-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Oversized subtle dashed watermark */}
          <div class="mt-10 select-none overflow-hidden text-center">
            <span
              class="block text-[96px] font-bold leading-none tracking-[-0.06em] text-transparent sm:text-[156px]"
              style={{
                "-webkit-text-stroke": "1px hsl(var(--foreground) / 0.08)",
              }}
            >
              kain
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
