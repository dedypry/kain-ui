import { createMemo, Show } from "solid-js";
import {
  Badge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@kain-ui/ui";
import { ArrowLeft, ArrowRight, Code2, Eye } from "lucide-solid";
import { CodeBlock } from "../../components/CodeBlock";
import { CopyButton } from "../../components/CopyButton";
import { SHOWCASE_ITEMS } from "../../data/showcase";

export interface ComponentDocPageProps {
  componentId: string;
  onNavigate: (route: string) => void;
}

export const COMPONENT_DOC_TOC = [
  { id: "preview", label: "Preview & Code" },
  { id: "import", label: "Import" },
  { id: "usage", label: "Usage" },
  { id: "global-css", label: "Global CSS" },
] as const;

export function ComponentDocPage(props: ComponentDocPageProps) {
  const currentIndex = createMemo(() => {
    const idx = SHOWCASE_ITEMS.findIndex((i) => i.id === props.componentId);
    return idx >= 0 ? idx : 0;
  });

  const item = createMemo(() => SHOWCASE_ITEMS[currentIndex()]!);

  const prevRoute = createMemo(() => {
    const idx = currentIndex();
    if (idx === 0) return { label: "Quick Start", route: "/docs/quick-start" };
    const prev = SHOWCASE_ITEMS[idx - 1]!;
    return { label: prev.name, route: `/docs/components/${prev.id}` };
  });

  const nextRoute = createMemo(() => {
    const idx = currentIndex();
    const next = SHOWCASE_ITEMS[idx + 1];
    if (!next) return null;
    return { label: next.name, route: `/docs/components/${next.id}` };
  });

  return (
    <article class="space-y-10 pb-16">
      {/* Header Row */}
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div class="space-y-1.5">
          <div class="flex items-center gap-2.5">
            <h1 class="text-[30px] font-semibold tracking-[-0.03em] text-foreground">
              {item().name}
            </h1>
            <Badge color="secondary">{item().category}</Badge>
          </div>
          <p class="text-[15px] text-muted-foreground">{item().description}</p>
        </div>

        <div class="flex items-center gap-2">
          <CopyButton
            text={item().code}
            label="Copy code"
            class="kain-surface h-8 rounded-full border-black/[0.05] px-3 text-xs dark:border-white/[0.08]"
          />
          <button
            type="button"
            onClick={() => props.onNavigate(prevRoute().route)}
            aria-label={`Previous: ${prevRoute().label}`}
            class="kain-surface inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft class="size-3.5" />
          </button>
          <button
            type="button"
            disabled={!nextRoute()}
            onClick={() => {
              const n = nextRoute();
              if (n) props.onNavigate(n.route);
            }}
            aria-label={nextRoute() ? `Next: ${nextRoute()!.label}` : "Last component"}
            class="kain-surface inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
          >
            <ArrowRight class="size-3.5" />
          </button>
        </div>
      </div>

      {/* Live Preview & Code Tabs */}
      <section id="preview" class="scroll-mt-24">
        <Tabs defaultValue="preview" class="w-full">
          <TabsList class="kain-surface rounded-full p-1">
            <TabsTrigger value="preview" class="gap-1.5 rounded-full px-4 text-xs">
              <Eye class="size-3.5" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" class="gap-1.5 rounded-full px-4 text-xs">
              <Code2 class="size-3.5" />
              Code
            </TabsTrigger>
          </TabsList>

          <TabsContent value="preview" class="mt-4">
            <div class="kain-dot-grid flex min-h-[320px] w-full items-center justify-center rounded-2xl border border-black/[0.06] bg-card/80 p-6 dark:border-white/[0.08] sm:p-10">
              {item().preview()}
            </div>
          </TabsContent>

          <TabsContent value="code" class="mt-4">
            <CodeBlock
              filename={`${item().id}-demo.tsx`}
              code={item().code}
            />
          </TabsContent>
        </Tabs>
      </section>

      {/* Direct Package Import */}
      <section id="import" class="scroll-mt-24 space-y-3">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Import
        </h2>
        <CodeBlock filename="import.ts" code={item().importStatement} />
      </section>

      {/* Usage */}
      <section id="usage" class="scroll-mt-24 space-y-3">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Usage
        </h2>
        <CodeBlock filename={`src/examples/${item().id}.tsx`} code={item().code} />
      </section>

      {/* Global CSS Defaults (when applicable) */}
      <Show when={item().globalCss}>
        <section id="global-css" class="scroll-mt-24 space-y-3">
          <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
            Global CSS Defaults
          </h2>
          <p class="text-sm text-muted-foreground">
            Override nilai default <code class="font-mono text-xs text-foreground">{item().name}</code>{" "}
            secara global di file CSS utama Anda (<code class="font-mono text-xs text-foreground">src/index.css</code>):
          </p>
          <CodeBlock filename="src/index.css" code={item().globalCss!} />
        </section>
      </Show>

      {/* Bottom Prev / Next Pills */}
      <div class="flex items-center justify-between pt-6">
        <button
          type="button"
          onClick={() => props.onNavigate(prevRoute().route)}
          class="kain-surface inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.08] dark:hover:bg-white/[0.1]"
        >
          <ArrowLeft class="size-3.5 text-muted-foreground" />
          {prevRoute().label}
        </button>

        {nextRoute() && (
          <button
            type="button"
            onClick={() => props.onNavigate(nextRoute()!.route)}
            class="kain-surface inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.08] dark:hover:bg-white/[0.1]"
          >
            {nextRoute()!.label}
            <ArrowRight class="size-3.5 text-muted-foreground" />
          </button>
        )}
      </div>
    </article>
  );
}
