import type { JSX } from "solid-js";
import {
  createContext,
  For,
  Show,
  splitProps,
  useContext,
} from "solid-js";
import * as RadioGroupPrimitive from "@kobalte/core/radio-group";
import { cn } from "../lib/utils";

export type RadioColor =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "danger";

export type RadioSize = "sm" | "md" | "lg";
export type RadioGroupOrientation = "vertical" | "horizontal";

export interface RadioClassNames {
  base?: string;
  control?: string;
  indicator?: string;
  label?: string;
  description?: string;
}

export interface RadioGroupClassNames {
  base?: string;
  label?: string;
  wrapper?: string;
  description?: string;
  errorMessage?: string;
}

export interface RadioGroupOption {
  value: string;
  label: JSX.Element;
  description?: JSX.Element;
  disabled?: boolean;
}

interface RadioGroupContextValue {
  color: () => RadioColor | undefined;
  size: () => RadioSize | undefined;
  isInvalid: () => boolean | undefined;
}

const RadioGroupContext = createContext<RadioGroupContextValue>();

const CONTROL_COLOR_CLASSES: Record<RadioColor, string> = {
  primary: "data-[checked]:border-[hsl(var(--primary))]",
  secondary: "data-[checked]:border-[hsl(var(--secondary-foreground))]",
  success: "data-[checked]:border-[hsl(var(--success))]",
  warning: "data-[checked]:border-[hsl(var(--warning))]",
  info: "data-[checked]:border-[hsl(var(--info))]",
  danger: "data-[checked]:border-[hsl(var(--danger))]",
};

const INDICATOR_COLOR_CLASSES: Record<RadioColor, string> = {
  primary: "bg-[hsl(var(--primary))]",
  secondary: "bg-[hsl(var(--secondary-foreground))]",
  success: "bg-[hsl(var(--success))]",
  warning: "bg-[hsl(var(--warning))]",
  info: "bg-[hsl(var(--info))]",
  danger: "bg-[hsl(var(--danger))]",
};

const CONTROL_SIZE_CLASSES: Record<RadioSize, string> = {
  sm: "size-4",
  md: "size-[18px]",
  lg: "size-5",
};

const INDICATOR_SIZE_CLASSES: Record<RadioSize, string> = {
  sm: "size-2",
  md: "size-2.5",
  lg: "size-3",
};

export interface RadioProps {
  value: string;
  label?: JSX.Element;
  description?: JSX.Element;
  children?: JSX.Element;
  disabled?: boolean;
  color?: RadioColor;
  size?: RadioSize;
  class?: string;
  classNames?: RadioClassNames;
}

export function Radio(props: RadioProps) {
  const group = useContext(RadioGroupContext);
  const [local, others] = splitProps(props, [
    "value",
    "label",
    "description",
    "children",
    "disabled",
    "color",
    "size",
    "class",
    "classNames",
  ]);

  const color = () => local.color ?? group?.color() ?? "primary";
  const size = () => local.size ?? group?.size() ?? "md";
  const isInvalid = () => Boolean(group?.isInvalid());
  const labelContent = () => local.label ?? local.children;

  return (
    <RadioGroupPrimitive.Item
      value={local.value}
      disabled={local.disabled}
      class={cn(
        "inline-flex items-start gap-2.5",
        local.classNames?.base,
        local.class,
      )}
      {...others}
    >
      <RadioGroupPrimitive.ItemInput class="peer sr-only" />
      <RadioGroupPrimitive.ItemControl
        class={cn(
          "mt-0.5 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-input bg-card transition-colors duration-150 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[hsl(var(--ring)/0.4)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
          CONTROL_SIZE_CLASSES[size()],
          CONTROL_COLOR_CLASSES[color()],
          isInvalid() &&
            "border-destructive data-[checked]:border-[hsl(var(--danger))]",
          local.classNames?.control,
        )}
      >
        <RadioGroupPrimitive.ItemIndicator
          class={cn(
            "rounded-full transition-transform duration-150",
            INDICATOR_SIZE_CLASSES[size()],
            isInvalid()
              ? "bg-[hsl(var(--danger))]"
              : INDICATOR_COLOR_CLASSES[color()],
            local.classNames?.indicator,
          )}
        />
      </RadioGroupPrimitive.ItemControl>

      <Show when={labelContent() !== undefined || local.description !== undefined}>
        <div class="flex flex-col gap-0.5">
          <Show when={labelContent() !== undefined}>
            <RadioGroupPrimitive.ItemLabel
              class={cn(
                "cursor-pointer select-none text-sm font-medium leading-snug text-foreground data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60",
                isInvalid() && "text-destructive",
                local.classNames?.label,
              )}
            >
              {labelContent()}
            </RadioGroupPrimitive.ItemLabel>
          </Show>

          <Show when={local.description !== undefined}>
            <RadioGroupPrimitive.ItemDescription
              class={cn(
                "text-xs leading-relaxed text-muted-foreground",
                local.classNames?.description,
              )}
            >
              {local.description}
            </RadioGroupPrimitive.ItemDescription>
          </Show>
        </div>
      </Show>
    </RadioGroupPrimitive.Item>
  );
}

