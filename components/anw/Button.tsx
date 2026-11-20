import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant = "gold" | "outline" | "ghost" | "ink" | "paper" | "copper";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-3 text-center no-underline transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2";

const VARIANTS: Record<ButtonVariant, string> = {
  // Night surfaces
  gold: "bg-gold text-night font-semibold tracking-[0.04em] hover:bg-gold-light hover:text-night",
  outline: "border border-gold text-gold tracking-[0.06em] hover:bg-gold/10 hover:text-gold-light",
  ghost:
    "border border-parchment/40 text-parchment tracking-[0.04em] hover:border-parchment/70 hover:bg-parchment/5 hover:text-parchment",
  // Paper surfaces: typed, like a form posted by hand
  ink: "bg-ink text-parchment font-mono text-[13px] uppercase tracking-[0.16em] hover:bg-ink-lift hover:text-parchment",
  paper:
    "border border-ink text-ink font-mono text-[13px] uppercase tracking-[0.14em] hover:bg-ink/5 hover:text-ink",
  copper: "bg-copper-deep text-parchment font-mono text-[13px] uppercase tracking-[0.14em] hover:bg-copper hover:text-parchment",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 text-[14px]",
  md: "min-h-12 px-6 text-[15px]",
  lg: "min-h-[52px] px-7 text-[15px]",
};

export function buttonClasses(variant: ButtonVariant = "gold", size: ButtonSize = "md", className?: string) {
  // Size first so typed (mono) variants can set their own smaller text.
  return cn(BASE, SIZES[size], VARIANTS[variant], className);
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ButtonLink({
  href,
  variant = "gold",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant = "gold",
  size = "md",
  arrow = false,
  className,
  children,
  type = "button",
  ...rest
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** A quiet text link with a trailing arrow: "Enter the hall →". */
export function TextLink({
  href,
  children,
  tone = "gold",
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: "gold" | "copper";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-[14px] tracking-[0.06em] no-underline transition-colors",
        tone === "gold" ? "text-gold hover:text-gold-light" : "text-copper-deep hover:text-ink",
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
