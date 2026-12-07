import {
  createEffect,
  createSignal,
  onCleanup,
  Show,
  splitProps,
} from "solid-js";
import { Loader2, X } from "lucide-solid";
import { Input, type InputProps } from "./input";

export type InputDebounceProps = Omit<InputProps, "onInput" | "value"> & {
  value?: string;
  defaultValue?: string;
  /** Debounce delay in milliseconds. Defaults to 1000ms. */
  debounce?: number;
  /** Called after the user stops typing for `debounce` ms. */
  onDebounce?: (value: string) => void;
  /** Called immediately on every keystroke. */
  onImmediateChange?: (value: string) => void;
  /** Shows a subtle spinner while waiting for debounce to flush. */
  showPendingIndicator?: boolean;
  /** Shows a clear (X) button when the input has a value. */
  isClearable?: boolean;
};

export function InputDebounce(props: InputDebounceProps) {
  const [local, others] = splitProps(props, [
    "value",
    "defaultValue",
    "debounce",
    "onDebounce",
    "onImmediateChange",
    "showPendingIndicator",
    "isClearable",
    "endContent",
    "disabled",
  ]);

  const [innerValue, setInnerValue] = createSignal(
    local.value ?? local.defaultValue ?? "",
  );
  const [pending, setPending] = createSignal(false);

  let timer: ReturnType<typeof setTimeout> | undefined;

  createEffect(() => {
    if (local.value !== undefined) {
      setInnerValue(local.value);
    }
  });

  function clearPendingTimer() {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }
    setPending(false);
  }

  onCleanup(() => {
    clearPendingTimer();
  });

  function handleInput(nextValue: string) {
    setInnerValue(nextValue);
    local.onImmediateChange?.(nextValue);

    const delay = Math.max(0, local.debounce ?? 1000);
    if (timer !== undefined) {
      clearTimeout(timer);
    }

    if (delay === 0) {
      setPending(false);
      local.onDebounce?.(nextValue);
      return;
    }

    setPending(true);
    timer = setTimeout(() => {
      timer = undefined;
      setPending(false);
      local.onDebounce?.(nextValue);
    }, delay);
  }

  function handleClear() {
    clearPendingTimer();
    setInnerValue("");
    local.onImmediateChange?.("");
    local.onDebounce?.("");
  }

  const resolvedEndContent = () => {
    const showSpinner = Boolean(local.showPendingIndicator && pending());
    const showClear = Boolean(
      local.isClearable && innerValue().length > 0 && !local.disabled,
    );

    if (!showSpinner && !showClear && local.endContent === undefined) {
      return undefined;
    }

    return (
      <span class="inline-flex items-center gap-1.5">
        <Show when={showSpinner}>
          <Loader2 class="size-3.5 animate-spin text-muted-foreground" />
        </Show>
        <Show when={showClear}>
          <button
            type="button"
            aria-label="Clear input"
            onClick={handleClear}
            class="inline-flex items-center justify-center rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none"
          >
            <X class="size-3.5" />
          </button>
        </Show>
        {local.endContent}
      </span>
    );
  };

  return (
    <Input
      value={innerValue()}
      disabled={local.disabled}
      onInput={(e) => handleInput(e.currentTarget.value)}
      endContent={resolvedEndContent()}
      {...others}
    />
  );
}