export interface RadioGroupProps {
  id?: string;
  name?: string;
  label?: JSX.Element;
  description?: JSX.Element;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options?: RadioGroupOption[];
  orientation?: RadioGroupOrientation;
  color?: RadioColor;
  size?: RadioSize;
  isRequired?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  class?: string;
  classNames?: RadioGroupClassNames;
  children?: JSX.Element;
}

export function RadioGroup(props: RadioGroupProps) {
  const [local, others] = splitProps(props, [
    "label",
    "description",
    "options",
    "orientation",
    "color",
    "size",
    "isRequired",
    "isDisabled",
    "isInvalid",
    "errorMessage",
    "class",
    "classNames",
    "children",
  ]);

  const orientation = () => local.orientation ?? "vertical";
  const hasError = () => Boolean(local.isInvalid && local.errorMessage);

  const contextValue: RadioGroupContextValue = {
    color: () => local.color,
    size: () => local.size,
    isInvalid: () => local.isInvalid,
  };

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <RadioGroupPrimitive.Root
        orientation={orientation()}
        required={local.isRequired}
        disabled={local.isDisabled}
        validationState={local.isInvalid ? "invalid" : "valid"}
        class={cn("flex flex-col gap-2", local.classNames?.base, local.class)}
        {...others}
      >
        <Show when={local.label !== undefined}>
          <RadioGroupPrimitive.Label
            class={cn(
              "text-sm font-medium leading-none tracking-[-0.01em] text-foreground",
              local.isInvalid && "text-destructive",
              local.classNames?.label,
            )}
          >
            {local.label}
            <Show when={local.isRequired}>
              <span class="ml-0.5 text-destructive" aria-hidden="true">
                *
              </span>
            </Show>
          </RadioGroupPrimitive.Label>
        </Show>

        <div
          role="presentation"
          class={cn(
            "flex gap-3",
            orientation() === "horizontal" ? "flex-row flex-wrap" : "flex-col",
            local.classNames?.wrapper,
          )}
        >
          <Show when={local.options}>
            <For each={local.options}>
              {(opt) => (
                <Radio
                  value={opt.value}
                  label={opt.label}
                  description={opt.description}
                  disabled={opt.disabled}
                />
              )}
            </For>
          </Show>
          {local.children}
        </div>

        <Show when={local.description !== undefined && !hasError()}>
          <RadioGroupPrimitive.Description
            class={cn(
              "text-xs text-muted-foreground",
              local.classNames?.description,
            )}
          >
            {local.description}
          </RadioGroupPrimitive.Description>
        </Show>

        <Show when={hasError()}>
          <RadioGroupPrimitive.ErrorMessage
            class={cn(
              "text-xs text-destructive",
              local.classNames?.errorMessage,
            )}
          >
            {local.errorMessage}
          </RadioGroupPrimitive.ErrorMessage>
        </Show>
      </RadioGroupPrimitive.Root>
    </RadioGroupContext.Provider>
  );
}
