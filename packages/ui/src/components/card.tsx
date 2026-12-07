import type { ComponentProps } from "solid-js";
import { splitProps } from "solid-js";
import { cn } from "../lib/utils";

export type CardProps = ComponentProps<"div">;

export function Card(props: CardProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <div
      class={cn(
        "rounded-lg border border-border/80 bg-card text-card-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.06)] transition-shadow duration-200",
        local.class,
      )}
      {...others}
    />
  );
}

export type CardHeaderProps = ComponentProps<"div">;

export function CardHeader(props: CardHeaderProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <div
      class={cn("flex flex-col space-y-1.5 p-6", local.class)}
      {...others}
    />
  );
}

export type CardTitleProps = ComponentProps<"h3">;

export function CardTitle(props: CardTitleProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <h3
      class={cn(
        "text-lg font-semibold leading-snug tracking-[-0.02em] text-card-foreground",
        local.class,
      )}
      {...others}
    />
  );
}

export type CardDescriptionProps = ComponentProps<"p">;

export function CardDescription(props: CardDescriptionProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <p
      class={cn("text-sm leading-relaxed text-muted-foreground", local.class)}
      {...others}
    />
  );
}

export type CardContentProps = ComponentProps<"div">;

export function CardContent(props: CardContentProps) {
  const [local, others] = splitProps(props, ["class"]);

  return <div class={cn("p-6 pt-0", local.class)} {...others} />;
}

export type CardFooterProps = ComponentProps<"div">;

export function CardFooter(props: CardFooterProps) {
  const [local, others] = splitProps(props, ["class"]);

  return (
    <div
      class={cn("flex items-center gap-2 p-6 pt-0", local.class)}
      {...others}
    />
  );
}
