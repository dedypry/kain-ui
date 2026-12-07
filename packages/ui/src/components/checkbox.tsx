import type { JSX } from "solid-js";
import {
  createContext,
  createSignal,
  For,
  Show,
  splitProps,
  useContext,
} from "solid-js";
import * as CheckboxPrimitive from "@kobalte/core/checkbox";
import { Check, Minus } from "lucide-solid";
import { cn } from "../lib/utils";

export type CheckboxColor =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "danger";

export type CheckboxSize = "sm" | "md" | "lg";
export type CheckboxRadius = "none" | "sm" | "md" | "lg" | "full";
export type CheckboxGroupOrientation = "vertical" | "horizontal";

export interface CheckboxClassNames {
  base?: string;
  control?: string;
  indicator?: string;
  label?: string;
  description?: string;
  errorMessage?: string;
}

export interface CheckboxGroupClassNames {
  base?: string;
  label?: string;
  wrapper?: string;
  description?: string;
  errorMessage?: string;
}

export interface CheckboxGroupOption {
  value: string;
  label: JSX.Element;
  description?: JSX.Element;
  disabled?: boolean;
}

interface CheckboxGroupContextValue {
  values: () => string[];
  toggleValue: (value: string, checked: boolean) => void;
  color: () => CheckboxColor | undefined;
  size: () => CheckboxSize | undefined;
  radius: () => CheckboxRadius | undefined;
  isDisabled: () => boolean | undefined;
  isInvalid: () => boolean | undefined;
}

const CheckboxGroupContext = createContext<CheckboxGroupContextValue>();

const COLOR_CHECKED_CLASSES: Record<CheckboxColor, string> = {
  primary:
    "data-[checked]:border-[hsl(var(--primary))] data-[checked]:bg-[hsl(var(--primary))] data-[checked]:text-[hsl(var(--primary-foreground))] data-[indeterminate]:border-[hsl(var(--primary))] data-[indeterminate]:bg-[hsl(var(--primary))] data-[indeterminate]:text-[hsl(var(--primary-foreground))]",
  secondary:
    "data-[checked]:border-[hsl(var(--secondary-foreground))] data-[checked]:bg-[hsl(var(--secondary-foreground))] data-[checked]:text-background data-[indeterminate]:border-[hsl(var(--secondary-foreground))] data-[indeterminate]:bg-[hsl(var(--secondary-foreground))] data-[indeterminate]:text-background",
  success:
    "data-[checked]:border-[hsl(var(--success))] data-[checked]:bg-[hsl(var(--success))] data-[checked]:text-[hsl(var(--success-foreground))] data-[indeterminate]:border-[hsl(var(--success))] data-[indeterminate]:bg-[hsl(var(--success))] data-[indeterminate]:text-[hsl(var(--success-foreground))]",
  warning:
    "data-[checked]:border-[hsl(var(--warning))] data-[checked]:bg-[hsl(var(--warning))] data-[checked]:text-[hsl(var(--warning-foreground))] data-[indeterminate]:border-[hsl(var(--warning))] data-[indeterminate]:bg-[hsl(var(--warning))] data-[indeterminate]:text-[hsl(var(--warning-foreground))]",
  info: "data-[checked]:border-[hsl(var(--info))] data-[checked]:bg-[hsl(var(--info))] data-[checked]:text-[hsl(var(--info-foreground))] data-[indeterminate]:border-[hsl(var(--info))] data-[indeterminate]:bg-[hsl(var(--info))] data-[indeterminate]:text-[hsl(var(--info-foreground))]",
  danger:
    "data-[checked]:border-[hsl(var(--danger))] data-[checked]:bg-[hsl(var(--danger))] data-[checked]:text-[hsl(var(--danger-foreground))] data-[indeterminate]:border-[hsl(var(--danger))] data-[indeterminate]:bg-[hsl(var(--danger))] data-[indeterminate]:text-[hsl(var(--danger-foreground))]",
};

