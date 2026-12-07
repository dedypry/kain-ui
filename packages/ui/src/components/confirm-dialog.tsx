import type { JSX } from "solid-js";
import { createSignal, Show } from "solid-js";
import { render } from "solid-js/web";
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Info,
  XCircle,
} from "lucide-solid";
import { cn } from "../lib/utils";
import { Button, type ButtonProps } from "./button";
import {
  Dialog,
  type DialogBackdrop,
  DialogBody,
  DialogContent,
  DialogFooter,
  type DialogSize,
} from "./dialog";

export type ConfirmIcon =
  | "success"
  | "warning"
  | "danger"
  | "error"
  | "info"
  | "question";

export type ConfirmSemanticColor = NonNullable<ButtonProps["color"]>;

export interface ConfirmClassNames {
  base?: string;
  backdrop?: string;
  icon?: string;
  title?: string;
  text?: string;
  actions?: string;
  confirmButton?: string;
  cancelButton?: string;
}

export interface ConfirmOptions {
  title?: JSX.Element;
  text?: JSX.Element;
  icon?: ConfirmIcon;
  showCancelButton?: boolean;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonColor?: ConfirmSemanticColor | (string & {});
  cancelButtonColor?: ConfirmSemanticColor | (string & {});
  size?: DialogSize;
  backdrop?: DialogBackdrop;
  isDismissable?: boolean;
  reverseButtons?: boolean;
  classNames?: ConfirmClassNames;
}

export type ConfirmDismissReason = "cancel" | "backdrop" | "escape" | "close";

export interface ConfirmResult {
  isConfirmed: boolean;
  isDismissed: boolean;
  dismiss?: ConfirmDismissReason;
}

interface QueuedConfirm {
  options: ConfirmOptions;
  resolve: (result: ConfirmResult) => void;
}

const SEMANTIC_COLORS = new Set<string>([
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "danger",
]);

function isSemanticColor(value: string | undefined): value is ConfirmSemanticColor {
  return typeof value === "string" && SEMANTIC_COLORS.has(value);
}

function getDefaultConfirmColor(icon?: ConfirmIcon): ConfirmSemanticColor {
  switch (icon) {
    case "danger":
    case "error":
      return "danger";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "info":
      return "info";
    default:
      return "primary";
  }
}

const [queue, setQueue] = createSignal<QueuedConfirm[]>([]);
const [isOpen, setIsOpen] = createSignal(false);
let hostMounted = false;
let settling = false;

function processNext() {
  if (queue().length > 0 && !settling) {
    setIsOpen(true);
  }
}

function settleCurrent(result: ConfirmResult) {
  if (settling) return;
  const current = queue()[0];
  if (!current) return;

  settling = true;
  setIsOpen(false);
  current.resolve(result);

  // Wait for exit animation before popping and opening the next queued confirm
  setTimeout(() => {
    settling = false;
    setQueue((prev) => {
      const next = prev.slice(1);
      if (next.length > 0) {
        setIsOpen(true);
      }
      return next;
    });
  }, 200);
}

function renderIconBadge(icon: ConfirmIcon, customClass?: string) {
  switch (icon) {
    case "success":
      return (
        <div
          class={cn(
            "mx-auto flex size-14 items-center justify-center rounded-full bg-[hsl(var(--success)/0.14)] text-[hsl(var(--success))]",
            customClass,
          )}
        >
          <CheckCircle2 class="size-7" />
        </div>
      );
    case "warning":
      return (
        <div
          class={cn(
            "mx-auto flex size-14 items-center justify-center rounded-full bg-[hsl(var(--warning)/0.18)] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
            customClass,
          )}
        >
          <AlertTriangle class="size-7" />
        </div>
      );
    case "danger":
    case "error":
      return (
        <div
          class={cn(
            "mx-auto flex size-14 items-center justify-center rounded-full bg-[hsl(var(--danger)/0.14)] text-[hsl(var(--danger))]",
            customClass,
          )}
        >
          <XCircle class="size-7" />
        </div>
      );
    case "info":
      return (
        <div
          class={cn(
            "mx-auto flex size-14 items-center justify-center rounded-full bg-[hsl(var(--info)/0.14)] text-[hsl(var(--info))]",
            customClass,
          )}
        >
          <Info class="size-7" />
        </div>
      );
    case "question":
      return (
        <div
          class={cn(
            "mx-auto flex size-14 items-center justify-center rounded-full bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]",
            customClass,
          )}
        >
          <HelpCircle class="size-7" />
        </div>
      );
  }
}

