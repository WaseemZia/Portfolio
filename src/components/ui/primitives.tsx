import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------
   Buttons & links
------------------------------------------------------------------- */
type Variant = "primary" | "outline" | "text";

const variants: Record<Variant, string> = {
  primary:
    "h-12 gap-5 rounded-full bg-ice pl-6 pr-2 text-[0.85rem] font-medium text-night-950 shadow-[0_10px_40px_-12px_rgb(120_170_255/0.7)] hover:bg-ice-strong",
  outline:
    "h-11 gap-4 rounded-full border border-line-strong bg-night-900/30 pl-5 pr-2 text-[0.82rem] font-medium text-fg backdrop-blur hover:border-ice/50 hover:bg-white/[0.04]",
  text: "h-11 gap-3 text-[0.85rem] font-medium text-fg",
};

const base = "group relative inline-flex items-center whitespace-nowrap transition-all duration-500 ease-out-expo select-none";

function ArrowBadge({ variant }: { variant: Variant }) {
  if (variant === "text") {
    return (
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    );
  }
  return (
    <span
      className={cn(
        "relative grid h-8 w-8 place-items-center overflow-hidden rounded-full",
        variant === "primary" ? "bg-night-950/10" : "bg-white/[0.06]",
      )}
    >
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-5 group-hover:-translate-y-5" />
      <ArrowUpRight className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  children,
  arrow = true,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link className={cn(base, variants[variant], !arrow && "pr-6", className)} {...props}>
      {variant === "text" ? (
        <span className="relative">
          {children}
          <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left bg-line-strong" />
          <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-ice transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
        </span>
      ) : (
        <span>{children}</span>
      )}
      {arrow && <ArrowBadge variant={variant} />}
    </Link>
  );
}

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/* ------------------------------------------------------------------
   Labels & headings
------------------------------------------------------------------- */

/** "— CREATIVE DEVELOPER" style eyebrow with a leading rule. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-4", className)}>
      <span className="h-px w-9 bg-fg-subtle" aria-hidden="true" />
      {children}
    </p>
  );
}

/** "01 / EXPLORE MY SERVICES" numbered section label. */
export function SectionLabel({ index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("label", className)}>
      <span className="text-fg">{index}</span>
      <span className="mx-2 text-fg-subtle">/</span>
      {children}
    </p>
  );
}

/** Two-line heading: first line white, second line ice gradient. */
export function TwoLineTitle({
  lines,
  className,
  as: Tag = "h2",
}: {
  lines: [string, string];
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn("font-light tracking-[-0.04em] text-fg", className)}>
      <span className="block">{lines[0]}</span>
      <span className="text-ice-gradient block pb-[0.08em]">{lines[1]}</span>
    </Tag>
  );
}

/* ------------------------------------------------------------------
   CSS-driven entrance (above the fold — runs before hydration)
------------------------------------------------------------------- */
const introDelay = (s: number) => `calc(var(--intro) + ${s}s)`;

export function CssRevealText({
  text,
  className,
  wordClassName,
  delay = 0,
  afterIntro = true,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  afterIntro?: boolean;
}) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className={className} aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
            <span
              className={cn("css-word", wordClassName)}
              style={{ ["--d" as string]: afterIntro ? introDelay(delay + i * 0.07) : `${delay + i * 0.07}s` }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

export function CssFade({
  children,
  delay = 0,
  className,
  afterIntro = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  afterIntro?: boolean;
}) {
  return (
    <div className={cn("css-fade", className)} style={{ ["--d" as string]: afterIntro ? introDelay(delay) : `${delay}s` }}>
      {children}
    </div>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white/[0.025] px-3 py-1 text-[0.7rem] text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** "E-commerce development / 3D & motion / Responsive design" */
export function SlashList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-fg-muted", className)}>
      {items.map((it, i) => (
        <li key={it} className="flex items-center gap-3">
          {i > 0 && <span className="text-fg-subtle">/</span>}
          {it}
        </li>
      ))}
    </ul>
  );
}