const CONTROL_SIZE_CLASSES: Record<CheckboxSize, string> = {
  sm: "size-4 [&_svg]:size-3",
  md: "size-[18px] [&_svg]:size-3.5",
  lg: "size-5 [&_svg]:size-4",
};

const RADIUS_CLASSES: Record<CheckboxRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export interface CheckboxProps {
  id?: string;
  name?: string;
  value?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  label?: JSX.Element;
  description?: JSX.Element;
  children?: JSX.Element;
  color?: CheckboxColor;
  size?: CheckboxSize;
  radius?: CheckboxRadius;
  lineThrough?: boolean;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  class?: string;
  classNames?: CheckboxClassNames;
}

export function Checkbox(props: CheckboxProps) {
  const group = useContext(CheckboxGroupContext);
  const [local, others] = splitProps(props, [
    "value",
    "checked",
    "defaultChecked",
    "indeterminate",
    "onChange",
    "disabled",
    "label",
    "description",
    "children",
    "color",
    "size",
    "radius",
    "lineThrough",
    "isRequired",
    "isInvalid",
    "errorMessage",
    "class",
    "classNames",
  ]);

  const inGroup = () => Boolean(group && local.value !== undefined);
  const color = () => local.color ?? group?.color() ?? "primary";
  const size = () => local.size ?? group?.size() ?? "md";
  const radius = () => local.radius ?? group?.radius() ?? "lg";
  const isDisabled = () => local.disabled ?? group?.isDisabled() ?? false;
  const isInvalid = () => Boolean(local.isInvalid ?? group?.isInvalid());
  const labelContent = () => local.label ?? local.children;
  const hasError = () => Boolean(local.isInvalid && local.errorMessage);

  const resolvedChecked = () => {
    if (inGroup()) {
      return group!.values().includes(local.value!);
    }
    return local.checked;
  };

  function handleChange(nextChecked: boolean) {
    if (inGroup()) {
      group!.toggleValue(local.value!, nextChecked);
    }
    local.onChange?.(nextChecked);
  }

  return (
    <CheckboxPrimitive.Root
      value={local.value}
      checked={resolvedChecked()}
      defaultChecked={inGroup() ? undefined : local.defaultChecked}
      indeterminate={local.indeterminate}
      onChange={handleChange}
      disabled={isDisabled()}
      required={local.isRequired}
      validationState={isInvalid() ? "invalid" : "valid"}
      class={cn("inline-flex flex-col gap-1", local.classNames?.base, local.class)}
      {...others}
    >
      <div class="inline-flex items-start gap-2.5">
        <CheckboxPrimitive.Input class="peer sr-only" />
        <CheckboxPrimitive.Control
          class={cn(
            "mt-0.5 inline-flex shrink-0 cursor-pointer items-center justify-center border border-input bg-card transition-all duration-150 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[hsl(var(--ring)/0.4)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
            CONTROL_SIZE_CLASSES[size()],
            RADIUS_CLASSES[radius()],
            COLOR_CHECKED_CLASSES[color()],
            isInvalid() &&
              "border-destructive data-[checked]:border-[hsl(var(--danger))] data-[checked]:bg-[hsl(var(--danger))]",
            local.classNames?.control,
          )}
        >
          <CheckboxPrimitive.Indicator
            class={cn(
              "inline-flex items-center justify-center",
              local.classNames?.indicator,
            )}
          >
            {local.indeterminate ? <Minus stroke-width={2.75} /> : <Check stroke-width={2.75} />}
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Control>

        <Show when={labelContent() !== undefined || local.description !== undefined}>
          <div class="flex flex-col gap-0.5">
            <Show when={labelContent() !== undefined}>
              <CheckboxPrimitive.Label
                class={cn(
                  "cursor-pointer select-none text-sm font-medium leading-snug text-foreground transition-colors data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60",
                  local.lineThrough &&
                    "data-[checked]:text-muted-foreground data-[checked]:line-through",
                  isInvalid() && "text-destructive",
                  local.classNames?.label,
                )}
              >
                {labelContent()}
                <Show when={local.isRequired}>
                  <span class="ml-0.5 text-destructive" aria-hidden="true">
                    *
                  </span>
                </Show>
              </CheckboxPrimitive.Label>
            </Show>

            <Show when={local.description !== undefined}>
              <CheckboxPrimitive.Description
                class={cn(
                  "text-xs leading-relaxed text-muted-foreground",
                  local.classNames?.description,
                )}
              >
                {local.description}
              </CheckboxPrimitive.Description>
            </Show>
          </div>
        </Show>
      </div>

      <Show when={hasError()}>
        <CheckboxPrimitive.ErrorMessage
          class={cn("text-xs text-destructive", local.classNames?.errorMessage)}
        >
          {local.errorMessage}
        </CheckboxPrimitive.ErrorMessage>
      </Show>
    </CheckboxPrimitive.Root>
  );
}

