import type { JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import * as TooltipPrimitive from "@kobalte/core/tooltip";
import { cn } from "../lib/utils";

export type TooltipPlacement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export type TooltipColor =
  | "default"
  | "foreground"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "danger";

export type TooltipSize = "sm" | "md" | "lg";
export type TooltipRadius = "none" | "sm" | "md" | "lg" | "full";

export interface TooltipClassNames {
  trigger?: string;
  content?: string;
  arrow?: string;
}

const TOOLTIP_COLOR_CLASSES: Record<TooltipColor, string> = {
  default:
    "border border-border/90 bg-popover text-popover-foreground shadow-[0_8px_24px_-8px_rgba(15,23,42,0.18)]",
  foreground:
    "bg-foreground text-background shadow-[0_8px_24px_-8px_rgba(15,23,42,0.28)]",
  primary:
    "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-[0_8px_24px_-8px_hsl(var(--primary)/0.45)]",
  secondary:
    "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] border border-border/70 shadow-sm",
  success:
    "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))] shadow-[0_8px_24px_-8px_hsl(var(--success)/0.45)]",
  warning:
    "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] shadow-[0_8px_24px_-8px_hsl(var(--warning)/0.45)]",
  info: "bg-[hsl(var(--info))] text-[hsl(var(--info-foreground))] shadow-[0_8px_24px_-8px_hsl(var(--info)/0.45)]",
  danger:
    "bg-[hsl(var(--danger))] text-[hsl(var(--danger-foreground))] shadow-[0_8px_24px_-8px_hsl(var(--danger)/0.45)]",
};

const TOOLTIP_SIZE_CLASSES: Record<TooltipSize, string> = {
  sm: "px-2 py-1 text-[11px]",
  md: "px-2.5 py-1.5 text-xs",
  lg: "px-3.5 py-2 text-sm",
};

const TOOLTIP_RADIUS_CLASSES: Record<TooltipRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export interface TooltipProps {
  /** Content displayed inside the tooltip */
  content: JSX.Element;
  /** Trigger element */
  children: JSX.Element;
  placement?: TooltipPlacement;
  color?: TooltipColor;
  size?: TooltipSize;
  radius?: TooltipRadius;
  showArrow?: boolean;
  openDelay?: number;
  closeDelay?: number;
  gutter?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  isDisabled?: boolean;
  class?: string;
  classNames?: TooltipClassNames;
}

export function Tooltip(props: TooltipProps) {
  const [local] = splitProps(props, [
    "content",
    "children",
    "placement",
    "color",
    "size",
    "radius",
    "showArrow",
    "openDelay",
    "closeDelay",
    "gutter",
    "open",
    "defaultOpen",
    "onOpenChange",
    "isDisabled",
    "class",
    "classNames",
  ]);

  const color = () => local.color ?? "foreground";
  const size = () => local.size ?? "md";
  const radius = () => local.radius ?? "md";
  const showArrow = () => local.showArrow ?? true;

  return (
    <Show when={!local.isDisabled} fallback={local.children}>
      <TooltipPrimitive.Root
        placement={local.placement ?? "top"}
        openDelay={local.openDelay ?? 150}
        closeDelay={local.closeDelay ?? 100}
        gutter={local.gutter ?? 6}
        open={local.open}
        defaultOpen={local.defaultOpen}
        onOpenChange={local.onOpenChange}
      >
        <TooltipPrimitive.Trigger
          as="span"
          class={cn("inline-flex", local.classNames?.trigger)}
        >
          {local.children}
        </TooltipPrimitive.Trigger>

        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            class={cn(
              "kain-popover-content z-50 max-w-xs font-medium leading-snug focus:outline-none",
              TOOLTIP_COLOR_CLASSES[color()],
              TOOLTIP_SIZE_CLASSES[size()],
              TOOLTIP_RADIUS_CLASSES[radius()],
              local.classNames?.content,
              local.class,
            )}
          >
            <Show when={showArrow()}>
              <TooltipPrimitive.Arrow class={local.classNames?.arrow} />
            </Show>
            {local.content}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </Show>
  );
}