export function ConfirmHost() {
  const active = () => queue()[0];

  const confirmBtnColor = (): ConfirmSemanticColor => {
    const raw = active()?.options.confirmButtonColor;
    if (isSemanticColor(raw)) return raw;
    return getDefaultConfirmColor(active()?.options.icon);
  };

  const confirmCustomStyle = (): JSX.CSSProperties | undefined => {
    const raw = active()?.options.confirmButtonColor;
    if (raw && !isSemanticColor(raw)) {
      return { "background-color": raw, color: "#ffffff" };
    }
    return undefined;
  };

  const cancelBtnColor = (): ConfirmSemanticColor => {
    const raw = active()?.options.cancelButtonColor;
    if (isSemanticColor(raw)) return raw;
    return "secondary";
  };

  const cancelCustomStyle = (): JSX.CSSProperties | undefined => {
    const raw = active()?.options.cancelButtonColor;
    if (raw && !isSemanticColor(raw)) {
      return { "background-color": raw, color: "#ffffff" };
    }
    return undefined;
  };

  return (
    <Show when={active()}>
      {(entry) => {
        const opts = () => entry().options;
        return (
          <Dialog
            isOpen={isOpen()}
            onOpenChange={(nextOpen) => {
              if (!nextOpen && isOpen()) {
                settleCurrent({
                  isConfirmed: false,
                  isDismissed: true,
                  dismiss: "close",
                });
              }
            }}
            size={opts().size ?? "sm"}
            backdrop={opts().backdrop}
            isDismissable={opts().isDismissable ?? true}
            hideCloseButton
            classNames={{
              base: cn("text-center", opts().classNames?.base),
              backdrop: opts().classNames?.backdrop,
            }}
          >
            <DialogContent>
              <DialogBody class="items-center px-6 pt-7 pb-3 text-center">
                <Show when={opts().icon}>
                  {(icon) => renderIconBadge(icon(), opts().classNames?.icon)}
                </Show>

                <Show when={opts().title !== undefined}>
                  <h2
                    class={cn(
                      "mt-2 text-lg font-semibold tracking-[-0.02em] text-foreground",
                      opts().classNames?.title,
                    )}
                  >
                    {opts().title}
                  </h2>
                </Show>

                <Show when={opts().text !== undefined}>
                  <p
                    class={cn(
                      "text-sm leading-relaxed text-muted-foreground",
                      opts().classNames?.text,
                    )}
                  >
                    {opts().text}
                  </p>
                </Show>
              </DialogBody>

              <DialogFooter
                class={cn(
                  "justify-center gap-2.5 px-6 pt-3 pb-6",
                  opts().reverseButtons && "flex-row-reverse",
                  opts().classNames?.actions,
                )}
              >
                <Show when={opts().showCancelButton}>
                  <Button
                    color={cancelBtnColor()}
                    style={cancelCustomStyle()}
                    class={opts().classNames?.cancelButton}
                    onClick={() =>
                      settleCurrent({
                        isConfirmed: false,
                        isDismissed: true,
                        dismiss: "cancel",
                      })
                    }
                  >
                    {opts().cancelButtonText ?? "Cancel"}
                  </Button>
                </Show>

                <Button
                  color={confirmBtnColor()}
                  style={confirmCustomStyle()}
                  class={opts().classNames?.confirmButton}
                  onClick={() =>
                    settleCurrent({
                      isConfirmed: true,
                      isDismissed: false,
                    })
                  }
                >
                  {opts().confirmButtonText ?? "OK"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );
      }}
    </Show>
  );
}

function ensureHostMounted() {
  if (hostMounted || typeof document === "undefined") return;
  hostMounted = true;
  const container = document.createElement("div");
  container.setAttribute("data-kain-confirm-host", "");
  document.body.appendChild(container);
  render(() => <ConfirmHost />, container);
}

export const DEFAULT_CONFIRM_OPTIONS: ConfirmOptions = {
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!",
};

function openConfirmDialog(options: ConfirmOptions): Promise<ConfirmResult> {
  ensureHostMounted();

  return new Promise<ConfirmResult>((resolve) => {
    const wasEmpty = queue().length === 0;
    setQueue((prev) => [...prev, { options, resolve }]);
    if (wasEmpty) {
      processNext();
    }
  });
}

/**
 * Opens an imperative confirmation dialog (SweetAlert-style).
 *
 * Supports two forms:
 * - `confirm(onConfirm, options?)` — runs `onConfirm` when confirmed; uses `DEFAULT_CONFIRM_OPTIONS` when `options` is omitted.
 * - `confirm(options?)` — returns a Promise resolving to `{ isConfirmed, isDismissed, dismiss }`.
 */
export function confirm(
  onConfirm: () => unknown,
  options?: ConfirmOptions,
): Promise<ConfirmResult>;
export function confirm(options?: ConfirmOptions): Promise<ConfirmResult>;
export async function confirm(
  first?: ConfirmOptions | (() => unknown),
  second?: ConfirmOptions,
): Promise<ConfirmResult> {
  if (typeof first === "function") {
    const mergedOptions: ConfirmOptions = {
      ...DEFAULT_CONFIRM_OPTIONS,
      ...second,
    };
    const result = await openConfirmDialog(mergedOptions);
    if (result.isConfirmed) {
      await first();
    }
    return result;
  }

  const options = first ?? DEFAULT_CONFIRM_OPTIONS;
  return openConfirmDialog(options);
}