export interface CheckboxGroupProps {
  label?: JSX.Element;
  description?: JSX.Element;
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  options?: CheckboxGroupOption[];
  orientation?: CheckboxGroupOrientation;
  color?: CheckboxColor;
  size?: CheckboxSize;
  radius?: CheckboxRadius;
  isRequired?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  class?: string;
  classNames?: CheckboxGroupClassNames;
  children?: JSX.Element;
}

export function CheckboxGroup(props: CheckboxGroupProps) {
  const [internalValues, setInternalValues] = createSignal<string[]>(
    props.defaultValue ?? [],
  );

  const isControlled = () => props.value !== undefined;
  const currentValues = () =>
    isControlled() ? (props.value ?? []) : internalValues();

  const hasError = () => Boolean(props.isInvalid && props.errorMessage);
  const orientation = () => props.orientation ?? "vertical";

  function toggleValue(val: string, checked: boolean) {
    const prev = currentValues();
    const next = checked
      ? Array.from(new Set([...prev, val]))
      : prev.filter((item) => item !== val);

    if (!isControlled()) {
      setInternalValues(next);
    }
    props.onChange?.(next);
  }

  const contextValue: CheckboxGroupContextValue = {
    values: currentValues,
    toggleValue,
    color: () => props.color,
    size: () => props.size,
    radius: () => props.radius,
    isDisabled: () => props.isDisabled,
    isInvalid: () => props.isInvalid,
  };

  return (
    <CheckboxGroupContext.Provider value={contextValue}>
      <div
        role="group"
        aria-invalid={props.isInvalid ? "true" : undefined}
        class={cn("flex flex-col gap-2", props.classNames?.base, props.class)}
      >
        <Show when={props.label !== undefined}>
          <span
            class={cn(
              "text-sm font-medium leading-none tracking-[-0.01em] text-foreground",
              props.isInvalid && "text-destructive",
              props.classNames?.label,
            )}
          >
            {props.label}
            <Show when={props.isRequired}>
              <span class="ml-0.5 text-destructive" aria-hidden="true">
                *
              </span>
            </Show>
          </span>
        </Show>

        <div
          class={cn(
            "flex gap-3",
            orientation() === "horizontal" ? "flex-row flex-wrap" : "flex-col",
            props.classNames?.wrapper,
          )}
        >
          <Show when={props.options}>
            <For each={props.options}>
              {(opt) => (
                <Checkbox
                  value={opt.value}
                  label={opt.label}
                  description={opt.description}
                  disabled={opt.disabled}
                />
              )}
            </For>
          </Show>
          {props.children}
        </div>

        <Show when={props.description !== undefined && !hasError()}>
          <p
            class={cn(
              "text-xs text-muted-foreground",
              props.classNames?.description,
            )}
          >
            {props.description}
          </p>
        </Show>

        <Show when={hasError()}>
          <p
            role="alert"
            class={cn("text-xs text-destructive", props.classNames?.errorMessage)}
          >
            {props.errorMessage}
          </p>
        </Show>
      </div>
    </CheckboxGroupContext.Provider>
  );
}
