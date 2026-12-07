import type { JSX } from "solid-js";
import {
  createEffect,
  createSignal,
  createUniqueId,
  For,
  onCleanup,
  Show,
} from "solid-js";
import { Download, ExternalLink, Eye, Plus, UploadCloud, X } from "lucide-solid";
import { cn } from "../lib/utils";
import { Button } from "./button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
} from "./dialog";

export type FileIconKind =
  | "pdf"
  | "word"
  | "excel"
  | "powerpoint"
  | "txt"
  | "other";

export interface FileTypeIconProps {
  /** Explicit file type kind or auto-detected from filename/mimeType. */
  kind?: FileIconKind;
  filename?: string;
  mimeType?: string;
  class?: string;
}

export interface RemoteFileItem {
  url: string;
  name?: string;
  size?: number;
  type?: string;
}

export type FileUploadItem = File | Blob | string | RemoteFileItem;

export type FileUploadRejectReason =
  | "file-too-large"
  | "invalid-type"
  | "too-many-files";

export interface FileUploadRejection {
  file: File;
  reason: FileUploadRejectReason;
  message: string;
}

export interface FileUploadClassNames {
  base?: string;
  label?: string;
  dropzone?: string;
  previewGrid?: string;
  previewItem?: string;
  description?: string;
  errorMessage?: string;
}

export interface FileUploadProps {
  id?: string;
  name?: string;
  value?: FileUploadItem[];
  defaultValue?: FileUploadItem[];
  onChange?: (items: FileUploadItem[]) => void;
  onReject?: (rejections: FileUploadRejection[]) => void;
  /** Maximum number of files allowed. Defaults to 1. */
  max?: number;
  /** Maximum file size in bytes. Defaults to 5MB (5 * 1024 * 1024). */
  maxSize?: number;
  /** Accepted MIME types or extensions. Defaults to "*\/*" (all files). */
  accept?: string;
  label?: JSX.Element;
  description?: JSX.Element;
  placeholder?: string;
  isRequired?: boolean;
  isInvalid?: boolean;
  errorMessage?: JSX.Element;
  disabled?: boolean;
  showPreview?: boolean;
  /** Enables clicking uploaded files to open the preview dialog. Defaults to false. */
  isPreview?: boolean;
  /** Read-only display mode: hides upload/add/delete actions. Defaults to false. */
  isShowOnly?: boolean;
  class?: string;
  classNames?: FileUploadClassNames;
}

interface ResolvedFileEntry {
  raw: FileUploadItem;
  url: string;
  revokeOnCleanup: boolean;
  name: string;
  size?: number;
  type: string;
}

export function detectFileIconKind(
  filename?: string,
  mimeType?: string,
): FileIconKind {
  const ext = filename?.split(".").pop()?.toLowerCase() ?? "";
  const mime = mimeType?.toLowerCase() ?? "";

  if (ext === "pdf" || mime === "application/pdf") return "pdf";
  if (
    ext === "doc" ||
    ext === "docx" ||
    ext === "rtf" ||
    ext === "odt" ||
    mime.includes("wordprocessingml") ||
    mime.includes("msword")
  ) {
    return "word";
  }
  if (
    ext === "xls" ||
    ext === "xlsx" ||
    ext === "csv" ||
    ext === "ods" ||
    mime.includes("spreadsheetml") ||
    mime.includes("ms-excel")
  ) {
    return "excel";
  }
  if (
    ext === "ppt" ||
    ext === "pptx" ||
    ext === "odp" ||
    ext === "key" ||
    mime.includes("presentationml") ||
    mime.includes("ms-powerpoint")
  ) {
    return "powerpoint";
  }
  if (
    ext === "txt" ||
    ext === "md" ||
    ext === "log" ||
    mime === "text/plain"
  ) {
    return "txt";
  }
  return "other";
}

const FILE_ICON_META: Record<
  FileIconKind,
  { badge: string; accent: string; tint: string }
> = {
  pdf: {
    badge: "PDF",
    accent: "#DC2626",
    tint: "rgba(220, 38, 38, 0.12)",
  },
  word: {
    badge: "DOC",
    accent: "#2563EB",
    tint: "rgba(37, 99, 235, 0.12)",
  },
  excel: {
    badge: "XLS",
    accent: "#16A34A",
    tint: "rgba(22, 163, 74, 0.12)",
  },
  powerpoint: {
    badge: "PPT",
    accent: "#EA580C",
    tint: "rgba(234, 88, 12, 0.12)",
  },
  txt: {
    badge: "TXT",
    accent: "#475569",
    tint: "rgba(71, 85, 105, 0.14)",
  },
  other: {
    badge: "FILE",
    accent: "#71717A",
    tint: "rgba(113, 113, 122, 0.14)",
  },
};

