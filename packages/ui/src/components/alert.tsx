import type { ComponentProps, JSX } from "solid-js";
import { createSignal, Show, splitProps } from "solid-js";
import { cva, type VariantProps } from "class-variance-authority";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-solid";
import { cn } from "../lib/utils";

export const alertVariants = cva(
  "relative flex w-full items-start gap-3 border px-4 py-3 text-sm transition-all duration-150",
  {
    variants: {
      variant: {
        flat: "border-transparent",
        solid: "border-transparent shadow-xs",
        outline: "bg-transparent",
        faded: "bg-card/90",
      },
      color: {
        primary: "",
        secondary: "",
        success: "",
        warning: "",
        info: "",
        danger: "",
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
      // Flat
      {
        variant: "flat",
        color: "primary",
        class: "bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))]",
      },
      {
        variant: "flat",
        color: "secondary",
        class:
          "bg-[hsl(var(--secondary)/0.7)] text-[hsl(var(--secondary-foreground))]",
      },
      {
        variant: "flat",
        color: "success",
        class: "bg-[hsl(var(--success)/0.13)] text-[hsl(var(--success))]",
      },
      {
        variant: "flat",
        color: "warning",
        class:
          "bg-[hsl(var(--warning)/0.18)] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "flat",
        color: "info",
        class: "bg-[hsl(var(--info)/0.13)] text-[hsl(var(--info))]",
      },
      {
        variant: "flat",
        color: "danger",
        class: "bg-[hsl(var(--danger)/0.13)] text-[hsl(var(--danger))]",
      },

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
        class: "border-[hsl(var(--primary)/0.55)] text-[hsl(var(--primary))]",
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
        class: "border-[hsl(var(--success)/0.55)] text-[hsl(var(--success))]",
      },
      {
        variant: "outline",
        color: "warning",
        class:
          "border-[hsl(var(--warning)/0.65)] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "outline",
        color: "info",
        class: "border-[hsl(var(--info)/0.55)] text-[hsl(var(--info))]",
      },
      {
        variant: "outline",
        color: "danger",
        class: "border-[hsl(var(--danger)/0.55)] text-[hsl(var(--danger))]",
      },

      // Faded
      {
        variant: "faded",
        color: "primary",
        class: "border-[hsl(var(--primary)/0.3)] text-[hsl(var(--primary))]",
      },
      {
        variant: "faded",
        color: "secondary",
        class:
          "border-[hsl(var(--border))] text-[hsl(var(--secondary-foreground))]",
      },
      {
        variant: "faded",
        color: "success",
        class: "border-[hsl(var(--success)/0.35)] text-[hsl(var(--success))]",
      },
      {
        variant: "faded",
        color: "warning",
        class:
          "border-[hsl(var(--warning)/0.4)] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      },
      {
        variant: "faded",
        color: "info",
        class: "border-[hsl(var(--info)/0.35)] text-[hsl(var(--info))]",
      },
      {
        variant: "faded",
        color: "danger",
        class: "border-[hsl(var(--danger)/0.35)] text-[hsl(var(--danger))]",
      },
    ],
    defaultVariants: {
      variant: "flat",
      color: "info",
      radius: "lg",
    },
  },
);

export interface AlertClassNames {
  base?: string;
  iconWrapper?: string;
  mainWrapper?: string;
  title?: string;
  description?: string;
  closeButton?: string;
}

export type AlertProps = Omit<ComponentProps<"div">, "color" | "title"> &
  VariantProps<typeof alertVariants> & {
    title?: JSX.Element;
    description?: JSX.Element;
    icon?: JSX.Element;
    hideIcon?: boolean;
    isClosable?: boolean;
    isVisible?: boolean;
    onClose?: () => void;
    endContent?: JSX.Element;
    classNames?: AlertClassNames;
  };

function renderDefaultIcon(color: NonNullable<AlertProps["color"]>) {
  switch (color) {
    case "success":
      return <CheckCircle2 class="size-4" />;
    case "warning":
      return <AlertTriangle class="size-4" />;
    case "danger":
      return <XCircle class="size-4" />;
    case "info":
      return <Info class="size-4" />;
    default:
      return <Bell class="size-4" />;
  }
}

export function Alert(props: AlertProps) {
  const [local, others] = splitProps(props, [
    "class",
    "classNames",
    "variant",
    "color",
    "radius",
    "title",
    "description",
    "icon",
    "hideIcon",
    "isClosable",
    "isVisible",
    "onClose",
    "endContent",
    "children",
  ]);

  const [internalVisible, setInternalVisible] = createSignal(true);
  const visible = () =>
    local.isVisible !== undefined ? local.isVisible : internalVisible();

  const resolvedColor = () => local.color ?? "info";

  function handleClose() {
    if (local.isVisible === undefined) {
      setInternalVisible(false);
    }
    local.onClose?.();
  }

  return (
    <Show when={visible()}>
      <div
        role="alert"
        class={cn(
          alertVariants({
            variant: local.variant,
            color: resolvedColor(),
            radius: local.radius,
          }),
          local.classNames?.base,
          local.class,
        )}
        {...others}
      >
        <Show when={!local.hideIcon}>
          <span
            class={cn(
              "mt-0.5 flex shrink-0 items-center justify-center [&_svg]:size-4",
              local.classNames?.iconWrapper,
            )}
          >
            {local.icon ?? renderDefaultIcon(resolvedColor())}
          </span>
        </Show>

        <div
          class={cn(
            "flex min-w-0 flex-1 flex-col gap-0.5",
            local.classNames?.mainWrapper,
          )}
        >
          <Show when={local.title !== undefined}>
            <div
              class={cn(
                "text-sm font-semibold leading-snug tracking-[-0.01em]",
                local.classNames?.title,
              )}
            >
              {local.title}
            </div>
          </Show>

          <Show when={local.description !== undefined}>
            <div
              class={cn(
                "text-xs leading-relaxed opacity-90",
                local.classNames?.description,
              )}
            >
              {local.description}
            </div>
          </Show>

          <Show when={local.children !== undefined}>{local.children}</Show>
        </div>

        <Show when={local.endContent !== undefined}>
          <div class="flex shrink-0 items-center self-center">
            {local.endContent}
          </div>
        </Show>

        <Show when={local.isClosable}>
          <button
            type="button"
            aria-label="Close alert"
            onClick={handleClose}
            class={cn(
              "inline-flex size-6 shrink-0 items-center justify-center rounded-md opacity-75 transition-opacity hover:opacity-100 focus:outline-none",
              local.classNames?.closeButton,
            )}
          >
            <X class="size-3.5" />
          </button>
        </Show>
      </div>
    </Show>
  );
}
