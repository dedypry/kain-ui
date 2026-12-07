import type { JSX } from "solid-js";
import {
  createEffect,
  createSignal,
  onCleanup,
  Show,
  splitProps,
} from "solid-js";
import { Loader2 } from "lucide-solid";
import { Input, type InputClassNames, type InputProps } from "./input";

export type InputNumberClassNames = InputClassNames;

export type InputNumberProps = Omit<
  InputProps,
  "value" | "defaultValue" | "onChange" | "onInput" | "type"
> & {
  value?: number | null;
  defaultValue?: number;
  /** Emits the parsed numeric value (e.g. 1000 when display is "1.000"). */
  onChange?: (value: number) => void;
  /** Thousands separator character. Defaults to "." (IDR format). */
  thousandSeparator?: string;
  /** Decimal separator character. Defaults to "," (IDR format). */
  decimalSeparator?: string;
  /** Allow decimal values (e.g. 1.000,50). Defaults to false. */
  allowDecimal?: boolean;
  /** Maximum number of decimal places when allowDecimal is true. */
  decimalScale?: number;
  /** Allow negative numbers. Defaults to false. */
  allowNegative?: boolean;
  /** Minimum allowed value (applied on blur). */
  min?: number;
  /** Maximum allowed value (applied on blur). */
  max?: number;
  /** Debounce delay in milliseconds before firing onChange. Defaults to 0ms (immediate). */
  debounce?: number;
  /** Shows a subtle spinner while waiting for debounce to flush. */
  showPendingIndicator?: boolean;
};

function formatIntegerPart(digits: string, thousandSep: string): string {
  const cleaned = digits.replace(/^0+(?=\d)/, "");
  return cleaned.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSep);
}

function formatNumericValue(
  num: number | null | undefined,
  thousandSep: string,
  decimalSep: string,
  allowDecimal: boolean,
  decimalScale?: number,
): string {
  if (num === null || num === undefined || Number.isNaN(num)) return "";
  const isNeg = num < 0;
  const abs = Math.abs(num);

  if (!allowDecimal) {
    const intStr = Math.trunc(abs).toString();
    return `${isNeg ? "-" : ""}${formatIntegerPart(intStr, thousandSep)}`;
  }

  const fixed =
    decimalScale !== undefined ? abs.toFixed(decimalScale) : abs.toString();
  const [intPart = "0", decPart] = fixed.split(".");
  const formattedInt = formatIntegerPart(intPart, thousandSep);
  if (decPart !== undefined) {
    const trimmedDec =
      decimalScale !== undefined ? decPart.replace(/0+$/, "") : decPart;
    if (trimmedDec.length > 0) {
      return `${isNeg ? "-" : ""}${formattedInt}${decimalSep}${trimmedDec}`;
    }
  }
  return `${isNeg ? "-" : ""}${formattedInt}`;
}

