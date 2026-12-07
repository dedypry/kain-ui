import { createSignal, For } from "solid-js";
import { cn } from "@kain-ui/ui";
import { CopyButton } from "./CopyButton";

export type PackageManagerTab = "bun" | "pnpm" | "npm" | "yarn";

export interface PackageCommandTabsProps {
  commands: Record<PackageManagerTab, string>;
  class?: string;
}

const MANAGERS: PackageManagerTab[] = ["bun", "pnpm", "npm", "yarn"];

export function PackageCommandTabs(props: PackageCommandTabsProps) {
  const [active, setActive] = createSignal<PackageManagerTab>("bun");

  return (
    <div
      class={cn(
        "kain-surface overflow-hidden rounded-2xl border border-black/[0.04] dark:border-white/[0.06]",
        props.class,
      )}
    >
      <div class="flex items-center justify-between px-3.5 pt-3 pb-2">
        <div class="inline-flex items-center gap-1">
          <For each={MANAGERS}>
            {(pm) => (
              <button
                type="button"
                onClick={() => setActive(pm)}
                class={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-all",
                  active() === pm
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {pm}
              </button>
            )}
          </For>
        </div>
        <CopyButton
          text={props.commands[active()]}
          label="Copy"
          class="rounded-full border-transparent bg-card/80 px-2.5 py-1 text-[11px]"
        />
      </div>
      <div class="overflow-x-auto px-4 pt-1 pb-4 font-mono text-[13px] leading-relaxed text-foreground">
        <code>{props.commands[active()]}</code>
      </div>
    </div>
  );
}
