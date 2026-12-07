import type { JSX } from "solid-js";
import { createSignal, For, Show } from "solid-js";
import { render } from "solid-js/web";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-solid";
import { cn } from "../lib/utils";

export type NotifyColor =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "danger";

export type NotifyPlacement =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface NotifyClassNames {
  base?: string;
  icon?: string;
  title?: string;
  description?: string;
  closeButton?: string;
}

export interface NotifyAction {
  label: string;
  onClick: () => void;
}

export interface NotifyOptions {
  id?: string;
  title?: JSX.Element;
  description?: JSX.Element;
  color?: NotifyColor;
  duration?: number;
  placement?: NotifyPlacement;
  isClosable?: boolean;
  hideIcon?: boolean;
  action?: NotifyAction;
  classNames?: NotifyClassNames;
}

interface ActiveToast {
  id: string;
  options: Required<
    Pick<NotifyOptions, "color" | "duration" | "placement" | "isClosable" | "hideIcon">
  > &
    NotifyOptions;
  closing: boolean;
}

const PLACEMENT_CLASSES: Record<NotifyPlacement, string> = {
  "top-left": "top-4 left-4 items-start",
  "top-center": "top-4 left-1/2 -translate-x-1/2 items-center",
  "top-right": "top-4 right-4 items-end",
  "bottom-left": "bottom-4 left-4 items-start",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
  "bottom-right": "bottom-4 right-4 items-end",
};

const ALL_PLACEMENTS: NotifyPlacement[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
];

const [toasts, setToasts] = createSignal<ActiveToast[]>([]);
const timers = new Map<string, ReturnType<typeof setTimeout>>();
let hostMounted = false;
let idCounter = 0;

function clearTimer(id: string) {
  const existing = timers.get(id);
  if (existing) {
    clearTimeout(existing);
    timers.delete(id);
  }
}

function scheduleDismiss(id: string, duration: number) {
  if (duration <= 0) return;
  clearTimer(id);
  const timer = setTimeout(() => {
    dismissToast(id);
  }, duration);
  timers.set(id, timer);
}

function dismissToast(id: string) {
  clearTimer(id);
  setToasts((prev) =>
    prev.map((t) => (t.id === id ? { ...t, closing: true } : t)),
  );
  setTimeout(() => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, 170);
}

function clearAllToasts() {
  for (const id of timers.keys()) {
    clearTimer(id);
  }
  setToasts((prev) => prev.map((t) => ({ ...t, closing: true })));
  setTimeout(() => {
    setToasts([]);
  }, 170);
}

function renderColorIcon(color: NotifyColor, customClass?: string) {
  switch (color) {
    case "success":
      return (
        <span
          class={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--success)/0.14)] text-[hsl(var(--success))]",
            customClass,
          )}
        >
          <CheckCircle2 class="size-4" />
        </span>
      );
    case "warning":
      return (
        <span
          class={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--warning)/0.18)] text-[hsl(var(--warning-foreground))] dark:text-[hsl(var(--warning))]",
            customClass,
          )}
        >
          <AlertTriangle class="size-4" />
        </span>
      );
    case "danger":
      return (
        <span
          class={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--danger)/0.14)] text-[hsl(var(--danger))]",
            customClass,
          )}
        >
          <XCircle class="size-4" />
        </span>
      );
    case "info":
      return (
        <span
          class={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--info)/0.14)] text-[hsl(var(--info))]",
            customClass,
          )}
        >
          <Info class="size-4" />
        </span>
      );
    case "secondary":
      return (
        <span
          class={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--secondary)/0.7)] text-[hsl(var(--secondary-foreground))]",
            customClass,
          )}
        >
          <Bell class="size-4" />
        </span>
      );
    default:
      return (
        <span
          class={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-md bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]",
            customClass,
          )}
        >
          <Bell class="size-4" />
        </span>
      );
  }
}

