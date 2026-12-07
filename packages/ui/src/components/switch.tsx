import type { JSX } from "solid-js";
import { Show, splitProps } from "solid-js";
import * as SwitchPrimitive from "@kobalte/core/switch";
import { cn } from "../lib/utils";

export type SwitchColor =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "danger";

export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchClassNames {
  base?: string;
  control?: string;
  thumb?: string;
  label?: string;
  description?: string;
  errorMessage?: string;
}

export interface SwitchProps {
  id?: string;
  name?: string;
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  label?: JSX.Element;
  description?: JSX.Element;
  children?: JSX.Element;
  color?: SwitchColor;
  size?: SwitchSize;
  labelPlacement?: "right" | "left";
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  class?: string;
  classNames?: SwitchClassNames;
}

const COLOR_CHECKED_CLASSES: Record<SwitchColor, string> = {
  primary: "data-[checked]:bg-[hsl(var(--primary))]",
  secondary: "data-[checked]:bg-[hsl(var(--secondary-foreground))]",
  success: "data-[checked]:bg-[hsl(var(--success))]",
  warning: "data-[checked]:bg-[hsl(var(--warning))]",
  info: "data-[checked]:bg-[hsl(var(--info))]",
  danger: "data-[checked]:bg-[hsl(var(--danger))]",
};

const CONTROL_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: "h-5 w-9",
  md: "h-6 w-11",
  lg: "h-7 w-[52px]",
};

const THUMB_SIZE_CLASSES: Record<SwitchSize, string> = {
  sm: "size-4 data-[checked]:translate-x-4",
  md: "size-5 data-[checked]:translate-x-5",
  lg: "size-6 data-[checked]:translate-x-6",
};

export function Switch(props: SwitchProps) {
  const [local, others] = splitProps(props, [
    "label",
    "description",
    "children",
    "color",
    "size",
    "labelPlacement",
    "isRequired",
    "isInvalid",
    "errorMessage",
    "class",
    "classNames",
  ]);

  const color = () => local.color ?? "primary";
  const size = () => local.size ?? "md";
  const labelContent = () => local.label ?? local.children;
  const hasError = () => Boolean(local.isInvalid && local.errorMessage);

  return (
    <SwitchPrimitive.Root
      required={local.isRequired}
      validationState={local.isInvalid ? "invalid" : "valid"}
      class={cn("inline-flex flex-col gap-1", local.classNames?.base, local.class)}
      {...others}
    >
      <div
        class={cn(
          "inline-flex items-center gap-2.5",
          local.labelPlacement === "left" && "flex-row-reverse justify-between",
        )}
      >
        <SwitchPrimitive.Input class="peer sr-only" />
        <SwitchPrimitive.Control
          class={cn(
            "inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-input transition-colors duration-200 ease-out peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[hsl(var(--ring)/0.4)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
            CONTROL_SIZE_CLASSES[size()],
            COLOR_CHECKED_CLASSES[color()],
            local.isInvalid &&
              "border-destructive/60 data-[checked]:bg-[hsl(var(--danger))]",
            local.classNames?.control,
          )}
        >
          <SwitchPrimitive.Thumb
            class={cn(
              "pointer-events-none block translate-x-0 rounded-full bg-background shadow-sm ring-0 transition-transform duration-200 ease-out",
              THUMB_SIZE_CLASSES[size()],
              local.classNames?.thumb,
            )}
          />
        </SwitchPrimitive.Control>

        <Show when={labelContent() !== undefined || local.description !== undefined}>
          <div class="flex flex-col gap-0.5">
            <Show when={labelContent() !== undefined}>
              <SwitchPrimitive.Label
                class={cn(
                  "cursor-pointer select-none text-sm font-medium leading-none text-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60",
                  local.isInvalid && "text-destructive",
                  local.classNames?.label,
                )}
              >
                {labelContent()}
                <Show when={local.isRequired}>
                  <span class="ml-0.5 text-destructive" aria-hidden="true">
                    *
                  </span>
                </Show>
              </SwitchPrimitive.Label>
            </Show>

            <Show when={local.description !== undefined}>
              <SwitchPrimitive.Description
                class={cn(
                  "text-xs text-muted-foreground",
                  local.classNames?.description,
                )}
              >
                {local.description}
              </SwitchPrimitive.Description>
            </Show>
          </div>
        </Show>
      </div>

      <Show when={hasError()}>
        <SwitchPrimitive.ErrorMessage
          class={cn("text-xs text-destructive", local.classNames?.errorMessage)}
        >
          {local.errorMessage}
        </SwitchPrimitive.ErrorMessage>
      </Show>
    </SwitchPrimitive.Root>
  );
}
