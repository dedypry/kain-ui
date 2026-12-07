import type { ComponentProps, JSX } from "solid-js";
import { createUniqueId, Show, splitProps } from "solid-js";
import { cn } from "../lib/utils";

export interface InputClassNames {
  base?: string;
  label?: string;
  inputWrapper?: string;
  input?: string;
  startContent?: string;
  endContent?: string;
  errorMessage?: string;
}

export type InputProps = ComponentProps<"input"> & {
  label?: JSX.Element;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  startContent?: JSX.Element;
  endContent?: JSX.Element;
  classNames?: InputClassNames;
  wrapperClass?: string;
  inputClass?: string;
};

export function Input(props: InputProps) {
  const [local, others] = splitProps(props, [
    "id",
    "class",
    "classNames",
    "wrapperClass",
    "inputClass",
    "type",
    "label",
    "isRequired",
    "isInvalid",
    "errorMessage",
    "startContent",
    "endContent",
    "required",
    "disabled",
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

  const inputShell = (
    <div
      data-invalid={isInvalidState() ? "true" : undefined}
      data-disabled={local.disabled ? "true" : undefined}
      class={cn(
        "flex h-9 w-full items-center gap-2 rounded-lg border border-input bg-card px-3 text-sm text-foreground transition-colors duration-150 focus-within:border-foreground/50 data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50 data-[invalid=true]:border-destructive data-[invalid=true]:focus-within:border-destructive",
        local.classNames?.inputWrapper,
        local.class,
      )}
    >
      <Show when={local.startContent !== undefined}>
        <span
          class={cn(
            "flex shrink-0 items-center [&_svg]:size-4",
            isInvalidState()
              ? "text-destructive [&_button]:text-destructive"
              : "text-muted-foreground",
            local.classNames?.startContent,
          )}
        >
          {local.startContent}
        </span>
      </Show>

      <input
        id={inputId()}
        type={local.type ?? "text"}
        required={local.isRequired ?? local.required}
        disabled={local.disabled}
        aria-required={local.isRequired ? "true" : undefined}
        aria-invalid={isInvalidState() ? "true" : undefined}
        aria-describedby={hasError() ? errorId() : local["aria-describedby"]}
        class={cn(
          "h-full w-full min-w-0 bg-transparent py-2 text-sm text-foreground outline-none ring-0 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground/80 disabled:cursor-not-allowed",
          isInvalidState() && "text-destructive placeholder:text-destructive/60",
          local.classNames?.input,
          local.inputClass,
        )}
        {...others}
      />

      <Show when={local.endContent !== undefined}>
        <span
          class={cn(
            "flex shrink-0 items-center [&_svg]:size-4",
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

  return (
    <Show
      when={
        local.label !== undefined ||
        local.errorMessage !== undefined ||
        local.wrapperClass !== undefined ||
        local.classNames?.base !== undefined
      }
      fallback={inputShell}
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

        {inputShell}

        <Show when={hasError()}>
          <p
            id={errorId()}
            role="alert"
            class={cn("text-xs text-destructive", local.classNames?.errorMessage)}
          >
            {local.errorMessage}
          </p>
        </Show>
      </div>
    </Show>
  );
}
