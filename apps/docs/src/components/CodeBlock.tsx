import { For, Show } from "solid-js";
import { cn } from "@kain-ui/ui";
import { CopyButton } from "./CopyButton";

export interface CodeBlockProps {
  code: string;
  filename?: string;
  highlightLines?: number[];
  class?: string;
}

export function CodeBlock(props: CodeBlockProps) {
  const lines = () => props.code.split("\n");
  const highlighted = () => new Set(props.highlightLines ?? []);

  return (
    <div
      class={cn(
        "kain-surface overflow-hidden rounded-2xl border border-black/[0.04] dark:border-white/[0.06]",
        props.class,
      )}
    >
      <div class="flex items-center justify-between px-4 pt-3 pb-2">
        <Show
          when={props.filename}
          fallback={<span class="text-xs font-medium text-muted-foreground">tsx</span>}
        >
          <span class="font-mono text-xs font-medium text-muted-foreground">
            {props.filename}
          </span>
        </Show>
        <CopyButton
          text={props.code}
          label="Copy"
          class="rounded-full border-transparent bg-card/80 px-2.5 py-1 text-[11px]"
        />
      </div>
      <pre class="overflow-x-auto pb-4 pt-1 font-mono text-[13px] leading-[1.65] text-foreground">
        <code>
          <For each={lines()}>
            {(line, idx) => {
              const lineNum = idx() + 1;
              const isHighlighted = highlighted().has(lineNum);
              return (
                <div
                  class={cn(
                    "px-4",
                    isHighlighted &&
                      "bg-black/[0.06] dark:bg-white/[0.07]",
                  )}
                >
                  {line || " "}
                </div>
              );
            }}
          </For>
        </code>
      </pre>
    </div>
  );
}
