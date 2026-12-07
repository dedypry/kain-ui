import type { JSX } from "solid-js";
import { createMemo, createUniqueId, For, Show } from "solid-js";
import * as ComboboxPrimitive from "@kobalte/core/combobox";
import { Check, ChevronDown, X } from "lucide-solid";
import { cn } from "../lib/utils";

export interface AutocompleteOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface AutocompleteClassNames {
  base?: string;
  label?: string;
  inputWrapper?: string;
  input?: string;
  chip?: string;
  startContent?: string;
  endContent?: string;
  clearButton?: string;
  selectorIcon?: string;
  content?: string;
  listbox?: string;
  item?: string;
  errorMessage?: string;
}

interface AutocompleteBaseProps {
  id?: string;
  name?: string;
  options: AutocompleteOption[];
  onInputChange?: (inputValue: string) => void;
  placeholder?: string;
  emptyMessage?: string;
  label?: JSX.Element;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  isClearable?: boolean;
  disabled?: boolean;
  startContent?: JSX.Element;
  endContent?: JSX.Element;
  class?: string;
  classNames?: AutocompleteClassNames;
}

export type AutocompleteSingleProps = AutocompleteBaseProps & {
  multiple?: false;
  value?: string | null;
  defaultValue?: string;
  onChange?: (value: string | null) => void;
};

export type AutocompleteMultipleProps = AutocompleteBaseProps & {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
};

export type AutocompleteProps =
  | AutocompleteSingleProps
  | AutocompleteMultipleProps;

