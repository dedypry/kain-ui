import { createSignal } from "solid-js";
import { Check, Copy } from "lucide-solid";
import { cn } from "@kain-ui/ui";

export interface CopyButtonProps {
  text: string;
  label?: string;
  class?: string;
}

export function CopyButton(props: CopyButtonProps) {
  const [copied, setCopied] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(props.text);
      setCopied(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied() ? "Copied to clipboard" : (props.label ?? "Copy to clipboard")}
      class={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/90 px-2.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs transition-all hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        copied() && "border-success/30 text-success hover:text-success",
        props.class,
      )}
    >
      {copied() ? <Check class="size-3.5" /> : <Copy class="size-3.5" />}
      <span>{copied() ? "Copied" : (props.label ?? "Copy")}</span>
    </button>
  );
}