function getFileExtension(filename: string): string {
  const clean = filename.split(/[?#]/)[0] ?? filename;
  const parts = clean.split(".");
  return parts.length > 1 ? (parts.pop()?.toUpperCase() ?? "FILE") : "FILE";
}

export function FileTypeIcon(props: FileTypeIconProps) {
  const kind = () =>
    props.kind ?? detectFileIconKind(props.filename, props.mimeType);
  const meta = () => FILE_ICON_META[kind()];
  const badgeLabel = () => {
    if (kind() === "other" && props.filename) {
      const ext = getFileExtension(props.filename);
      return ext.slice(0, 4);
    }
    return meta().badge;
  };

  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      aria-label={`${badgeLabel()} file icon`}
      class={cn("h-12 w-10 shrink-0 select-none", props.class)}
    >
      <path
        d="M6 6C6 3.79086 7.79086 2 10 2H30L42 14V50C42 52.2091 40.2091 54 38 54H10C7.79086 54 6 52.2091 6 50V6Z"
        fill={meta().tint}
        stroke={meta().accent}
        stroke-width="2"
      />
      <path
        d="M30 2V10C30 12.2091 31.7909 14 34 14H42"
        stroke={meta().accent}
        stroke-width="2"
        stroke-linejoin="round"
      />
      <rect
        x="13"
        y="19"
        width="16"
        height="2.5"
        rx="1.25"
        fill={meta().accent}
        fill-opacity="0.35"
      />
      <rect
        x="13"
        y="25"
        width="22"
        height="2.5"
        rx="1.25"
        fill={meta().accent}
        fill-opacity="0.25"
      />
      <rect
        x="9"
        y="33"
        width="30"
        height="15"
        rx="4"
        fill={meta().accent}
      />
      <text
        x="24"
        y="43.5"
        text-anchor="middle"
        fill="#FFFFFF"
        font-size="9"
        font-weight="700"
        font-family="ui-sans-serif, system-ui, sans-serif"
        letter-spacing="0.4"
      >
        {badgeLabel()}
      </text>
    </svg>
  );
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  const mb = bytes / (1024 * 1024);
  return `${Number.isInteger(mb) ? mb : mb.toFixed(1)} MB`;
}

function inferMimeFromUrl(url: string): string {
  if (url.startsWith("data:")) {
    const match = /^data:([^;,]+)/i.exec(url);
    return match?.[1]?.toLowerCase() ?? "";
  }
  const clean = (url.split(/[?#]/)[0] ?? "").toLowerCase();
  if (/\.(png|jpe?g|gif|webp|avif|svg|bmp|ico)$/.test(clean)) {
    const ext = clean.split(".").pop() ?? "png";
    return ext === "svg" ? "image/svg+xml" : `image/${ext === "jpg" ? "jpeg" : ext}`;
  }
  if (clean.endsWith(".pdf")) return "application/pdf";
  if (clean.endsWith(".txt") || clean.endsWith(".md") || clean.endsWith(".log")) {
    return "text/plain";
  }
  if (clean.endsWith(".csv")) return "text/csv";
  if (clean.endsWith(".json")) return "application/json";
  if (clean.endsWith(".docx")) {
    return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  }
  if (clean.endsWith(".doc")) return "application/msword";
  if (clean.endsWith(".xlsx")) {
    return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  }
  if (clean.endsWith(".xls")) return "application/vnd.ms-excel";
  if (clean.endsWith(".pptx")) {
    return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
  }
  if (clean.endsWith(".ppt")) return "application/vnd.ms-powerpoint";
  return "";
}

function inferExtensionFromMime(mime: string): string {
  const m = mime.toLowerCase();
  if (m === "application/pdf") return "pdf";
  if (m === "text/plain") return "txt";
  if (m === "text/csv") return "csv";
  if (m === "application/json") return "json";
  if (m.startsWith("image/")) {
    const sub = m.slice(6).split("+")[0] ?? "png";
    return sub === "jpeg" ? "jpg" : sub;
  }
  if (m.includes("wordprocessingml")) return "docx";
  if (m.includes("msword")) return "doc";
  if (m.includes("spreadsheetml")) return "xlsx";
  if (m.includes("ms-excel")) return "xls";
  if (m.includes("presentationml")) return "pptx";
  if (m.includes("ms-powerpoint")) return "ppt";
  return "bin";
}

function extractNameFromUrl(url: string, mime?: string): string {
  if (url.startsWith("data:") || url.startsWith("blob:")) {
    const ext = inferExtensionFromMime(mime || inferMimeFromUrl(url));
    return `file.${ext}`;
  }
  try {
    const pathname = new URL(url, "http://localhost").pathname;
    const segment = decodeURIComponent(pathname.split("/").pop() ?? "");
    if (segment) return segment;
  } catch {
    const fallback = (url.split(/[?#]/)[0] ?? "").split("/").pop();
    if (fallback) return fallback;
  }
  return "file";
}

function resolveUploadItem(item: FileUploadItem): ResolvedFileEntry {
  if (typeof File !== "undefined" && item instanceof File) {
    return {
      raw: item,
      url: URL.createObjectURL(item),
      revokeOnCleanup: true,
      name: item.name,
      size: item.size,
      type: item.type || inferMimeFromUrl(item.name),
    };
  }

  if (typeof Blob !== "undefined" && item instanceof Blob) {
    const ext = inferExtensionFromMime(item.type);
    return {
      raw: item,
      url: URL.createObjectURL(item),
      revokeOnCleanup: true,
      name: `blob.${ext}`,
      size: item.size,
      type: item.type,
    };
  }

  if (typeof item === "string") {
    const mime = inferMimeFromUrl(item);
    return {
      raw: item,
      url: item,
      revokeOnCleanup: false,
      name: extractNameFromUrl(item, mime),
      size: undefined,
      type: mime,
    };
  }

  const remote = item as RemoteFileItem;
  const mime = remote.type || inferMimeFromUrl(remote.name || remote.url);
  return {
    raw: remote,
    url: remote.url,
    revokeOnCleanup: false,
    name: remote.name || extractNameFromUrl(remote.url, mime),
    size: remote.size,
    type: mime,
  };
}

function isImageEntry(entry: ResolvedFileEntry): boolean {
  return (
    entry.type.toLowerCase().startsWith("image/") ||
    /\.(png|jpe?g|gif|webp|avif|svg|bmp|ico)$/i.test(entry.name)
  );
}

function isPdfEntry(entry: ResolvedFileEntry): boolean {
  return (
    entry.type.toLowerCase() === "application/pdf" ||
    entry.name.toLowerCase().endsWith(".pdf")
  );
}

function isTextEntry(entry: ResolvedFileEntry): boolean {
  const ext = entry.name.split(".").pop()?.toLowerCase() ?? "";
  return (
    entry.type.toLowerCase().startsWith("text/") ||
    ["txt", "md", "log", "csv", "json", "xml", "yaml", "yml"].includes(ext)
  );
}

function matchesAccept(file: File, accept: string): boolean {
  const tokens = accept
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0 || tokens.includes("*/*")) return true;

  const mime = file.type.toLowerCase();
  const ext = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;

  return tokens.some((token) => {
    if (token.endsWith("/*")) {
      return mime.startsWith(token.slice(0, -1));
    }
    if (token.startsWith(".")) {
      return ext === token;
    }
    return mime === token;
  });
}

export function FileUpload(props: FileUploadProps) {
  const generatedId = createUniqueId();
  const inputId = () => props.id ?? generatedId;

  const maxFiles = () => Math.max(1, props.max ?? 1);
  const maxSize = () => props.maxSize ?? 5 * 1024 * 1024;
  const accept = () => props.accept ?? "*/*";
  const showPreview = () => props.showPreview !== false;
  const isPreviewEnabled = () => Boolean(props.isPreview);
  const isShowOnly = () => Boolean(props.isShowOnly);
  const isActionDisabled = () => Boolean(props.disabled || isShowOnly());

  const [internalItems, setInternalItems] = createSignal<FileUploadItem[]>(
    props.defaultValue ?? [],
  );
  const [isDragging, setIsDragging] = createSignal(false);
  const [internalError, setInternalError] = createSignal<string | null>(null);
  const [entries, setEntries] = createSignal<ResolvedFileEntry[]>([]);
  const [previewIndex, setPreviewIndex] = createSignal<number | null>(null);
  const [textContent, setTextContent] = createSignal<string | null>(null);

  let fileInputRef: HTMLInputElement | undefined;

  const isControlled = () => props.value !== undefined;
  const currentItems = () =>
    isControlled() ? (props.value ?? []) : internalItems();

  const effectiveError = () =>
    props.isInvalid && props.errorMessage
      ? props.errorMessage
      : internalError();

  const isInvalidState = () =>
    Boolean(props.isInvalid || internalError() !== null);

  createEffect(() => {
    const resolved = currentItems().map(resolveUploadItem);
    setEntries(resolved);

    onCleanup(() => {
      for (const entry of resolved) {
        if (entry.revokeOnCleanup) {
          URL.revokeObjectURL(entry.url);
        }
      }
    });
  });

  const activePreviewEntry = () => {
    const idx = previewIndex();
    if (idx === null) return null;
    return entries()[idx] ?? null;
  };

  createEffect(() => {
    const entry = activePreviewEntry();
    if (!entry || !isTextEntry(entry)) {
      setTextContent(null);
      return;
    }

    let cancelled = false;
    const loadText =
      typeof Blob !== "undefined" && entry.raw instanceof Blob
        ? entry.raw.text()
        : fetch(entry.url).then((r) => r.text());

    loadText
      .then((content) => {
        if (!cancelled) setTextContent(content);
      })
      .catch(() => {
        if (!cancelled) setTextContent("Unable to load text preview.");
      });

    onCleanup(() => {
      cancelled = true;
    });
  });

  function updateItems(next: FileUploadItem[]) {
    if (!isControlled()) {
      setInternalItems(next);
    }
    props.onChange?.(next);
  }

  function processIncoming(fileList: FileList | File[]) {
    if (isActionDisabled()) return;

    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const existing = maxFiles() === 1 ? [] : currentItems();
    const accepted: File[] = [];
    const rejections: FileUploadRejection[] = [];

    for (const file of incoming) {
      if (!matchesAccept(file, accept())) {
        rejections.push({
          file,
          reason: "invalid-type",
          message: `"${file.name}" is not a supported file format.`,
        });
        continue;
      }

      if (file.size > maxSize()) {
        rejections.push({
          file,
          reason: "file-too-large",
          message: `"${file.name}" exceeds the ${formatBytes(maxSize())} limit.`,
        });
        continue;
      }

      if (existing.length + accepted.length >= maxFiles()) {
        rejections.push({
          file,
          reason: "too-many-files",
          message: `Maximum ${maxFiles()} file(s) allowed.`,
        });
        continue;
      }

      accepted.push(file);
    }

    if (rejections.length > 0) {
      setInternalError(rejections[0]!.message);
      props.onReject?.(rejections);
    } else {
      setInternalError(null);
    }

    if (accepted.length > 0) {
      updateItems([...existing, ...accepted]);
    }
  }

  function removeFile(index: number) {
    if (isActionDisabled()) return;
    setInternalError(null);
    const next = currentItems().filter((_, idx) => idx !== index);
    updateItems(next);
  }

  function openPicker() {
    if (isActionDisabled()) return;
    fileInputRef?.click();
  }

  return (
    <div
      class={cn(
        "flex w-full flex-col space-y-2",
        props.classNames?.base,
        props.class,
      )}
    >
      <Show when={props.label !== undefined}>
        <label
          for={inputId()}
          class={cn(
            "text-sm font-medium leading-none tracking-[-0.01em] text-foreground",
            isInvalidState() && "text-destructive",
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

      <input
        ref={fileInputRef}
        id={inputId()}
        name={props.name}
        type="file"
        accept={accept()}
        multiple={maxFiles() > 1}
        disabled={isActionDisabled()}
        class="sr-only"
        onChange={(e) => {
          if (e.currentTarget.files) {
            processIncoming(e.currentTarget.files);
            e.currentTarget.value = "";
          }
        }}
      />

      {/* Dropzone Area (with previews rendered inside) */}
      <div
        role={isShowOnly() ? undefined : "button"}
        tabIndex={isActionDisabled() ? -1 : 0}
        aria-disabled={props.disabled ? "true" : undefined}
        aria-readonly={isShowOnly() ? "true" : undefined}
        aria-invalid={isInvalidState() ? "true" : undefined}
        onClick={openPicker}
        onKeyDown={(e) => {
          if (!isActionDisabled() && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            openPicker();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          if (!isActionDisabled()) setIsDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isActionDisabled()) setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (!isActionDisabled() && e.dataTransfer?.files) {
            processIncoming(e.dataTransfer.files);
          }
        }}
        class={cn(
          "flex flex-col items-center justify-center rounded-lg border border-dashed border-input bg-card transition-colors duration-150 focus-visible:border-foreground/50 focus-visible:outline-none focus-visible:ring-0",
          !isShowOnly() &&
            "cursor-pointer hover:border-foreground/45 hover:bg-muted/25",
          showPreview() && entries().length > 0
            ? "p-3"
            : "gap-2 px-4 py-6 text-center",
          isDragging() &&
            "border-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.06)]",
          isInvalidState() &&
            "border-destructive bg-destructive/[0.03] hover:border-destructive",
          props.disabled && "cursor-not-allowed opacity-50 hover:bg-card",
          props.classNames?.dropzone,
        )}
      >
        <Show
          when={showPreview() && entries().length > 0}
          fallback={
            <>
              <span
                class={cn(
                  "flex size-10 items-center justify-center rounded-lg bg-muted/80 text-muted-foreground transition-colors",
                  isDragging() &&
                    "bg-[hsl(var(--primary)/0.14)] text-[hsl(var(--primary))]",
                  isInvalidState() && "bg-destructive/12 text-destructive",
                )}
              >
                <UploadCloud class="size-5" />
              </span>

              <div class="space-y-0.5">
                <p
                  class={cn(
                    "text-sm font-medium text-foreground",
                    isInvalidState() && "text-destructive",
                  )}
                >
                  {isShowOnly()
                    ? "No files uploaded"
                    : (props.placeholder ?? "Click to upload or drag & drop")}
                </p>
                <Show when={!isShowOnly()}>
                  <p class="text-xs text-muted-foreground">
                    {maxFiles() > 1
                      ? `Up to ${maxFiles()} files · Max ${formatBytes(maxSize())} each`
                      : `Max file size ${formatBytes(maxSize())}`}
                  </p>
                </Show>
              </div>
            </>
          }
        >
          <div
            class={cn(
              "grid w-full gap-2.5",
              maxFiles() === 1 ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3",
              props.classNames?.previewGrid,
            )}
          >
            <For each={entries()}>
              {(entry, index) => {
                const isImg = () => isImageEntry(entry);
                return (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isPreviewEnabled()) {
                        setPreviewIndex(index());
                      } else if (!isActionDisabled() && maxFiles() === 1) {
                        openPicker();
                      }
                    }}
                    title={
                      isPreviewEnabled()
                        ? `Click to preview ${entry.name}`
                        : entry.name
                    }
                    class={cn(
                      "group relative overflow-hidden rounded-md border border-border/80 bg-muted/30 transition-colors",
                      (isPreviewEnabled() ||
                        (!isActionDisabled() && maxFiles() === 1)) &&
                        "cursor-pointer hover:border-foreground/40",
                      props.classNames?.previewItem,
                    )}
                  >
                    <div
                      class={cn(
                        "relative flex w-full items-center justify-center overflow-hidden bg-muted/40",
                        maxFiles() === 1
                          ? "aspect-video max-h-56"
                          : "aspect-square",
                      )}
                    >
                      <Show
                        when={isImg() && entry.url}
                        fallback={
                          <FileTypeIcon
                            filename={entry.name}
                            mimeType={entry.type}
                          />
                        }
                      >
                        <img
                          src={entry.url}
                          alt={entry.name}
                          class="h-full w-full object-cover"
                        />
                      </Show>

                      <Show when={isPreviewEnabled()}>
                        <div class="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-150 group-hover:bg-black/30 group-hover:opacity-100">
                          <span class="inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-[11px] font-medium text-white shadow-sm">
                            <Eye class="size-3" />
                            Preview
                          </span>
                        </div>
                      </Show>
                    </div>

                    <div class="flex items-center justify-between gap-2 bg-card/95 px-2 py-1.5">
                      <span class="truncate text-[11px] font-medium text-foreground">
                        {entry.name}
                      </span>
                      <Show when={entry.size !== undefined}>
                        <span class="shrink-0 font-mono text-[10px] text-muted-foreground">
                          {formatBytes(entry.size!)}
                        </span>
                      </Show>
                    </div>

                    <Show when={!isShowOnly()}>
                      <button
                        type="button"
                        aria-label={`Remove ${entry.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (previewIndex() === index()) {
                            setPreviewIndex(null);
                          }
                          removeFile(index());
                        }}
                        class="absolute right-1.5 top-1.5 z-10 inline-flex size-6 items-center justify-center rounded-md bg-black/65 text-white transition-opacity hover:bg-black/85 focus:outline-none"
                      >
                        <X class="size-3.5" />
                      </button>
                    </Show>
                  </div>
                );
              }}
            </For>

            {/* Compact "+ Add" tile inside dropzone when more files are allowed */}
            <Show
              when={
                !isShowOnly() &&
                maxFiles() > 1 &&
                entries().length < maxFiles()
              }
            >
              <div
                class={cn(
                  "flex aspect-square flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-input bg-muted/20 p-3 text-center text-muted-foreground transition-colors hover:border-foreground/45 hover:bg-muted/40 hover:text-foreground",
                  isDragging() &&
                    "border-[hsl(var(--primary))] text-[hsl(var(--primary))]",
                )}
              >
                <Plus class="size-5" />
                <span class="text-xs font-medium">Add file</span>
                <span class="text-[10px] opacity-75">
                  {entries().length}/{maxFiles()}
                </span>
              </div>
            </Show>
          </div>
        </Show>
      </div>

      <Show when={props.description !== undefined && !effectiveError()}>
        <p
          class={cn(
            "text-xs text-muted-foreground",
            props.classNames?.description,
          )}
        >
          {props.description}
        </p>
      </Show>

      <Show when={effectiveError()}>
        <p
          role="alert"
          class={cn("text-xs text-destructive", props.classNames?.errorMessage)}
        >
          {effectiveError()}
        </p>
      </Show>

      {/* Interactive File Preview Dialog */}
      <Dialog
        isOpen={activePreviewEntry() !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewIndex(null);
        }}
        size="3xl"
        backdrop="blur"
      >
        <DialogContent>
          {(onClose) => (
            <Show when={activePreviewEntry()}>
              {(entry) => (
                <>
                  <DialogHeader>
                    <div class="flex items-center gap-2 pr-4">
                      <span class="truncate text-base font-semibold">
                        {entry().name}
                      </span>
                      <Show when={entry().size !== undefined}>
                        <span class="shrink-0 rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground">
                          {formatBytes(entry().size!)}
                        </span>
                      </Show>
                    </div>
                  </DialogHeader>

                  <DialogBody class="py-2">
                    <Show when={isImageEntry(entry())}>
                      <div class="flex max-h-[70vh] items-center justify-center overflow-hidden rounded-md bg-muted/40 p-2">
                        <img
                          src={entry().url}
                          alt={entry().name}
                          class="max-h-[68vh] w-auto rounded-md object-contain"
                        />
                      </div>
                    </Show>

                    <Show when={isPdfEntry(entry())}>
                      <iframe
                        src={entry().url}
                        title={entry().name}
                        class="h-[72vh] w-full rounded-md border border-border/80 bg-white"
                      />
                    </Show>

                    <Show when={isTextEntry(entry())}>
                      <pre class="max-h-[65vh] overflow-auto rounded-md border border-border/80 bg-muted/40 p-4 font-mono text-xs leading-relaxed text-foreground">
                        <code>{textContent() ?? "Loading preview..."}</code>
                      </pre>
                    </Show>

                    <Show
                      when={
                        !isImageEntry(entry()) &&
                        !isPdfEntry(entry()) &&
                        !isTextEntry(entry())
                      }
                    >
                      <div class="flex flex-col items-center justify-center gap-3 rounded-md border border-border/70 bg-muted/30 px-6 py-12 text-center">
                        <FileTypeIcon
                          filename={entry().name}
                          mimeType={entry().type}
                          class="h-16 w-14"
                        />
                        <div class="space-y-1">
                          <p class="text-sm font-semibold text-foreground">
                            {entry().name}
                          </p>
                          <p class="text-xs text-muted-foreground">
                            {entry().type || "Document file"}
                            {entry().size !== undefined
                              ? ` · ${formatBytes(entry().size!)}`
                              : ""}
                          </p>
                          <p class="pt-1 text-xs text-muted-foreground">
                            Inline browser preview is not available for this file
                            type. You can open or download it below.
                          </p>
                        </div>
                      </div>
                    </Show>
                  </DialogBody>

                  <DialogFooter>
                    <a
                      href={entry().url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" color="secondary" size="sm">
                        <ExternalLink class="size-3.5" />
                        Open Tab
                      </Button>
                    </a>
                    <a href={entry().url} download={entry().name}>
                      <Button color="primary" size="sm">
                        <Download class="size-3.5" />
                        Download
                      </Button>
                    </a>
                    <Button
                      variant="ghost"
                      color="secondary"
                      size="sm"
                      onClick={onClose}
                    >
                      Close
                    </Button>
                  </DialogFooter>
                </>
              )}
            </Show>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