export function Autocomplete(props: AutocompleteProps) {
  const generatedId = createUniqueId();
  const controlId = () => props.id ?? generatedId;
  const hasError = () => Boolean(props.isInvalid && props.errorMessage);
  const canClear = () => props.isClearable !== false;

  const filterOption = (option: AutocompleteOption, inputValue: string) => {
    const q = inputValue.trim().toLowerCase();
    if (!q) return true;
    return (
      option.label.toLowerCase().includes(q) ||
      (option.description?.toLowerCase().includes(q) ?? false)
    );
  };

  const renderItem = (
    itemProps: ComboboxPrimitive.ComboboxRootItemComponentProps<AutocompleteOption>,
  ) => (
    <ComboboxPrimitive.Item
      item={itemProps.item}
      class={cn(
        "relative flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-md px-2.5 py-2 text-sm text-popover-foreground outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        props.classNames?.item,
      )}
    >
      <div class="flex min-w-0 flex-col">
        <ComboboxPrimitive.ItemLabel class="truncate font-medium">
          {itemProps.item.rawValue.label}
        </ComboboxPrimitive.ItemLabel>
        <Show when={itemProps.item.rawValue.description}>
          <span class="truncate text-xs text-muted-foreground">
            {itemProps.item.rawValue.description}
          </span>
        </Show>
      </div>
      <ComboboxPrimitive.ItemIndicator class="inline-flex shrink-0 items-center text-[hsl(var(--primary))]">
        <Check class="size-4" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );

  const renderLabel = () => (
    <Show when={props.label !== undefined}>
      <ComboboxPrimitive.Label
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
      </ComboboxPrimitive.Label>
    </Show>
  );

  const renderErrorAndPortal = () => (
    <>
      <Show when={hasError()}>
        <ComboboxPrimitive.ErrorMessage
          class={cn("text-xs text-destructive", props.classNames?.errorMessage)}
        >
          {props.errorMessage}
        </ComboboxPrimitive.ErrorMessage>
      </Show>

      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Content
          class={cn(
            "z-50 overflow-hidden rounded-lg border border-border/90 bg-popover p-1 text-popover-foreground shadow-[0_12px_32px_-8px_rgba(15,23,42,0.16)] focus:outline-none",
            props.classNames?.content,
          )}
        >
          <ComboboxPrimitive.Listbox
            class={cn(
              "max-h-60 overflow-y-auto focus:outline-none",
              props.classNames?.listbox,
            )}
          />
          <Show when={props.emptyMessage !== ""}>
            <div class="hidden px-3 py-4 text-center text-xs text-muted-foreground [[data-empty]_&]:block">
              {props.emptyMessage ?? "No results found."}
            </div>
          </Show>
        </ComboboxPrimitive.Content>
      </ComboboxPrimitive.Portal>
    </>
  );

  if (props.multiple) {
    const multiProps = props as AutocompleteMultipleProps;

    const selectedOptions = createMemo<AutocompleteOption[]>(() => {
      if (!multiProps.value) return [];
      const set = new Set(multiProps.value);
      return props.options.filter((opt) => set.has(opt.value));
    });

    const defaultSelectedOptions = createMemo<AutocompleteOption[] | undefined>(
      () => {
        if (!multiProps.defaultValue) return undefined;
        const set = new Set(multiProps.defaultValue);
        return props.options.filter((opt) => set.has(opt.value));
      },
    );

    const isControlled = () => multiProps.value !== undefined;

    return (
      <ComboboxPrimitive.Root<AutocompleteOption>
        multiple
        id={controlId()}
        name={props.name}
        options={props.options}
        optionValue="value"
        optionTextValue="label"
        optionLabel="label"
        optionDisabled="disabled"
        value={isControlled() ? selectedOptions() : undefined}
        defaultValue={!isControlled() ? defaultSelectedOptions() : undefined}
        onChange={(opts) =>
          multiProps.onChange?.(opts.map((opt) => opt.value))
        }
        onInputChange={(val) => props.onInputChange?.(val)}
        placeholder={props.placeholder ?? "Search..."}
        required={props.isRequired}
        disabled={props.disabled}
        validationState={props.isInvalid ? "invalid" : "valid"}
        defaultFilter={filterOption}
        gutter={6}
        sameWidth
        itemComponent={renderItem}
        class={cn("flex w-full flex-col space-y-1.5", props.classNames?.base)}
      >
        {renderLabel()}
        <ComboboxPrimitive.HiddenSelect />

        <ComboboxPrimitive.Control<AutocompleteOption>
          class={cn(
            "flex min-h-9 w-full items-center gap-2 rounded-lg border border-input bg-card px-3 py-1.5 text-sm text-foreground transition-colors duration-150 focus-within:border-foreground/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
            props.isInvalid &&
              "border-destructive text-destructive focus-within:border-destructive",
            props.classNames?.inputWrapper,
            props.class,
          )}
        >
          {(state) => (
            <>
              <Show when={props.startContent !== undefined}>
                <span
                  class={cn(
                    "flex shrink-0 items-center [&_svg]:size-4",
                    props.isInvalid
                      ? "text-destructive"
                      : "text-muted-foreground",
                    props.classNames?.startContent,
                  )}
                >
                  {props.startContent}
                </span>
              </Show>

              <div class="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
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

                <ComboboxPrimitive.Input
                  aria-invalid={props.isInvalid ? "true" : undefined}
                  class={cn(
                    "min-w-[80px] flex-1 bg-transparent py-0.5 text-sm text-foreground outline-none ring-0 placeholder:text-muted-foreground/80 disabled:cursor-not-allowed",
                    props.isInvalid &&
                      "text-destructive placeholder:text-destructive/60",
                    props.classNames?.input,
                  )}
                />
              </div>

              <Show
                when={
                  canClear() &&
                  state.selectedOptions().length > 0 &&
                  !props.disabled
                }
              >
                <button
                  type="button"
                  aria-label="Clear all selections"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => state.clear()}
                  class={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-sm p-0.5 transition-colors hover:bg-accent",
                    props.isInvalid
                      ? "text-destructive"
                      : "text-muted-foreground hover:text-foreground",
                    props.classNames?.clearButton,
                  )}
                >
                  <X class="size-3.5" />
                </button>
              </Show>

              <Show when={props.endContent !== undefined}>
                <span
                  class={cn(
                    "flex shrink-0 items-center [&_svg]:size-4",
                    props.isInvalid
                      ? "text-destructive"
                      : "text-muted-foreground",
                    props.classNames?.endContent,
                  )}
                >
                  {props.endContent}
                </span>
              </Show>

              <ComboboxPrimitive.Trigger
                aria-label="Toggle options"
                class={cn(
                  "inline-flex shrink-0 items-center justify-center focus:outline-none",
                  props.isInvalid ? "text-destructive" : "text-muted-foreground",
                  props.classNames?.selectorIcon,
                )}
              >
                <ComboboxPrimitive.Icon class="transition-transform duration-150 data-[expanded]:rotate-180">
                  <ChevronDown class="size-4" />
                </ComboboxPrimitive.Icon>
              </ComboboxPrimitive.Trigger>
            </>
          )}
        </ComboboxPrimitive.Control>

        {renderErrorAndPortal()}
      </ComboboxPrimitive.Root>
    );
  }

  const singleProps = props as AutocompleteSingleProps;

  const selectedOption = createMemo<AutocompleteOption | null>(() => {
    if (singleProps.value === undefined || singleProps.value === null) {
      return null;
    }
    return props.options.find((opt) => opt.value === singleProps.value) ?? null;
  });

  const defaultSelectedOption = createMemo<AutocompleteOption | undefined>(
    () => {
      if (!singleProps.defaultValue) return undefined;
      return props.options.find(
        (opt) => opt.value === singleProps.defaultValue,
      );
    },
  );

  const isControlled = () => singleProps.value !== undefined;

  return (
    <ComboboxPrimitive.Root<AutocompleteOption>
      id={controlId()}
      name={props.name}
      options={props.options}
      optionValue="value"
      optionTextValue="label"
      optionLabel="label"
      optionDisabled="disabled"
      value={isControlled() ? selectedOption() : undefined}
      defaultValue={!isControlled() ? defaultSelectedOption() : undefined}
      onChange={(opt) => singleProps.onChange?.(opt ? opt.value : null)}
      onInputChange={(val) => props.onInputChange?.(val)}
      placeholder={props.placeholder ?? "Search..."}
      required={props.isRequired}
      disabled={props.disabled}
      validationState={props.isInvalid ? "invalid" : "valid"}
      defaultFilter={filterOption}
      gutter={6}
      sameWidth
      itemComponent={renderItem}
      class={cn("flex w-full flex-col space-y-1.5", props.classNames?.base)}
    >
      {renderLabel()}
      <ComboboxPrimitive.HiddenSelect />

      <ComboboxPrimitive.Control<AutocompleteOption>
        class={cn(
          "flex h-9 w-full items-center gap-2 rounded-lg border border-input bg-card px-3 text-sm text-foreground transition-colors duration-150 focus-within:border-foreground/50 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
          props.isInvalid &&
            "border-destructive text-destructive focus-within:border-destructive",
          props.classNames?.inputWrapper,
          props.class,
        )}
      >
        {(state) => (
          <>
            <Show when={props.startContent !== undefined}>
              <span
                class={cn(
                  "flex shrink-0 items-center [&_svg]:size-4",
                  props.isInvalid
                    ? "text-destructive"
                    : "text-muted-foreground",
                  props.classNames?.startContent,
                )}
              >
                {props.startContent}
              </span>
            </Show>

            <ComboboxPrimitive.Input
              aria-invalid={props.isInvalid ? "true" : undefined}
              class={cn(
                "h-full w-full min-w-0 bg-transparent py-2 text-sm text-foreground outline-none ring-0 placeholder:text-muted-foreground/80 disabled:cursor-not-allowed",
                props.isInvalid &&
                  "text-destructive placeholder:text-destructive/60",
                props.classNames?.input,
              )}
            />

            <Show
              when={
                canClear() &&
                state.selectedOptions().length > 0 &&
                !props.disabled
              }
            >
              <button
                type="button"
                aria-label="Clear selection"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => state.clear()}
                class={cn(
                  "inline-flex shrink-0 items-center justify-center rounded-sm p-0.5 transition-colors hover:bg-accent",
                  props.isInvalid
                    ? "text-destructive"
                    : "text-muted-foreground hover:text-foreground",
                  props.classNames?.clearButton,
                )}
              >
                <X class="size-3.5" />
              </button>
            </Show>

            <Show when={props.endContent !== undefined}>
              <span
                class={cn(
                  "flex shrink-0 items-center [&_svg]:size-4",
                  props.isInvalid
                    ? "text-destructive"
                    : "text-muted-foreground",
                  props.classNames?.endContent,
                )}
              >
                {props.endContent}
              </span>
            </Show>

            <ComboboxPrimitive.Trigger
              aria-label="Toggle options"
              class={cn(
                "inline-flex shrink-0 items-center justify-center focus:outline-none",
                props.isInvalid ? "text-destructive" : "text-muted-foreground",
                props.classNames?.selectorIcon,
              )}
            >
              <ComboboxPrimitive.Icon class="transition-transform duration-150 data-[expanded]:rotate-180">
                <ChevronDown class="size-4" />
              </ComboboxPrimitive.Icon>
            </ComboboxPrimitive.Trigger>
          </>
        )}
      </ComboboxPrimitive.Control>

      {renderErrorAndPortal()}
    </ComboboxPrimitive.Root>
  );
}
