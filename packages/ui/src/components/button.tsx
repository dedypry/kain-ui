import type { ComponentProps } from "solid-js";
import { createContext, splitProps, useContext } from "solid-js";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

export interface ButtonGroupContextValue {
  variant?: () => ButtonProps["variant"];
  color?: () => ButtonProps["color"];
  size?: () => ButtonProps["size"];
  radius?: () => ButtonProps["radius"];
  disabled?: () => boolean | undefined;
}

export const ButtonGroupContext = createContext<ButtonGroupContextValue>();

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring)/0.4)] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        solid: "shadow-xs",
        outline: "border bg-transparent",
        ghost: "bg-transparent",
        flat: "border border-transparent",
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
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4 py-2 text-sm",
        lg: "h-11 px-6 text-base",
        icon: "h-9 w-9 p-0",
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
        class:
          "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--primary)/0.9)]",
      },
      {
        variant: "solid",
        color: "secondary",
        class:
          "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] hover:bg-[hsl(var(--secondary)/0.9)]",
      },
      {
        variant: "solid",
        color: "success",
        class:
          "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))] hover:bg-[hsl(var(--success)/0.9)]",
      },
      {
        variant: "solid",
        color: "warning",
        class:
          "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning)/0.9)]",
      },
      {
        variant: "solid",
        color: "info",
        class:
          "bg-[hsl(var(--info))] text-[hsl(var(--info-foreground))] hover:bg-[hsl(var(--info)/0.9)]",
      },
      {
        variant: "solid",
        color: "danger",
        class:
          "bg-[hsl(var(--danger))] text-[hsl(var(--danger-foreground))] hover:bg-[hsl(var(--danger)/0.9)]",
      },

      // Outline
      {
        variant: "outline",
        color: "primary",
        class:
          "border-[hsl(var(--primary))] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.1)]",
      },
      {
        variant: "outline",
        color: "secondary",
        class:
          "border-[hsl(var(--border))] text-[hsl(var(--secondary-foreground))] hover:bg-[hsl(var(--secondary)/0.6)]",
      },
      {
        variant: "outline",
        color: "success",
        class:
          "border-[hsl(var(--success))] text-[hsl(var(--success))] hover:bg-[hsl(var(--success)/0.1)]",
      },
      {
        variant: "outline",
        color: "warning",
        class:
          "border-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning)/0.15)] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "outline",
        color: "info",
        class:
          "border-[hsl(var(--info))] text-[hsl(var(--info))] hover:bg-[hsl(var(--info)/0.1)]",
      },
      {
        variant: "outline",
        color: "danger",
        class:
          "border-[hsl(var(--danger))] text-[hsl(var(--danger))] hover:bg-[hsl(var(--danger)/0.1)]",
      },

      // Ghost
      {
        variant: "ghost",
        color: "primary",
        class:
          "text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.12)]",
      },
      {
        variant: "ghost",
        color: "secondary",
        class:
          "text-[hsl(var(--secondary-foreground))] hover:bg-[hsl(var(--secondary)/0.7)]",
      },
      {
        variant: "ghost",
        color: "success",
        class:
          "text-[hsl(var(--success))] hover:bg-[hsl(var(--success)/0.12)]",
      },
      {
        variant: "ghost",
        color: "warning",
        class:
          "text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning)/0.15)] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "ghost",
        color: "info",
        class: "text-[hsl(var(--info))] hover:bg-[hsl(var(--info)/0.12)]",
      },
      {
        variant: "ghost",
        color: "danger",
        class: "text-[hsl(var(--danger))] hover:bg-[hsl(var(--danger)/0.12)]",
      },

      // Flat
      {
        variant: "flat",
        color: "primary",
        class:
          "bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.22)]",
      },
      {
        variant: "flat",
        color: "secondary",
        class:
          "bg-[hsl(var(--secondary)/0.6)] text-[hsl(var(--secondary-foreground))] hover:bg-[hsl(var(--secondary))]",
      },
      {
        variant: "flat",
        color: "success",
        class:
          "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))] hover:bg-[hsl(var(--success)/0.24)]",
      },
      {
        variant: "flat",
        color: "warning",
        class:
          "bg-[hsl(var(--warning)/0.2)] text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning)/0.3)] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "flat",
        color: "info",
        class:
          "bg-[hsl(var(--info)/0.15)] text-[hsl(var(--info))] hover:bg-[hsl(var(--info)/0.24)]",
      },
      {
        variant: "flat",
        color: "danger",
        class:
          "bg-[hsl(var(--danger)/0.15)] text-[hsl(var(--danger))] hover:bg-[hsl(var(--danger)/0.24)]",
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

export type ButtonProps = Omit<ComponentProps<"button">, "color"> &
  VariantProps<typeof buttonVariants>;

export function Button(props: ButtonProps) {
  const group = useContext(ButtonGroupContext);
  const [local, others] = splitProps(props, [
    "variant",
    "color",
    "size",
    "radius",
    "disabled",
    "class",
    "type",
  ]);

  const resolvedVariant = () => local.variant ?? group?.variant?.();
  const resolvedColor = () => local.color ?? group?.color?.();
  const resolvedSize = () => local.size ?? group?.size?.();
  const resolvedRadius = () => local.radius ?? group?.radius?.();
  const resolvedDisabled = () => local.disabled ?? group?.disabled?.();

  return (
    <button
      type={local.type ?? "button"}
      disabled={resolvedDisabled()}
      class={cn(
        buttonVariants({
          variant: resolvedVariant(),
          color: resolvedColor(),
          size: resolvedSize(),
          radius: resolvedRadius(),
        }),
        local.class,
      )}
      {...others}
    />
  );
}
