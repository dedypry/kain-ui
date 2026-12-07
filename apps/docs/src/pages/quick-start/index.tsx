import { createSignal } from "solid-js";
import { Badge, Button, Switch } from "@kain";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
} from "lucide-solid";
import { CodeBlock } from "../../components/CodeBlock";
import { PackageCommandTabs } from "../../components/PackageCommandTabs";

export interface QuickStartPageProps {
  onNavigate: (route: string) => void;
}

const LLM_SETUP_PROMPT = `Set up Kain UI in this SolidJS + Tailwind CSS project:
1. Install the all-in-one package: \`bun add @kain-ui/ui\` (all components included).
2. Import styles in src/index.css: \`@import "@kain-ui/ui/styles/kain.css";\`.
3. Add "./node_modules/@kain-ui/ui/src/**/*.{ts,tsx}" to tailwind.config.ts content.
4. Optionally alias "@kain" to "@kain-ui/ui" in vite.config.ts and tsconfig.json, then import components directly: \`import { Button, Input, Card } from "@kain";\`.`;

const STYLES_SNIPPET = `@import "@kain-ui/ui/styles/kain.css";

@tailwind base;
@tailwind components;
@tailwind utilities;

/* Optional: override global colors, radius, and Dialog defaults */
:root {
  --radius: 5px;

  /* Dialog global defaults (size=2xl, backdrop=opaque, placement=center) */
  --dialog-max-width: 42rem;              /* 2xl (672px) — ubah misal 28rem untuk md */
  --dialog-backdrop-bg: rgb(0 0 0 / 0.5); /* opaque */
  --dialog-backdrop-blur: 0px;            /* ubah misal 12px jika ingin default blur */
  --dialog-placement: center;             /* flex-start (top) | center | flex-end (bottom) */
}

.dark {
  --dialog-backdrop-bg: rgb(0 0 0 / 0.7);
}`;

const TAILWIND_SNIPPET = `import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "./node_modules/@kain-ui/ui/src/**/*.{ts,tsx}",
  ],
} satisfies Config;`;

const ALIAS_SNIPPET = `// vite.config.ts (optional shorthand for "@kain")
export default defineConfig({
  resolve: {
    alias: [{ find: /^@kain$/, replacement: "@kain-ui/ui" }],
  },
});`;

const USAGE_SNIPPET = `import { Button, Input, Badge } from "@kain";

export function App() {
  return (
    <div class="space-y-4 p-6">
      <Input label="Workspace Email" isRequired placeholder="name@company.com" />
      <div class="flex items-center gap-3">
        <Button>Get Started</Button>
        <Button variant="outline">Documentation</Button>
        <Badge variant="success">Ready</Badge>
      </div>
    </div>
  );
}`;

export const QUICK_START_TOC = [
  { id: "requirements", label: "Requirements" },
  { id: "quick-install", label: "Quick Install" },
  { id: "import-styles", label: "Import Styles" },
  { id: "tailwind-config", label: "Tailwind & Alias" },
  { id: "use-components", label: "Use Components" },
  { id: "whats-next", label: "What's Next?" },
] as const;

