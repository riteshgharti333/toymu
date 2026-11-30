import Link from "next/link";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-heading focus-visible:ring-offset-2";

/* ---------- 1. ActionButton (the unique one) ---------- */
type ActionSize = "sm" | "md";

type ActionProps = {
  href: string;
  children: React.ReactNode;
  tabIndex?: number;
  className?: string;
  size?: ActionSize;
};

const actionSizes: Record<
  ActionSize,
  { wrap: string; circle: string; icon: string }
> = {
  sm: {
    wrap: "min-h-[44px] gap-3 py-1 pl-5 pr-1 text-[12px]",
    circle: "h-8 w-8",
    icon: "h-3.5 w-3.5",
  },
  md: {
    wrap: "min-h-[56px] gap-4 py-1.5 pl-7 pr-1.5 text-sm",
    circle: "h-11 w-11",
    icon: "h-4 w-4",
  },
};

export function ActionButton({
  href,
  children,
  tabIndex,
  className = "",
  size = "md",
}: ActionProps) {
  const s = actionSizes[size];
  return (
    <Link
      href={href}
      tabIndex={tabIndex}
      className={`group pointer-events-auto relative inline-flex items-center overflow-hidden rounded-full bg-marigold font-bold text-night active:scale-[0.97] ${s.wrap} ${focusRing} ${className}`}
    >
      <span
        aria-hidden
        className="absolute left-1/2 top-full h-[320%] w-[130%] -translate-x-1/2 rounded-[42%] bg-sprout transition-[top,transform] duration-700 ease-out group-hover:top-[-100%] group-hover:rotate-45 group-focus-visible:top-[-100%] motion-reduce:transition-none"
      />
      <span className="relative">{children}</span>
      <span
        aria-hidden
        className={`relative grid place-items-center rounded-[50%_50%_50%_8px] bg-night text-white transition-[border-radius,transform] duration-500 group-hover:rotate-45 group-hover:rounded-[50%_8px_50%_50%] ${s.circle}`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`transition-transform duration-500 group-hover:-rotate-45 ${s.icon}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

/* ---------- 2. SecondaryButton (glass / outline) ---------- */
type SecondaryProps = {
  href: string;
  children: React.ReactNode;
  tabIndex?: number;
  /** "light" = on white page, "dark" = on photo/green */
  tone?: "light" | "dark";
  className?: string;
};

export function SecondaryButton({
  href,
  children,
  tabIndex,
  tone = "dark",
  className = "",
}: SecondaryProps) {
  const styles =
    tone === "dark"
      ? "border-white/35 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-night"
      : "border-heading/30 text-heading hover:bg-heading hover:text-white";

  return (
    <Link
      href={href}
      tabIndex={tabIndex}
      className={`pointer-events-auto inline-flex min-h-[56px] items-center rounded-full border px-7 text-sm font-bold transition-colors ${styles} ${focusRing} ${className}`}
    >
      {children}
    </Link>
  );
}

/* ---------- 3. GhostButton (text only) ---------- */
type GhostProps = {
  href: string;
  children: React.ReactNode;
  tabIndex?: number;
  className?: string;
};

export function GhostButton({
  href,
  children,
  tabIndex,
  className = "",
}: GhostProps) {
  return (
    <Link
      href={href}
      tabIndex={tabIndex}
      className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-semibold text-body transition-colors hover:bg-heading/10 hover:text-heading ${focusRing} ${className}`}
    >
      {children}
    </Link>
  );
}
