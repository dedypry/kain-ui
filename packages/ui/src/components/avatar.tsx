import type { ComponentProps, JSX } from "solid-js";
import {
  children as resolveChildren,
  createContext,
  createEffect,
  createMemo,
  createSignal,
  For,
  on,
  onCleanup,
  Show,
  splitProps,
  useContext,
} from "solid-js";
import { Pencil, User } from "lucide-solid";
import { cn } from "../lib/utils";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarRadius = "none" | "sm" | "md" | "lg" | "full";
export type AvatarColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "danger";
export type AvatarStatus = "online" | "offline" | "busy" | "away";

export interface AvatarClassNames {
  base?: string;
  img?: string;
  fallback?: string;
  status?: string;
  editButton?: string;
}

export interface AvatarGroupClassNames {
  base?: string;
  count?: string;
}

interface AvatarGroupContextValue {
  size?: () => AvatarSize | undefined;
  radius?: () => AvatarRadius | undefined;
  color?: () => AvatarColor | undefined;
  isBordered?: () => boolean | undefined;
  isDisabled?: () => boolean | undefined;
  isGrid?: () => boolean;
}

const AvatarGroupContext = createContext<AvatarGroupContextValue>();

const AVATAR_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-lg",
};

const AVATAR_ICON_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "size-3",
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
  xl: "size-7",
};

const AVATAR_STATUS_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "size-1.5 ring-1",
  sm: "size-2 ring-[1.5px]",
  md: "size-2.5 ring-2",
  lg: "size-3 ring-2",
  xl: "size-3.5 ring-2",
};

const AVATAR_EDIT_BUTTON_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "size-4 [&_svg]:size-2",
  sm: "size-5 [&_svg]:size-2.5",
  md: "size-6 [&_svg]:size-3",
  lg: "size-7 [&_svg]:size-3.5",
  xl: "size-8 [&_svg]:size-4",
};

const AVATAR_RADIUS_CLASSES: Record<AvatarRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

const AVATAR_COLOR_CLASSES: Record<AvatarColor, string> = {
  default: "bg-muted text-foreground/80",
  primary: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
  secondary:
    "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))]",
  success: "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]",
  warning: "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))]",
  info: "bg-[hsl(var(--info))] text-[hsl(var(--info-foreground))]",
  danger: "bg-[hsl(var(--danger))] text-[hsl(var(--danger-foreground))]",
};

const AVATAR_RING_CLASSES: Record<AvatarColor, string> = {
  default: "ring-border",
  primary: "ring-[hsl(var(--primary))]",
  secondary: "ring-[hsl(var(--secondary-foreground)/0.35)]",
  success: "ring-[hsl(var(--success))]",
  warning: "ring-[hsl(var(--warning))]",
  info: "ring-[hsl(var(--info))]",
  danger: "ring-[hsl(var(--danger))]",
};

const AVATAR_STATUS_CLASSES: Record<AvatarStatus, string> = {
  online: "bg-[hsl(var(--success))]",
  offline: "bg-muted-foreground/60",
  busy: "bg-[hsl(var(--danger))]",
  away: "bg-[hsl(var(--warning))]",
};

function defaultGetInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[parts.length - 1]![0] ?? ""}`.toUpperCase();
}

export type AvatarProps = Omit<ComponentProps<"span">, "children"> & {
  src?: string;
  alt?: string;
  name?: string;
  getInitials?: (name: string) => string;
  fallback?: JSX.Element;
  size?: AvatarSize;
  radius?: AvatarRadius;
  color?: AvatarColor;
  isBordered?: boolean;
  isDisabled?: boolean;
  isEdit?: boolean;
  onEdit?: (file: File, previewUrl: string) => void;
  accept?: string;
  editIcon?: JSX.Element;
  status?: AvatarStatus;
  imgProps?: Omit<ComponentProps<"img">, "src" | "alt" | "class">;
  classNames?: AvatarClassNames;
};

export function Avatar(props: AvatarProps) {
  const groupCtx = useContext(AvatarGroupContext);
  const [local, others] = splitProps(props, [
    "src",
    "alt",
    "name",
    "getInitials",
    "fallback",
    "size",
    "radius",
    "color",
    "isBordered",
    "isDisabled",
    "isEdit",
    "onEdit",
    "accept",
    "editIcon",
    "status",
    "imgProps",
    "class",
    "classNames",
  ]);

  let fileInputRef: HTMLInputElement | undefined;
  const [imgFailed, setImgFailed] = createSignal(false);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = createSignal<
    string | undefined
  >(undefined);

  createEffect(
    on(
      () => local.src,
      (nextSrc) => {
        setImgFailed(false);
        const prev = uploadedPreviewUrl();
        if (prev && prev !== nextSrc) {
          URL.revokeObjectURL(prev);
          setUploadedPreviewUrl(undefined);
        }
      },
      { defer: true },
    ),
  );

  onCleanup(() => {
    const prev = uploadedPreviewUrl();
    if (prev) URL.revokeObjectURL(prev);
  });

  const handleFileChange: JSX.EventHandler<HTMLInputElement, Event> = (e) => {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    const prev = uploadedPreviewUrl();
    if (prev) URL.revokeObjectURL(prev);

    const nextUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(nextUrl);
    setImgFailed(false);
    local.onEdit?.(file, nextUrl);

    // Allow selecting the same file again
    input.value = "";
  };

  const size = () => local.size ?? groupCtx?.size?.() ?? "md";
  const radius = () => local.radius ?? groupCtx?.radius?.() ?? "full";
  const color = () => local.color ?? groupCtx?.color?.() ?? "default";
  const isBordered = () =>
    local.isBordered ?? groupCtx?.isBordered?.() ?? false;
  const isDisabled = () =>
    local.isDisabled ?? groupCtx?.isDisabled?.() ?? false;
  const inOverlapGroup = () => Boolean(groupCtx && !groupCtx.isGrid?.());

  const activeSrc = () => uploadedPreviewUrl() ?? local.src;
  const showImage = () => Boolean(activeSrc()) && !imgFailed();

  const initials = createMemo(() => {
    if (!local.name) return "";
    return (local.getInitials ?? defaultGetInitials)(local.name);
  });

  return (
    <span
      role="img"
      aria-label={local.alt ?? local.name ?? "Avatar"}
      class={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center align-middle font-medium transition-transform duration-150",
        AVATAR_SIZE_CLASSES[size()],
        AVATAR_RADIUS_CLASSES[radius()],
        AVATAR_COLOR_CLASSES[color()],
        isBordered() &&
          cn(
            "ring-2 ring-offset-2 ring-offset-background",
            AVATAR_RING_CLASSES[color()],
          ),
        inOverlapGroup() &&
          "ring-2 ring-background hover:z-10 hover:-translate-x-1",
        isDisabled() && "pointer-events-none opacity-45",
        local.classNames?.base,
        local.class,
      )}
      {...others}
    >
      <span
        class={cn(
          "flex size-full items-center justify-center overflow-hidden",
          AVATAR_RADIUS_CLASSES[radius()],
        )}
      >
        <Show
          when={showImage()}
          fallback={
            <span
              class={cn(
                "flex size-full items-center justify-center font-semibold tracking-tight",
                local.classNames?.fallback,
              )}
            >
              <Show
                when={local.fallback !== undefined}
                fallback={
                  <Show
                    when={initials().length > 0}
                    fallback={
                      <User
                        class={cn("opacity-75", AVATAR_ICON_SIZE_CLASSES[size()])}
                      />
                    }
                  >
                    {initials()}
                  </Show>
                }
              >
                {local.fallback}
              </Show>
            </span>
          }
        >
          <img
            {...local.imgProps}
            src={activeSrc()}
            alt={local.alt ?? local.name ?? "Avatar"}
            onError={() => setImgFailed(true)}
            class={cn(
              "size-full object-cover",
              local.classNames?.img,
            )}
          />
        </Show>
      </span>

      <Show when={local.status}>
        {(status) => (
          <span
            aria-label={`Status: ${status()}`}
            class={cn(
              "absolute right-0 block rounded-full ring-background",
              local.isEdit ? "top-0" : "bottom-0",
              AVATAR_STATUS_SIZE_CLASSES[size()],
              AVATAR_STATUS_CLASSES[status()],
              local.classNames?.status,
            )}
          />
        )}
      </Show>

      <Show when={local.isEdit}>
        <input
          ref={fileInputRef}
          type="file"
          accept={local.accept ?? "image/*"}
          disabled={isDisabled()}
          onChange={handleFileChange}
          class="hidden"
          tabIndex={-1}
        />
        <button
          type="button"
          disabled={isDisabled()}
          aria-label="Edit avatar"
          onClick={(e) => {
            e.stopPropagation();
            if (!isDisabled()) {
              fileInputRef?.click();
            }
          }}
          class={cn(
            "absolute -right-0.5 -bottom-0.5 inline-flex cursor-pointer items-center justify-center rounded-full border border-border/80 bg-card text-foreground shadow-sm transition-colors hover:bg-[hsl(var(--primary))] hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
            AVATAR_EDIT_BUTTON_SIZE_CLASSES[size()],
            local.classNames?.editButton,
          )}
        >
          <Show when={local.editIcon !== undefined} fallback={<Pencil />}>
            {local.editIcon}
          </Show>
        </button>
      </Show>
    </span>
  );
}

export type AvatarGroupProps = ComponentProps<"div"> & {
  max?: number;
  total?: number;
  size?: AvatarSize;
  radius?: AvatarRadius;
  color?: AvatarColor;
  isBordered?: boolean;
  isDisabled?: boolean;
  isGrid?: boolean;
  renderCount?: (count: number) => JSX.Element;
  classNames?: AvatarGroupClassNames;
};

export function AvatarGroup(props: AvatarGroupProps) {
  const [local, others] = splitProps(props, [
    "max",
    "total",
    "size",
    "radius",
    "color",
    "isBordered",
    "isDisabled",
    "isGrid",
    "renderCount",
    "class",
    "classNames",
    "children",
  ]);

  const size = () => local.size ?? "md";
  const radius = () => local.radius ?? "full";
  const isGrid = () => Boolean(local.isGrid);

  const contextValue: AvatarGroupContextValue = {
    size: () => local.size,
    radius: () => local.radius,
    color: () => local.color,
    isBordered: () => local.isBordered,
    isDisabled: () => local.isDisabled,
    isGrid,
  };

  const resolved = resolveChildren(() => local.children);
  const allItems = createMemo(() => resolved.toArray());

  const visibleItems = createMemo(() => {
    const items = allItems();
    if (local.max !== undefined && local.max >= 0) {
      return items.slice(0, local.max);
    }
    return items;
  });

  const remainingCount = createMemo(() => {
    const shown = visibleItems().length;
    const totalCount =
      local.total !== undefined
        ? Math.max(local.total, allItems().length)
        : allItems().length;
    return Math.max(0, totalCount - shown);
  });

  return (
    <AvatarGroupContext.Provider value={contextValue}>
      <div
        role="group"
        class={cn(
          isGrid()
            ? "inline-flex flex-wrap items-center gap-2"
            : "inline-flex items-center -space-x-2.5",
          local.classNames?.base,
          local.class,
        )}
        {...others}
      >
        <For each={visibleItems()}>{(item) => item}</For>

        <Show when={remainingCount() > 0}>
          <Show
            when={local.renderCount}
            fallback={
              <span
                class={cn(
                  "relative inline-flex shrink-0 select-none items-center justify-center bg-muted font-semibold text-muted-foreground ring-2 ring-background",
                  AVATAR_SIZE_CLASSES[size()],
                  AVATAR_RADIUS_CLASSES[radius()],
                  local.classNames?.count,
                )}
              >
                +{remainingCount()}
              </span>
            }
          >
            {(render) => render()(remainingCount())}
          </Show>
        </Show>
      </div>
    </AvatarGroupContext.Provider>
  );
}
