import { createUniqueId } from "solid-js";
import { cn } from "@kain-ui/ui";

export interface KainLogoProps {
  class?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

const MARK_SIZE = {
  sm: "size-6",
  md: "size-7",
  lg: "size-9",
} as const;

const TEXT_SIZE = {
  sm: "text-sm",
  md: "text-[16px]",
  lg: "text-xl",
} as const;

export function KainLogo(props: KainLogoProps) {
  const uid = createUniqueId();
  const size = () => props.size ?? "md";
  const bgId = `kain-bg-${uid}`;
  const topId = `kain-top-${uid}`;
  const botId = `kain-bot-${uid}`;

  return (
    <span class={cn("inline-flex items-center gap-2 select-none", props.class)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        class={cn(MARK_SIZE[size()], "shrink-0 shadow-xs rounded-[7px]")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={bgId}
            x1="6"
            y1="4"
            x2="58"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stop-color="#18181B" />
            <stop offset="100%" stop-color="#09090B" />
          </linearGradient>
          <linearGradient
            id={topId}
            x1="28"
            y1="14"
            x2="48"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stop-color="#38BDF8" />
            <stop offset="100%" stop-color="#006FEE" />
          </linearGradient>
          <linearGradient
            id={botId}
            x1="28"
            y1="30"
            x2="50"
            y2="50"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stop-color="#006FEE" />
            <stop offset="100%" stop-color="#60A5FA" />
          </linearGradient>
        </defs>

        <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="14.25"
          stroke="white"
          stroke-opacity="0.12"
          stroke-width="1.5"
        />
        <rect x="16" y="14" width="9" height="36" rx="4.5" fill="#FAFAFA" />
        <path
          d="M45.6 15.2C47.4 13.5 50.3 14.8 50.3 17.3C50.3 18.2 49.9 19 49.3 19.6L34.2 33.4C32.4 35.1 29.5 33.8 29.5 31.3C29.5 30.4 29.9 29.6 30.5 29L45.6 15.2Z"
          fill={`url(#${topId})`}
        />
        <path
          d="M30.4 33.8C28.8 32 30.1 29.2 32.5 29.2C33.4 29.2 34.2 29.6 34.8 30.2L49.4 45.2C51 46.9 49.8 49.8 47.4 49.8C46.5 49.8 45.7 49.4 45.1 48.8L30.4 33.8Z"
          fill={`url(#${botId})`}
        />
        <circle cx="32.2" cy="31.5" r="2.2" fill="#FFFFFF" fill-opacity="0.88" />
      </svg>

      {props.showWordmark !== false && (
        <span
          class={cn(
            "font-semibold tracking-[-0.03em] text-foreground",
            TEXT_SIZE[size()],
          )}
        >
          kain
          <span class="ml-0.5 font-medium text-[#006FEE]">ui</span>
        </span>
      )}
    </span>
  );
}
