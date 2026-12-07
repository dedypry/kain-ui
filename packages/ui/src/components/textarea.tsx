import type { ComponentProps, JSX } from "solid-js";
import { createEffect, createSignal, createUniqueId, Show, splitProps } from "solid-js";
import { cn } from "../lib/utils";

export interface TextareaClassNames {
  base?: string;
  label?: string;
  inputWrapper?: string;
  input?: string;
  startContent?: string;
  endContent?: string;
  description?: string;
  errorMessage?: string;
  counter?: string;
}

export type TextareaProps = ComponentProps<"textarea"> & {
  label?: JSX.Element;
  description?: JSX.Element;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  startContent?: JSX.Element;
  endContent?: JSX.Element;
  autoResize?: boolean;
  minRows?: number;
  maxRows?: number;
  showCount?: boolean;
  classNames?: TextareaClassNames;
  wrapperClass?: string;
  inputClass?: string;
};

export function Textarea(props: TextareaProps) {
  const [local, others] = splitProps(props, [
    "id",
    "class",
    "classNames",
    "wrapperClass",
    "inputClass",
    "label",
    "description",
    "isRequired",
    "isInvalid",
    "errorMessage",
    "startContent",
    "endContent",
    "autoResize",
    "minRows",
    "maxRows",
    "showCount",
    "rows",
    "required",
    "disabled",
    "value",
    "maxLength",
    "onInput",
    "ref",
    "aria-invalid",
    "aria-describedby",
  ]);

  const generatedId = createUniqueId();
  const inputId = () => local.id ?? generatedId;
  const errorId = () => `${inputId()}-error`;
  const hasError = () => Boolean(local.isInvalid && local.errorMessage);
  const isInvalidState = () =>
    Boolean(
      local.isInvalid ||
        local["aria-invalid"] === true ||
        local["aria-invalid"] === "true",
    );

  const [charCount, setCharCount] = createSignal(
    typeof local.value === "string" ? local.value.length : 0,
  );

  let textareaRef: HTMLTextAreaElement | undefined;

  function adjustHeight() {
    if (!local.autoResize || !textareaRef) return;
    textareaRef.style.height = "auto";
    const lineHeight = 20;
    const maxHeight = local.maxRows ? local.maxRows * lineHeight + 16 : undefined;
    const nextHeight = maxHeight
      ? Math.min(textareaRef.scrollHeight, maxHeight)
      : textareaRef.scrollHeight;
    textareaRef.style.height = `${nextHeight}px`;
  }

  createEffect(() => {
    if (typeof local.value === "string") {
      setCharCount(local.value.length);
    }
    adjustHeight();
  });

  const handleInput: JSX.InputEventHandler<HTMLTextAreaElement, InputEvent> = (
    e,
  ) => {
    setCharCount(e.currentTarget.value.length);
    adjustHeight();
    if (typeof local.onInput === "function") {
      local.onInput(e);
    } else if (Array.isArray(local.onInput)) {
      local.onInput[0](local.onInput[1], e);
    }
  };

  const textareaShell = (
    <div
      data-invalid={isInvalidState() ? "true" : undefined}
      data-disabled={local.disabled ? "true" : undefined}
      class={cn(
        "flex w-full items-start gap-2 rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors duration-150 focus-within:border-foreground/50 data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 data-[invalid=true]:border-destructive data-[invalid=true]:focus-within:border-destructive",
        local.classNames?.inputWrapper,
        local.class,
      )}
    >
      <Show when={local.startContent !== undefined}>
        <span
          class={cn(
            "mt-0.5 flex shrink-0 items-center [&_svg]:size-4",
            isInvalidState()
              ? "text-destructive [&_button]:text-destructive"
              : "text-muted-foreground",
            local.classNames?.startContent,
          )}
        >
          {local.startContent}
        </span>
      </Show>

      <textarea
        ref={(el) => {
          textareaRef = el;
          if (typeof local.ref === "function") {
            local.ref(el);
          }
          adjustHeight();
        }}
        id={inputId()}
        rows={local.rows ?? local.minRows ?? 3}
        required={local.isRequired ?? local.required}
        disabled={local.disabled}
        value={local.value}
        maxLength={local.maxLength}
        aria-required={local.isRequired ? "true" : undefined}
        aria-invalid={isInvalidState() ? "true" : undefined}
        aria-describedby={hasError() ? errorId() : local["aria-describedby"]}
        onInput={handleInput}
        class={cn(
          "w-full min-w-0 resize-y bg-transparent text-sm leading-5 text-foreground outline-none ring-0 placeholder:text-muted-foreground/80 disabled:cursor-not-allowed",
          local.autoResize && "resize-none overflow-hidden",
          isInvalidState() && "text-destructive placeholder:text-destructive/60",
          local.classNames?.input,
          local.inputClass,
        )}
        {...others}
      />

      <Show when={local.endContent !== undefined}>
        <span
          class={cn(
            "mt-0.5 flex shrink-0 items-center [&_svg]:size-4",
            isInvalidState()
              ? "text-destructive [&_button]:text-destructive"
              : "text-muted-foreground",
            local.classNames?.endContent,
          )}
        >
          {local.endContent}
        </span>
      </Show>
    </div>
  );

  const hasMetaRow = () =>
    Boolean(
      hasError() ||
        local.description !== undefined ||
        local.showCount,
    );

  return (
    <Show
      when={
        local.label !== undefined ||
        hasMetaRow() ||
        local.wrapperClass !== undefined ||
        local.classNames?.base !== undefined
      }
      fallback={textareaShell}
    >
      <div
        class={cn(
          "flex w-full flex-col space-y-1.5",
          local.classNames?.base,
          local.wrapperClass,
        )}
      >
        <Show when={local.label !== undefined}>
          <label
            for={inputId()}
            class={cn(
              "text-sm font-medium leading-none tracking-[-0.01em] text-foreground",
              isInvalidState() && "text-destructive",
              local.classNames?.label,
            )}
          >
            {local.label}
            <Show when={local.isRequired}>
              <span class="ml-0.5 text-destructive" aria-hidden="true">
                *
              </span>
            </Show>
          </label>
        </Show>

        {textareaShell}

        <Show when={hasMetaRow()}>
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1">
              <Show
                when={hasError()}
                fallback={
                  <Show when={local.description !== undefined}>
                    <p
                      class={cn(
                        "text-xs text-muted-foreground",
                        local.classNames?.description,
                      )}
                    >
                      {local.description}
                    </p>
                  </Show>
                }
              >
                <p
                  id={errorId()}
                  role="alert"
                  class={cn(
                    "text-xs text-destructive",
                    local.classNames?.errorMessage,
                  )}
                >
                  {local.errorMessage}
                </p>
              </Show>
            </div>

            <Show when={local.showCount}>
              <span
                class={cn(
                  "shrink-0 font-mono text-[11px] text-muted-foreground",
                  isInvalidState() && "text-destructive",
                  local.classNames?.counter,
                )}
              >
                {local.maxLength !== undefined
                  ? `${charCount()}/${local.maxLength}`
                  : `${charCount()}`}
              </span>
            </Show>
          </div>
        </Show>
      </div>
    </Show>
  );
}
