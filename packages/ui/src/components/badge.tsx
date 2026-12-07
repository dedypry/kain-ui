import type { ComponentProps } from "solid-js";
import { splitProps } from "solid-js";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1 border font-medium tracking-[-0.01em] transition-colors focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring)/0.3)] focus:ring-offset-2",
  {
    variants: {
      variant: {
        solid: "border-transparent shadow-xs",
        outline: "bg-transparent",
        ghost: "border-transparent bg-transparent",
        flat: "border-transparent",
      },
      color: {
        primary: "",
        secondary: "",
        success: "",
        warning: "",
        info: "",
        danger: "",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px]",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    compoundVariants: [
      // Solid
      {
        variant: "solid",
        color: "primary",
        class: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
      },
      {
        variant: "solid",
        color: "secondary",
        class:
          "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]",
      },
      {
        variant: "solid",
        color: "success",
        class: "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]",
      },
      {
        variant: "solid",
        color: "warning",
        class: "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]",
      },
      {
        variant: "solid",
        color: "info",
        class: "bg-[hsl(var(--info))] text-[hsl(var(--info-foreground))]",
      },
      {
        variant: "solid",
        color: "danger",
        class: "bg-[hsl(var(--danger))] text-[hsl(var(--danger-foreground))]",
      },

      // Outline
      {
        variant: "outline",
        color: "primary",
        class: "border-[hsl(var(--primary))] text-[hsl(var(--primary))]",
      },
      {
        variant: "outline",
        color: "secondary",
        class:
          "border-[hsl(var(--border))] text-[hsl(var(--secondary-foreground))]",
      },
      {
        variant: "outline",
        color: "success",
        class: "border-[hsl(var(--success))] text-[hsl(var(--success))]",
      },
      {
        variant: "outline",
        color: "warning",
        class:
          "border-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "outline",
        color: "info",
        class: "border-[hsl(var(--info))] text-[hsl(var(--info))]",
      },
      {
        variant: "outline",
        color: "danger",
        class: "border-[hsl(var(--danger))] text-[hsl(var(--danger))]",
      },

      // Ghost
      {
        variant: "ghost",
        color: "primary",
        class: "text-[hsl(var(--primary))]",
      },
      {
        variant: "ghost",
        color: "secondary",
        class: "text-[hsl(var(--muted-foreground))]",
      },
      {
        variant: "ghost",
        color: "success",
        class: "text-[hsl(var(--success))]",
      },
      {
        variant: "ghost",
        color: "warning",
        class:
          "text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "ghost",
        color: "info",
        class: "text-[hsl(var(--info))]",
      },
      {
        variant: "ghost",
        color: "danger",
        class: "text-[hsl(var(--danger))]",
      },

      // Flat
      {
        variant: "flat",
        color: "primary",
        class: "bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]",
      },
      {
        variant: "flat",
        color: "secondary",
        class:
          "bg-[hsl(var(--secondary)/0.65)] text-[hsl(var(--secondary-foreground))]",
      },
      {
        variant: "flat",
        color: "success",
        class: "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]",
      },
      {
        variant: "flat",
        color: "warning",
        class:
          "bg-[hsl(var(--warning)/0.2)] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "flat",
        color: "info",
        class: "bg-[hsl(var(--info)/0.15)] text-[hsl(var(--info))]",
      },
      {
        variant: "flat",
        color: "danger",
        class: "bg-[hsl(var(--danger)/0.15)] text-[hsl(var(--danger))]",
      },
    ],
    defaultVariants: {
      variant: "solid",
      color: "primary",
      size: "md",
      radius: "lg",
    },
  },
);

export type BadgeProps = Omit<ComponentProps<"span">, "color"> &
  VariantProps<typeof badgeVariants>;

export function Badge(props: BadgeProps) {
  const [local, others] = splitProps(props, [
    "variant",
    "color",
    "size",
    "radius",
    "class",
  ]);

  return (
    <span
      class={cn(
        badgeVariants({
          variant: local.variant,
          color: local.color,
          size: local.size,
          radius: local.radius,
        }),
        local.class,
      )}
      {...others}
    />
  );
}
