import type { ComponentProps } from "solid-js";
import { splitProps } from "solid-js";
import { cn } from "../lib/utils";

export type LabelProps = ComponentProps<"label">;

export function Label(props: LabelProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <label
      class={cn(
        "text-sm font-medium leading-none tracking-[-0.01em] text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
        local.class,
      )}
      {...others}
    />
  );
}