export function NotificationHost() {
  return (
    <For each={ALL_PLACEMENTS}>
      {(placement) => {
        const items = () =>
          toasts().filter((t) => t.options.placement === placement);

        return (
          <Show when={items().length > 0}>
            <div
              role="region"
              aria-label={`Notifications ${placement}`}
              class={cn(
                "pointer-events-none fixed z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5",
                PLACEMENT_CLASSES[placement],
              )}
            >
              <For each={items()}>
                {(toast) => (
                  <div
                    role="status"
                    aria-live="polite"
                    onMouseEnter={() => clearTimer(toast.id)}
                    onMouseLeave={() =>
                      scheduleDismiss(toast.id, toast.options.duration)
                    }
                    class={cn(
                      "pointer-events-auto flex w-full items-start gap-3 rounded-lg border border-border/90 bg-card p-3.5 text-card-foreground shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)]",
                      toast.closing ? "kain-toast-out" : "kain-toast-in",
                      toast.options.classNames?.base,
                    )}
                  >
                    <Show when={!toast.options.hideIcon}>
                      {renderColorIcon(
                        toast.options.color,
                        toast.options.classNames?.icon,
                      )}
                    </Show>

                    <div class="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
                      <Show when={toast.options.title !== undefined}>
                        <p
                          class={cn(
                            "text-sm font-semibold leading-snug tracking-[-0.01em] text-foreground",
                            toast.options.classNames?.title,
                          )}
                        >
                          {toast.options.title}
                        </p>
                      </Show>

                      <Show when={toast.options.description !== undefined}>
                        <p
                          class={cn(
                            "text-xs leading-relaxed text-muted-foreground",
                            toast.options.classNames?.description,
                          )}
                        >
                          {toast.options.description}
                        </p>
                      </Show>

                      <Show when={toast.options.action}>
                        {(action) => (
                          <div class="pt-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                action().onClick();
                                dismissToast(toast.id);
                              }}
                              class="text-xs font-medium text-[hsl(var(--primary))] hover:underline focus:outline-none"
                            >
                              {action().label}
                            </button>
                          </div>
                        )}
                      </Show>
                    </div>

                    <Show when={toast.options.isClosable}>
                      <button
                        type="button"
                        aria-label="Dismiss notification"
                        onClick={() => dismissToast(toast.id)}
                        class={cn(
                          "inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus:outline-none",
                          toast.options.classNames?.closeButton,
                        )}
                      >
                        <X class="size-3.5" />
                      </button>
                    </Show>
                  </div>
                )}
              </For>
            </div>
          </Show>
        );
      }}
    </For>
  );
}

function ensureHostMounted() {
  if (hostMounted || typeof document === "undefined") return;
  hostMounted = true;
  const container = document.createElement("div");
  container.setAttribute("data-kain-notify-host", "");
  document.body.appendChild(container);
  render(() => <NotificationHost />, container);
}

function pushNotification(input: NotifyOptions | string): string {
  ensureHostMounted();

  const raw: NotifyOptions =
    typeof input === "string" ? { title: input } : input;

  const id = raw.id ?? `kain-toast-${++idCounter}`;
  const duration = raw.duration ?? 4000;
  const toast: ActiveToast = {
    id,
    closing: false,
    options: {
      ...raw,
      color: raw.color ?? "primary",
      duration,
      placement: raw.placement ?? "top-right",
      isClosable: raw.isClosable !== false,
      hideIcon: Boolean(raw.hideIcon),
    },
  };

  setToasts((prev) => {
    const filtered = prev.filter((t) => t.id !== id);
    return [...filtered, toast];
  });

  scheduleDismiss(id, duration);
  return id;
}

export interface NotifyFunction {
  (options: NotifyOptions | string): string;
  success: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => string;
  error: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => string;
  warning: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => string;
  info: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

/**
 * Displays a non-blocking toast notification.
 * Supports `notify({ title, description, color, placement, duration })`,
 * `notify("Message")`, and helpers (`notify.success`, `notify.error`, `notify.warning`, `notify.info`).
 */
export const notify: NotifyFunction = Object.assign(pushNotification, {
  success: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => pushNotification({ ...options, title, description, color: "success" }),
  error: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => pushNotification({ ...options, title, description, color: "danger" }),
  warning: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => pushNotification({ ...options, title, description, color: "warning" }),
  info: (
    title: JSX.Element,
    description?: JSX.Element,
    options?: Omit<NotifyOptions, "title" | "description" | "color">,
  ) => pushNotification({ ...options, title, description, color: "info" }),
  dismiss: dismissToast,
  clear: clearAllToasts,
});
