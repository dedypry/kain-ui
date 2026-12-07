import type { JSX } from "solid-js";
import { createMemo, createUniqueId, For, Show } from "solid-js";
import * as SelectPrimitive from "@kobalte/core/select";
import { Check, ChevronDown, X } from "lucide-solid";
import { cn } from "../lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectClassNames {
  base?: string;
  label?: string;
  trigger?: string;
  value?: string;
  chip?: string;
  startContent?: string;
  endContent?: string;
  selectorIcon?: string;
  content?: string;
  listbox?: string;
  item?: string;
  errorMessage?: string;
}

interface SelectBaseProps {
  id?: string;
  name?: string;
  options: SelectOption[];
  placeholder?: string;
  label?: JSX.Element;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  disabled?: boolean;
  startContent?: JSX.Element;
  endContent?: JSX.Element;
  class?: string;
  classNames?: SelectClassNames;
}

export type SelectSingleProps = SelectBaseProps & {
  multiple?: false;
  value?: string | null;
  defaultValue?: string;
  onChange?: (value: string | null) => void;
};

export type SelectMultipleProps = SelectBaseProps & {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
};

export type SelectProps = SelectSingleProps | SelectMultipleProps;

export function Select(props: SelectProps) {
  const generatedId = createUniqueId();
  const controlId = () => props.id ?? generatedId;
  const hasError = () => Boolean(props.isInvalid && props.errorMessage);

  const renderItem = (itemProps: SelectPrimitive.SelectRootItemComponentProps<SelectOption>) => (
    <SelectPrimitive.Item
      item={itemProps.item}
      class={cn(
        "relative flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm text-popover-foreground outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        props.classNames?.item,
      )}
    >
      <div class="flex min-w-0 flex-col">
        <SelectPrimitive.ItemLabel class="truncate font-medium">
          {itemProps.item.rawValue.label}
        </SelectPrimitive.ItemLabel>
        <Show when={itemProps.item.rawValue.description}>
          <span class="truncate text-xs text-muted-foreground">
            {itemProps.item.rawValue.description}
          </span>
        </Show>
      </div>
      <SelectPrimitive.ItemIndicator class="inline-flex shrink-0 items-center text-[hsl(var(--primary))]">
        <Check class="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );

  const renderLabel = () => (
    <Show when={props.label !== undefined}>
      <SelectPrimitive.Label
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
      </SelectPrimitive.Label>
    </Show>
  );

  const renderErrorAndPortal = () => (
    <>
      <Show when={hasError()}>
        <SelectPrimitive.ErrorMessage
          class={cn("text-xs text-destructive", props.classNames?.errorMessage)}
        >
          {props.errorMessage}
        </SelectPrimitive.ErrorMessage>
      </Show>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          class={cn(
            "z-50 overflow-hidden rounded-lg border border-border/90 bg-popover p-1 text-popover-foreground shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] focus:outline-none",
            props.classNames?.content,
          )}
        >
          <SelectPrimitive.Listbox
            class={cn(
              "max-h-60 overflow-y-auto focus:outline-none",
              props.classNames?.listbox,
            )}
          />
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </>
  );

  if (props.multiple) {
    const multiProps = props as SelectMultipleProps;

    const selectedOptions = createMemo<SelectOption[]>(() => {
      if (!multiProps.value) return [];
      const set = new Set(multiProps.value);
      return props.options.filter((opt) => set.has(opt.value));
    });

    const defaultSelectedOptions = createMemo<SelectOption[] | undefined>(() => {
      if (!multiProps.defaultValue) return undefined;
      const set = new Set(multiProps.defaultValue);
      return props.options.filter((opt) => set.has(opt.value));
    });

    const isControlled = () => multiProps.value !== undefined;

    return (
      <SelectPrimitive.Root<SelectOption>
        multiple
        id={controlId()}
        name={props.name}
        options={props.options}
        optionValue="value"
        optionTextValue="label"
        optionDisabled="disabled"
        value={isControlled() ? selectedOptions() : undefined}
        defaultValue={!isControlled() ? defaultSelectedOptions() : undefined}
        onChange={(opts) =>
          multiProps.onChange?.(opts.map((opt) => opt.value))
        }
        placeholder={props.placeholder ?? "Select options"}
        required={props.isRequired}
        disabled={props.disabled}
        validationState={props.isInvalid ? "invalid" : "valid"}
        gutter={6}
        sameWidth
        itemComponent={renderItem}
        class={cn("flex w-full flex-col space-y-1.5", props.classNames?.base)}
      >
        {renderLabel()}
        <SelectPrimitive.HiddenSelect />

        <SelectPrimitive.Trigger
          aria-invalid={props.isInvalid ? "true" : undefined}
          class={cn(
            "flex min-h-9 w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-3 py-1.5 text-sm text-foreground transition-colors duration-150 focus-visible:border-foreground/50 focus-visible:outline-none focus-visible:ring-0 data-[expanded]:border-foreground/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
            props.isInvalid &&
              "border-destructive text-destructive focus-visible:border-destructive data-[expanded]:border-destructive",
            props.classNames?.trigger,
            props.class,
          )}
        >
          <div class="flex min-w-0 flex-1 items-center gap-2">
            <Show when={props.startContent !== undefined}>
              <span
                class={cn(
                  "flex shrink-0 items-center [&_svg]:size-4",
                  props.isInvalid ? "text-destructive" : "text-muted-foreground",
                  props.classNames?.startContent,
                )}
              >
                {props.startContent}
              </span>
            </Show>
            <SelectPrimitive.Value<SelectOption>
              class={cn(
                "flex min-w-0 flex-1 flex-wrap items-center gap-1.5 text-left data-[placeholder-shown]:text-muted-foreground/80",
                props.isInvalid &&
                  "text-destructive data-[placeholder-shown]:text-destructive/65",
                props.classNames?.value,
              )}
            >
              {(state) => (
                <For each={state.selectedOptions()}>
                  {(option) => (
                    <span
                      onPointerDown={(e) => e.stopPropagation()}
                      class={cn(
                        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
                        props.isInvalid
                          ? "bg-destructive/15 text-destructive"
                          : "bg-[hsl(var(--secondary)/0.75)] text-[hsl(var(--secondary-foreground))]",
                        props.classNames?.chip,
                      )}
                    >
                      <span class="truncate">{option.label}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${option.label}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          state.remove(option);
                        }}
                        class="inline-flex items-center justify-center rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none"
                      >
                        <X class="size-3" />
                      </button>
                    </span>
                  )}
                </For>
              )}
            </SelectPrimitive.Value>
          </div>

          <div class="flex shrink-0 items-center gap-1.5">
            <Show when={props.endContent !== undefined}>
              <span
                class={cn(
                  "flex shrink-0 items-center [&_svg]:size-4",
                  props.isInvalid ? "text-destructive" : "text-muted-foreground",
                  props.classNames?.endContent,
                )}
              >
                {props.endContent}
              </span>
            </Show>
            <SelectPrimitive.Icon
              class={cn(
                "shrink-0 transition-transform duration-150 data-[expanded]:rotate-180",
                props.isInvalid ? "text-destructive" : "text-muted-foreground",
                props.classNames?.selectorIcon,
              )}
            >
              <ChevronDown class="size-4" />
            </SelectPrimitive.Icon>
          </div>
        </SelectPrimitive.Trigger>

        {renderErrorAndPortal()}
      </SelectPrimitive.Root>
    );
  }

  const singleProps = props as SelectSingleProps;

  const selectedOption = createMemo<SelectOption | null>(() => {
    if (singleProps.value === undefined || singleProps.value === null) {
      return null;
    }
    return props.options.find((opt) => opt.value === singleProps.value) ?? null;
  });

  const defaultSelectedOption = createMemo<SelectOption | undefined>(() => {
    if (!singleProps.defaultValue) return undefined;
    return props.options.find((opt) => opt.value === singleProps.defaultValue);
  });

  const isControlled = () => singleProps.value !== undefined;

  return (
    <SelectPrimitive.Root<SelectOption>
      id={controlId()}
      name={props.name}
      options={props.options}
      optionValue="value"
      optionTextValue="label"
      optionDisabled="disabled"
      value={isControlled() ? selectedOption() : undefined}
      defaultValue={!isControlled() ? defaultSelectedOption() : undefined}
      onChange={(opt) => singleProps.onChange?.(opt ? opt.value : null)}
      placeholder={props.placeholder ?? "Select an option"}
      required={props.isRequired}
      disabled={props.disabled}
      validationState={props.isInvalid ? "invalid" : "valid"}
      gutter={6}
      sameWidth
      itemComponent={renderItem}
      class={cn("flex w-full flex-col space-y-1.5", props.classNames?.base)}
    >
      {renderLabel()}
      <SelectPrimitive.HiddenSelect />

      <SelectPrimitive.Trigger
        aria-invalid={props.isInvalid ? "true" : undefined}
        class={cn(
          "flex h-9 w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-3 text-sm text-foreground transition-colors duration-150 focus-visible:border-foreground/50 focus-visible:outline-none focus-visible:ring-0 data-[expanded]:border-foreground/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
          props.isInvalid &&
            "border-destructive text-destructive focus-visible:border-destructive data-[expanded]:border-destructive",
          props.classNames?.trigger,
          props.class,
        )}
      >
        <div class="flex min-w-0 flex-1 items-center gap-2">
          <Show when={props.startContent !== undefined}>
            <span
              class={cn(
                "flex shrink-0 items-center [&_svg]:size-4",
                props.isInvalid ? "text-destructive" : "text-muted-foreground",
                props.classNames?.startContent,
              )}
            >
              {props.startContent}
            </span>
          </Show>
          <SelectPrimitive.Value<SelectOption>
            class={cn(
              "truncate text-left data-[placeholder-shown]:text-muted-foreground/80",
              props.isInvalid &&
                "text-destructive data-[placeholder-shown]:text-destructive/65",
              props.classNames?.value,
            )}
          >
            {(state) => state.selectedOption().label}
          </SelectPrimitive.Value>
        </div>

        <div class="flex shrink-0 items-center gap-1.5">
          <Show when={props.endContent !== undefined}>
            <span
              class={cn(
                "flex shrink-0 items-center [&_svg]:size-4",
                props.isInvalid ? "text-destructive" : "text-muted-foreground",
                props.classNames?.endContent,
              )}
            >
              {props.endContent}
            </span>
          </Show>
          <SelectPrimitive.Icon
            class={cn(
              "shrink-0 transition-transform duration-150 data-[expanded]:rotate-180",
              props.isInvalid ? "text-destructive" : "text-muted-foreground",
              props.classNames?.selectorIcon,
            )}
          >
            <ChevronDown class="size-4" />
          </SelectPrimitive.Icon>
        </div>
      </SelectPrimitive.Trigger>

      {renderErrorAndPortal()}
    </SelectPrimitive.Root>
  );
}
