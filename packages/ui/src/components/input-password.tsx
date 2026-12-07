import type { JSX } from "solid-js";
import { createEffect, createSignal, For, Show, splitProps } from "solid-js";
import { Eye, EyeOff } from "lucide-solid";
import { cn } from "../lib/utils";
import { Input, type InputProps } from "./input";

export type InputPasswordProps = Omit<InputProps, "type"> & {
  /** Controlled visibility state for password text. */
  visible?: boolean;
  /** Initial visibility state when uncontrolled. Defaults to false. */
  defaultVisible?: boolean;
  /** Called when the visibility toggle button is clicked. */
  onVisibleChange?: (visible: boolean) => void;
  /** Hides the show/hide eye toggle button. */
  hideToggle?: boolean;
  /** Shows a 4-bar password strength indicator below the input. */
  showStrength?: boolean;
};

interface StrengthInfo {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  barClass: string;
  textClass: string;
}

function evaluateStrength(password: string): StrengthInfo {
  if (!password) {
    return { score: 0, label: "", barClass: "", textClass: "" };
  }

  let points = 0;
  if (password.length >= 8) points += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points += 1;
  if (/\d/.test(password)) points += 1;
  if (/[^a-zA-Z0-9]/.test(password)) points += 1;

  const score = Math.max(1, Math.min(4, points)) as 1 | 2 | 3 | 4;

  switch (score) {
    case 1:
      return {
        score: 1,
        label: "Weak",
        barClass: "bg-[hsl(var(--danger))]",
        textClass: "text-[hsl(var(--danger))]",
      };
    case 2:
      return {
        score: 2,
        label: "Fair",
        barClass: "bg-[hsl(var(--warning))]",
        textClass:
          "text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
      };
    case 3:
      return {
        score: 3,
        label: "Good",
        barClass: "bg-[hsl(var(--info))]",
        textClass: "text-[hsl(var(--info))]",
      };
    case 4:
      return {
        score: 4,
        label: "Strong",
        barClass: "bg-[hsl(var(--success))]",
        textClass: "text-[hsl(var(--success))]",
      };
  }
}

export function InputPassword(props: InputPasswordProps) {
  const [local, others] = splitProps(props, [
    "visible",
    "defaultVisible",
    "onVisibleChange",
    "hideToggle",
    "showStrength",
    "endContent",
    "disabled",
    "value",
    "onInput",
    "wrapperClass",
    "classNames",
  ]);

  const [internalVisible, setInternalVisible] = createSignal(
    Boolean(local.defaultVisible),
  );
  const [rawText, setRawText] = createSignal(
    typeof local.value === "string" ? local.value : "",
  );

  const isVisible = () =>
    local.visible !== undefined ? local.visible : internalVisible();

  createEffect(() => {
    if (typeof local.value === "string") {
      setRawText(local.value);
    }
  });

  function toggleVisibility() {
    const next = !isVisible();
    if (local.visible === undefined) {
      setInternalVisible(next);
    }
    local.onVisibleChange?.(next);
  }

  const handleInput: JSX.InputEventHandler<HTMLInputElement, InputEvent> = (
    e,
  ) => {
    setRawText(e.currentTarget.value);
    if (typeof local.onInput === "function") {
      local.onInput(e);
    } else if (Array.isArray(local.onInput)) {
      local.onInput[0](local.onInput[1], e);
    }
  };

  const strength = () => evaluateStrength(rawText());

  const resolvedEndContent = () => {
    if (local.hideToggle && local.endContent === undefined) return undefined;

    return (
      <span class="inline-flex items-center gap-1.5">
        {local.endContent}
        <Show when={!local.hideToggle}>
          <button
            type="button"
            disabled={local.disabled}
            onClick={toggleVisibility}
            aria-label={isVisible() ? "Hide password" : "Show password"}
            aria-pressed={isVisible()}
            class="inline-flex items-center justify-center rounded-sm p-0.5 text-muted-foreground transition-colors hover:text-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
          >
            {isVisible() ? (
              <EyeOff class="size-4" />
            ) : (
              <Eye class="size-4" />
            )}
          </button>
        </Show>
      </span>
    );
  };

  return (
    <div
      class={cn(
        "flex w-full flex-col gap-1.5",
        local.classNames?.base,
        local.wrapperClass,
      )}
    >
      <Input
        type={isVisible() ? "text" : "password"}
        value={local.value}
        disabled={local.disabled}
        onInput={handleInput}
        endContent={resolvedEndContent()}
        classNames={
          local.classNames
            ? { ...local.classNames, base: undefined }
            : undefined
        }
        {...others}
      />

      <Show when={local.showStrength && rawText().length > 0}>
        <div class="flex items-center gap-2 pt-0.5">
          <div class="grid flex-1 grid-cols-4 gap-1">
            <For each={[1, 2, 3, 4]}>
              {(bar) => (
                <span
                  class={cn(
                    "h-1 rounded-full transition-colors duration-200",
                    bar <= strength().score
                      ? strength().barClass
                      : "bg-border/80",
                  )}
                />
              )}
            </For>
          </div>
          <span class={cn("text-[11px] font-medium", strength().textClass)}>
            {strength().label}
          </span>
        </div>
      </Show>
    </div>
  );
}
