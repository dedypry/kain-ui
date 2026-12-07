import type { JSX } from "solid-js";
import { createEffect, createSignal, splitProps } from "solid-js";
import { Input, type InputProps } from "./input";

export interface MaskResult {
  masked: string;
  unmasked: string;
  complete: boolean;
}

export type InputMaskProps = Omit<
  InputProps,
  "value" | "defaultValue" | "onChange" | "onInput" | "type"
> & {
  /**
   * Mask pattern string:
   * - `0` or `9`: digit (0-9)
   * - `A`: uppercase letter (A-Z)
   * - `a`: letter (a-z, A-Z)
   * - `*`: alphanumeric (a-z, A-Z, 0-9)
   * - any other character is treated as a literal separator (e.g. `.`, `-`, `/`, ` `).
   */
  mask: string;
  value?: string;
  defaultValue?: string;
  /** Called on every change with `(maskedValue, unmaskedValue)`. */
  onChange?: (maskedValue: string, unmaskedValue: string) => void;
  /** Convenience callback receiving only the raw unmasked characters. */
  onUnmaskedChange?: (unmaskedValue: string) => void;
  /** Called when all mask slots are filled. */
  onComplete?: (maskedValue: string, unmaskedValue: string) => void;
};

function isMaskToken(ch: string): boolean {
  return ch === "0" || ch === "9" || ch === "A" || ch === "a" || ch === "*";
}

function matchMaskToken(token: string, char: string): string | null {
  switch (token) {
    case "0":
    case "9":
      return /\d/.test(char) ? char : null;
    case "A":
      return /[a-zA-Z]/.test(char) ? char.toUpperCase() : null;
    case "a":
      return /[a-zA-Z]/.test(char) ? char : null;
    case "*":
      return /[a-zA-Z0-9]/.test(char) ? char : null;
    default:
      return null;
  }
}

function isNumericOnlyMask(mask: string): boolean {
  let hasToken = false;
  for (const ch of mask) {
    if (isMaskToken(ch)) {
      hasToken = true;
      if (ch !== "0" && ch !== "9") return false;
    }
  }
  return hasToken;
}

/**
 * Formats an arbitrary string against a mask pattern (e.g. `"000.00-000.00"`).
 */
export function applyInputMask(raw: string, mask: string): MaskResult {
  if (!mask) {
    return { masked: raw, unmasked: raw, complete: true };
  }

  let masked = "";
  let unmasked = "";
  let rawIdx = 0;
  let totalTokens = 0;
  let filledTokens = 0;

  for (const ch of mask) {
    if (isMaskToken(ch)) totalTokens += 1;
  }

  for (let maskIdx = 0; maskIdx < mask.length; maskIdx++) {
    const maskChar = mask[maskIdx]!;

    if (isMaskToken(maskChar)) {
      let matched: string | null = null;
      while (rawIdx < raw.length) {
        const candidate = raw[rawIdx]!;
        rawIdx += 1;
        const result = matchMaskToken(maskChar, candidate);
        if (result !== null) {
          matched = result;
          break;
        }
      }

      if (matched === null) {
        break;
      }

      masked += matched;
      unmasked += matched;
      filledTokens += 1;
    } else {
      // Literal separator: only append if there are still raw characters left to consume
      if (rawIdx < raw.length) {
        if (raw[rawIdx] === maskChar) {
          rawIdx += 1;
        }
        masked += maskChar;
      } else {
        break;
      }
    }
  }

  return {
    masked,
    unmasked,
    complete: totalTokens > 0 && filledTokens === totalTokens,
  };
}

export function InputMask(props: InputMaskProps) {
  const [local, others] = splitProps(props, [
    "mask",
    "value",
    "defaultValue",
    "onChange",
    "onUnmaskedChange",
    "onComplete",
    "placeholder",
    "inputMode",
    "onKeyDown",
  ]);

  const initial = applyInputMask(
    local.value ?? local.defaultValue ?? "",
    local.mask,
  );
  const [displayValue, setDisplayValue] = createSignal(initial.masked);
  let lastMasked = initial.masked;
  let wasComplete = initial.complete;

  createEffect(() => {
    const currentMask = local.mask;
    if (local.value !== undefined) {
      const next = applyInputMask(local.value, currentMask);
      if (next.masked !== lastMasked) {
        lastMasked = next.masked;
        wasComplete = next.complete;
        setDisplayValue(next.masked);
      }
    }
  });

  function commitRaw(raw: string, inputEl?: HTMLInputElement) {
    const result = applyInputMask(raw, local.mask);
    lastMasked = result.masked;
    setDisplayValue(result.masked);

    if (inputEl && inputEl.value !== result.masked) {
      inputEl.value = result.masked;
    }

    local.onChange?.(result.masked, result.unmasked);
    local.onUnmaskedChange?.(result.unmasked);

    if (result.complete && !wasComplete) {
      local.onComplete?.(result.masked, result.unmasked);
    }
    wasComplete = result.complete;
  }

  function handleInput(e: InputEvent & { currentTarget: HTMLInputElement }) {
    commitRaw(e.currentTarget.value, e.currentTarget);
  }

  const handleKeyDown: JSX.EventHandler<HTMLInputElement, KeyboardEvent> = (e) => {
    // Allow smooth backspace across trailing literal separators
    if (
      e.key === "Backspace" &&
      e.currentTarget.selectionStart === e.currentTarget.selectionEnd
    ) {
      const pos = e.currentTarget.selectionStart ?? 0;
      const val = displayValue();
      if (pos === val.length && pos > 0) {
        let trimPos = pos - 1;
        while (trimPos > 0 && !isMaskToken(local.mask[trimPos] ?? "")) {
          trimPos -= 1;
        }
        if (trimPos < pos - 1) {
          e.preventDefault();
          commitRaw(val.slice(0, trimPos), e.currentTarget);
          return;
        }
      }
    }

    if (typeof local.onKeyDown === "function") {
      local.onKeyDown(e);
    } else if (Array.isArray(local.onKeyDown)) {
      local.onKeyDown[0](local.onKeyDown[1], e);
    }
  };

  return (
    <Input
      type="text"
      inputMode={
        local.inputMode ?? (isNumericOnlyMask(local.mask) ? "numeric" : "text")
      }
      placeholder={local.placeholder ?? local.mask}
      value={displayValue()}
      onInput={handleInput}
      onKeyDown={handleKeyDown}
      {...others}
    />
  );
}