export function QuickStartPage(props: QuickStartPageProps) {
  const [copiedPrompt, setCopiedPrompt] = createSignal(false);
  const [liveChecked, setLiveChecked] = createSignal(true);

  async function handleCopyPrompt() {
    try {
      await navigator.clipboard.writeText(LLM_SETUP_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <article class="space-y-10 pb-16">
      {/* Page Header Row */}
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div class="space-y-1.5">
          <h1 class="text-[30px] font-semibold tracking-[-0.03em] text-foreground">
            Quick Start
          </h1>
          <p class="text-[15px] text-muted-foreground">
            Install Kain UI once and import every SolidJS component directly.
          </p>
        </div>

        {/* Top-Right Action Pills */}
        <div class="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyPrompt}
            class="kain-surface inline-flex h-8 items-center gap-1.5 rounded-full border border-black/[0.05] px-3 text-xs font-medium text-foreground transition-colors hover:bg-black/[0.08] dark:border-white/[0.08] dark:hover:bg-white/[0.1]"
          >
            {copiedPrompt() ? (
              <Check class="size-3.5 text-success" />
            ) : (
              <Sparkles class="size-3.5 text-[#0485F7]" />
            )}
            <span>{copiedPrompt() ? "Copied" : "Copy prompt"}</span>
          </button>

          <button
            type="button"
            onClick={() => props.onNavigate("/")}
            aria-label="Previous: Home"
            class="kain-surface inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft class="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => props.onNavigate("/docs/components/accordion")}
            aria-label="Next: Accordion"
            class="kain-surface inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowRight class="size-3.5" />
          </button>
        </div>
      </div>

      {/* AI / Agent Callout Banner */}
      <div class="kain-surface flex flex-col items-start justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-5">
        <div class="flex items-start gap-3">
          <span class="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0485F7]/12 text-[#0485F7]">
            <Sparkles class="size-4" />
          </span>
          <p class="text-sm leading-relaxed text-muted-foreground">
            <strong class="font-medium text-foreground">
              Using an AI coding agent?
            </strong>{" "}
            Copy the Kain UI setup prompt to install the package and configure
            styles automatically.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopyPrompt}
          class="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-card px-3.5 text-xs font-medium text-foreground shadow-xs transition-opacity hover:opacity-90"
        >
          {copiedPrompt() ? "Copied!" : "Copy prompt"}
        </button>
      </div>

      {/* Section 1: Requirements */}
      <section id="requirements" class="scroll-mt-24 space-y-3">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Requirements
        </h2>
        <p class="text-sm leading-relaxed text-muted-foreground">
          Before installing Kain UI, make sure your workspace meets these
          requirements:
        </p>
        <ul class="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          <li>
            <strong class="font-medium text-foreground">SolidJS 1.9+</strong>{" "}
            (Vite + <code class="font-mono text-xs">vite-plugin-solid</code> or
            SolidStart)
          </li>
          <li>
            <strong class="font-medium text-foreground">
              Tailwind CSS 3.4+
            </strong>{" "}
            configured with CSS variable color tokens
          </li>
          <li>
            <strong class="font-medium text-foreground">Bun 1.0+</strong> (or
            Node.js 18+ with pnpm, npm, or yarn)
          </li>
        </ul>
      </section>

      {/* Section 2: Quick Install */}
      <section id="quick-install" class="scroll-mt-24 space-y-3">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Quick Install
        </h2>
        <p class="text-sm leading-relaxed text-muted-foreground">
          Install{" "}
          <code class="font-mono text-xs text-foreground">@kain-ui/ui</code>{" "}
          once. All components (Button, Input, Label, Card, Badge, Dialog, Tabs,
          Switch) and Kobalte primitives are included out of the box — no need
          to add components one by one.
        </p>
        <PackageCommandTabs
          commands={{
            bun: "bun add @kain-ui/ui",
            pnpm: "pnpm add @kain-ui/ui",
            npm: "npm install @kain-ui/ui",
            yarn: "yarn add @kain-ui/ui",
          }}
        />
      </section>

      {/* Section 3: Import Styles */}
      <section id="import-styles" class="scroll-mt-24 space-y-3">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Import Styles
        </h2>
        <p class="text-sm leading-relaxed text-muted-foreground">
          Import Kain UI&apos;s design tokens at the top of your main CSS file
          (<code class="font-mono text-xs text-foreground">src/index.css</code>
          ). You can customize global colors and{" "}
          <code class="font-mono text-xs text-foreground">--radius</code> right
          underneath:
        </p>
        <CodeBlock
          filename="src/index.css"
          code={STYLES_SNIPPET}
          highlightLines={[1, 8, 9, 10]}
        />

        {/* Compact Warning Callout */}
        <div class="kain-surface flex items-center gap-3 rounded-xl px-4 py-3 text-xs text-muted-foreground">
          <AlertTriangle class="size-4 shrink-0 text-amber-500" />
          <span>
            <strong class="font-medium text-foreground">
              Import order matters:
            </strong>{" "}
            place{" "}
            <code class="font-mono">@import &quot;@kain-ui/ui/styles/kain.css&quot;;</code>{" "}
            at the top of your stylesheet so theme variables resolve before
            custom overrides.
          </span>
        </div>
      </section>

      {/* Section 4: Tailwind Content & Optional Alias */}
      <section id="tailwind-config" class="scroll-mt-24 space-y-4">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Tailwind &amp; Shorthand Alias
        </h2>
        <p class="text-sm leading-relaxed text-muted-foreground">
          Include the Kain UI package path in your Tailwind{" "}
          <code class="font-mono text-xs text-foreground">content</code> array
          so all utility classes are generated:
        </p>
        <CodeBlock
          filename="tailwind.config.ts"
          code={TAILWIND_SNIPPET}
          highlightLines={[8]}
        />
        <p class="text-sm leading-relaxed text-muted-foreground">
          You can import directly from{" "}
          <code class="font-mono text-xs text-foreground">@kain-ui/ui</code>, or
          add this one-line Vite alias if you prefer importing from{" "}
          <code class="font-mono text-xs text-foreground">@kain</code>:
        </p>
        <CodeBlock filename="vite.config.ts" code={ALIAS_SNIPPET} />
      </section>

      {/* Section 5: Use Components */}
      <section id="use-components" class="scroll-mt-24 space-y-4">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          Use Components
        </h2>
        <p class="text-sm leading-relaxed text-muted-foreground">
          Import any component directly from the package:
        </p>
        <CodeBlock filename="src/App.tsx" code={USAGE_SNIPPET} />

        {/* Mini Live Preview */}
        <div class="kain-dot-grid flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-card/70 p-6 dark:border-white/[0.08]">
          <div class="flex flex-wrap items-center gap-3">
            <Button>Get Started</Button>
            <Button
              variant="outline"
              onClick={() => props.onNavigate("/docs/components/button")}
            >
              Documentation
            </Button>
            <Badge color="success" variant="flat">Ready</Badge>
          </div>
          <Switch
            label="Live SolidJS"
            checked={liveChecked()}
            onChange={setLiveChecked}
          />
        </div>
      </section>

      {/* Section 6: What's Next? */}
      <section id="whats-next" class="scroll-mt-24 space-y-3">
        <h2 class="text-xl font-semibold tracking-[-0.02em] text-foreground">
          What&apos;s Next?
        </h2>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => props.onNavigate("/docs/components/button")}
            class="kain-surface group flex flex-col items-start rounded-2xl p-4 text-left transition-colors hover:bg-black/[0.07] dark:hover:bg-white/[0.08]"
          >
            <span class="text-sm font-semibold text-foreground group-hover:text-[#0485F7]">
              Explore Components →
            </span>
            <span class="mt-1 text-xs text-muted-foreground">
              Try interactive demos and copy TSX snippets for all 8 components.
            </span>
          </button>
          <button
            type="button"
            onClick={() => props.onNavigate("/docs/components/input")}
            class="kain-surface group flex flex-col items-start rounded-2xl p-4 text-left transition-colors hover:bg-black/[0.07] dark:hover:bg-white/[0.08]"
          >
            <span class="text-sm font-semibold text-foreground group-hover:text-[#0485F7]">
              Input with Validation &amp; Slots →
            </span>
            <span class="mt-1 text-xs text-muted-foreground">
              Check out label, isRequired, isInvalid, errorMessage, and
              start/end content.
            </span>
          </button>
        </div>
      </section>

      {/* Bottom Prev / Next Pill Navigation */}
      <div class="flex items-center justify-between pt-6">
        <button
          type="button"
          onClick={() => props.onNavigate("/")}
          class="kain-surface inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.08] dark:hover:bg-white/[0.1]"
        >
          <ArrowLeft class="size-3.5 text-muted-foreground" />
          Home
        </button>
        <button
          type="button"
          onClick={() => props.onNavigate("/docs/components/accordion")}
          class="kain-surface inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.08] dark:hover:bg-white/[0.1]"
        >
          Accordion
          <ArrowRight class="size-3.5 text-muted-foreground" />
        </button>
      </div>
    </article>
  );
}
