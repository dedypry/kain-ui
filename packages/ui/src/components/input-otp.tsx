import type { JSX } from "solid-js";
import { createSignal, createUniqueId, For, onMount, Show } from "solid-js";
import { cn } from "../lib/utils";

export type InputOtpSize = "sm" | "md" | "lg";
export type InputOtpRadius = "none" | "sm" | "md" | "lg" | "full";
export type InputOtpType = "numeric" | "alphanumeric";

export interface InputOtpClassNames {
  base?: string;
  label?: string;
  segmentWrapper?: string;
  segment?: string;
  separator?: string;
  description?: string;
  errorMessage?: string;
}

export interface InputOtpProps {
  id?: string;
  name?: string;
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  type?: InputOtpType;
  mask?: boolean;
  size?: InputOtpSize;
  radius?: InputOtpRadius;
  separatorAfter?: number;
  label?: JSX.Element;
  description?: JSX.Element;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  disabled?: boolean;
  autoFocus?: boolean;
  class?: string;
  classNames?: InputOtpClassNames;
}

const SIZE_CLASSES: Record<InputOtpSize, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
};

const RADIUS_CLASSES: Record<InputOtpRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

function sanitizeChars(raw: string, type: InputOtpType): string {
  if (type === "alphanumeric") {
    return raw.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  }
  return raw.replace(/\D/g, "");
}

export function InputOtp(props: InputOtpProps) {
  const generatedId = createUniqueId();
  const baseId = () => props.id ?? generatedId;
  const errorId = () => `${baseId()}-error`;

  const length = () => Math.max(1, props.length ?? 6);
  const inputType = () => props.type ?? "numeric";
  const size = () => props.size ?? "md";
  const radius = () => props.radius ?? "lg";

  const [internalValue, setInternalValue] = createSignal(
    sanitizeChars(props.defaultValue ?? "", inputType()).slice(0, length()),
  );

  const isControlled = () => props.value !== undefined;
  const currentValue = () =>
    sanitizeChars(
      isControlled() ? (props.value ?? "") : internalValue(),
      inputType(),
    ).slice(0, length());

  const hasError = () => Boolean(props.isInvalid && props.errorMessage);
  const inputRefs: Array<HTMLInputElement | undefined> = [];

  onMount(() => {
    if (props.autoFocus && !props.disabled) {
      inputRefs[0]?.focus();
    }
  });

  function commitValue(nextRaw: string) {
    const next = sanitizeChars(nextRaw, inputType()).slice(0, length());
    const prev = currentValue();
    if (!isControlled()) {
      setInternalValue(next);
    }
    props.onChange?.(next);
    if (next.length === length() && next !== prev) {
      props.onComplete?.(next);
    }
  }

  function focusIndex(idx: number) {
    const clamped = Math.max(0, Math.min(idx, length() - 1));
    inputRefs[clamped]?.focus();
    inputRefs[clamped]?.select();
  }

  function handleInput(index: number, rawVal: string) {
    const cleaned = sanitizeChars(rawVal, inputType());
    const chars = Array.from({ length: length() }, (_, i) => currentValue()[i] ?? "");

    if (cleaned.length === 0) {
      chars[index] = "";
      commitValue(chars.join(""));
      return;
    }

    // Handle multi-character input (e.g. mobile SMS autofill or fast typing)
    for (let offset = 0; offset < cleaned.length && index + offset < length(); offset++) {
      chars[index + offset] = cleaned[offset]!;
    }

    commitValue(chars.join(""));

    const nextFocus = Math.min(index + cleaned.length, length() - 1);
    focusIndex(nextFocus);
  }

  function handleKeyDown(index: number, e: KeyboardEvent) {
    if (e.key === "Backspace") {
      e.preventDefault();
      const chars = Array.from({ length: length() }, (_, i) => currentValue()[i] ?? "");
      if (chars[index]) {
        chars[index] = "";
        commitValue(chars.join(""));
      } else if (index > 0) {
        chars[index - 1] = "";
        commitValue(chars.join(""));
        focusIndex(index - 1);
      }
      return;
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      focusIndex(index - 1);
      return;
    }

    if (e.key === "ArrowRight" && index < length() - 1) {
      e.preventDefault();
      focusIndex(index + 1);
    }
  }

  function handlePaste(index: number, e: ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData?.getData("text") ?? "";
    const cleaned = sanitizeChars(pasted, inputType());
    if (!cleaned) return;

    const chars = Array.from({ length: length() }, (_, i) => currentValue()[i] ?? "");
    for (let offset = 0; offset < cleaned.length && index + offset < length(); offset++) {
      chars[index + offset] = cleaned[offset]!;
    }
    commitValue(chars.join(""));
    focusIndex(Math.min(index + cleaned.length, length() - 1));
  }

  const indices = () => Array.from({ length: length() }, (_, i) => i);

  return (
    <div
      class={cn("flex flex-col space-y-2", props.classNames?.base, props.class)}
    >
      <Show when={props.label !== undefined}>
        <label
          for={`${baseId()}-0`}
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
        </label>
      </Show>

      <Show when={props.name}>
        <input type="hidden" name={props.name} value={currentValue()} />
      </Show>

      <div
        role="group"
        aria-label={typeof props.label === "string" ? props.label : "One-time password"}
        class={cn(
          "inline-flex items-center gap-2",
          props.classNames?.segmentWrapper,
        )}
      >
        <For each={indices()}>
          {(index) => (
            <>
              <input
                ref={(el) => {
                  inputRefs[index] = el;
                }}
                id={`${baseId()}-${index}`}
                type={props.mask ? "password" : "text"}
                inputMode={inputType() === "numeric" ? "numeric" : "text"}
                autocomplete={index === 0 ? "one-time-code" : "off"}
                maxLength={length()}
                disabled={props.disabled}
                required={props.isRequired}
                aria-label={`Digit ${index + 1} of ${length()}`}
                aria-invalid={props.isInvalid ? "true" : undefined}
                aria-describedby={hasError() ? errorId() : undefined}
                value={currentValue()[index] ?? ""}
                onInput={(e) => handleInput(index, e.currentTarget.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={(e) => handlePaste(index, e)}
                onFocus={(e) => e.currentTarget.select()}
                class={cn(
                  "border border-input bg-card text-center font-mono font-semibold text-foreground transition-colors duration-150 focus-visible:border-foreground/60 focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
                  SIZE_CLASSES[size()],
                  RADIUS_CLASSES[radius()],
                  props.isInvalid &&
                    "border-destructive text-destructive focus-visible:border-destructive",
                  props.classNames?.segment,
                )}
              />
              <Show
                when={
                  props.separatorAfter !== undefined &&
                  index + 1 === props.separatorAfter &&
                  index + 1 < length()
                }
              >
                <span
                  aria-hidden="true"
                  class={cn(
                    "select-none text-sm font-medium text-muted-foreground",
                    props.isInvalid && "text-destructive",
                    props.classNames?.separator,
                  )}
                >
                  -
                </span>
              </Show>
            </>
          )}
        </For>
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
          id={errorId()}
          role="alert"
          class={cn("text-xs text-destructive", props.classNames?.errorMessage)}
        >
          {props.errorMessage}
        </p>
      </Show>
    </div>
  );
}