export function InputNumber(props: InputNumberProps) {
  const [local, others] = splitProps(props, [
    "value",
    "defaultValue",
    "onChange",
    "thousandSeparator",
    "decimalSeparator",
    "allowDecimal",
    "decimalScale",
    "allowNegative",
    "min",
    "max",
    "debounce",
    "showPendingIndicator",
    "endContent",
    "onBlur",
    "inputMode",
  ]);

  const thousandSep = () => local.thousandSeparator ?? ".";
  const decimalSep = () => local.decimalSeparator ?? ",";
  const allowDecimal = () => Boolean(local.allowDecimal);
  const allowNegative = () => Boolean(local.allowNegative);

  const [displayValue, setDisplayValue] = createSignal(
    formatNumericValue(
      local.value ?? local.defaultValue,
      thousandSep(),
      decimalSep(),
      allowDecimal(),
      local.decimalScale,
    ),
  );
  const [pending, setPending] = createSignal(false);

  let lastEmitted: number | null = local.value ?? local.defaultValue ?? null;
  let timer: ReturnType<typeof setTimeout> | undefined;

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

  function emitChange(numeric: number, immediate = false) {
    const delay = Math.max(0, local.debounce ?? 0);
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }

    if (immediate || delay === 0) {
      setPending(false);
      lastEmitted = numeric;
      local.onChange?.(numeric);
      return;
    }

    setPending(true);
    timer = setTimeout(() => {
      timer = undefined;
      setPending(false);
      lastEmitted = numeric;
      local.onChange?.(numeric);
    }, delay);
  }

  createEffect(() => {
    if (local.value !== undefined) {
      if (local.value !== lastEmitted) {
        lastEmitted = local.value;
        setDisplayValue(
          formatNumericValue(
            local.value,
            thousandSep(),
            decimalSep(),
            allowDecimal(),
            local.decimalScale,
          ),
        );
      }
    }
  });

  function parseAndFormatRaw(raw: string): { formatted: string; numeric: number } {
    const tSep = thousandSep();
    const dSep = decimalSep();

    let working = raw.trim();
    const isNeg = allowNegative() && working.startsWith("-");
    if (isNeg) {
      working = working.slice(1);
    }

    if (tSep) {
      working = working.split(tSep).join("");
    }

    if (!allowDecimal()) {
      const digits = working.replace(/\D/g, "");
      if (!digits) {
        return { formatted: isNeg ? "-" : "", numeric: 0 };
      }
      const formatted = `${isNeg ? "-" : ""}${formatIntegerPart(digits, tSep)}`;
      const parsed = Number(`${isNeg ? "-" : ""}${digits}`);
      return { formatted, numeric: Number.isNaN(parsed) ? 0 : parsed };
    }

    const decIdx = working.indexOf(dSep);
    const hasTrailingSep = decIdx !== -1;
    const rawInt = (hasTrailingSep ? working.slice(0, decIdx) : working).replace(
      /\D/g,
      "",
    );
    let rawDec = hasTrailingSep
      ? working.slice(decIdx + dSep.length).replace(/\D/g, "")
      : "";

    if (local.decimalScale !== undefined) {
      rawDec = rawDec.slice(0, local.decimalScale);
    }

    if (!rawInt && !rawDec) {
      return { formatted: isNeg ? "-" : "", numeric: 0 };
    }

    const intFormatted = formatIntegerPart(rawInt || "0", tSep);
    const formatted = hasTrailingSep
      ? `${isNeg ? "-" : ""}${intFormatted}${dSep}${rawDec}`
      : `${isNeg ? "-" : ""}${intFormatted}`;

    const parsed = Number(
      `${isNeg ? "-" : ""}${rawInt || "0"}${rawDec ? `.${rawDec}` : ""}`,
    );
    return { formatted, numeric: Number.isNaN(parsed) ? 0 : parsed };
  }

  function handleInput(e: InputEvent & { currentTarget: HTMLInputElement }) {
    const inputEl = e.currentTarget;
    const raw = inputEl.value;
    const { formatted, numeric } = parseAndFormatRaw(raw);

    setDisplayValue(formatted);
    if (inputEl.value !== formatted) {
      inputEl.value = formatted;
    }

    emitChange(numeric);
  }

  const handleBlur: JSX.FocusEventHandler<HTMLInputElement, FocusEvent> = (e) => {
    const currentText = displayValue();
    if (currentText !== "" && currentText !== "-") {
      const { numeric } = parseAndFormatRaw(currentText);
      let clamped = numeric;
      if (local.min !== undefined && clamped < local.min) clamped = local.min;
      if (local.max !== undefined && clamped > local.max) clamped = local.max;

      const nextFormatted = formatNumericValue(
        clamped,
        thousandSep(),
        decimalSep(),
        allowDecimal(),
        local.decimalScale,
      );
      setDisplayValue(nextFormatted);
      if (pending() || clamped !== lastEmitted) {
        emitChange(clamped, true);
      }
    } else if (pending()) {
      emitChange(0, true);
    }

    if (typeof local.onBlur === "function") {
      local.onBlur(e);
    } else if (Array.isArray(local.onBlur)) {
      local.onBlur[0](local.onBlur[1], e);
    }
  };

  const resolvedEndContent = () => {
    const showSpinner = Boolean(local.showPendingIndicator && pending());
    if (!showSpinner && local.endContent === undefined) return undefined;
    return (
      <span class="inline-flex items-center gap-1.5">
        <Show when={showSpinner}>
          <Loader2 class="size-3.5 animate-spin text-muted-foreground" />
        </Show>
        {local.endContent}
      </span>
    );
  };

  return (
    <Input
      type="text"
      inputMode={local.inputMode ?? (allowDecimal() ? "decimal" : "numeric")}
      value={displayValue()}
      onInput={handleInput}
      onBlur={handleBlur}
      endContent={resolvedEndContent()}
      {...others}
    />
  );
}
