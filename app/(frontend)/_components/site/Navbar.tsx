"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { navItems } from "../../data/nav-data";
import Image from "next/image";
import { ActionButton } from "../ui/Buttons";

const brandName = "Toymu Foundation";
const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 36,
  mass: 0.8,
} as const;
const DESKTOP_QUERY = "(min-width: 1180px)";

const links: (typeof navItems)[number][] = [
  ...navItems,
  { label: "Contact Us", href: "/contact-us" } as (typeof navItems)[number],
];

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#006B38] focus-visible:ring-offset-2";

const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const uid = useId();

  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accordion, setAccordion] = useState<string | null>(null);
  const [condensed, setCondensed] = useState(false);
  const [origin, setOrigin] = useState("calc(100% - 40px) 40px");

  const headerRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const pointer = useRef<string>("mouse");

  const activeItem = links.find((i) => i.label === open && i.children);

  const isCurrent = (href?: string) =>
    !!href &&
    (href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`));

  const sectionIsCurrent = (item: (typeof links)[number]) =>
    isCurrent(item.href) || !!item.children?.some((c) => isCurrent(c.href));

  const cancelClose = () => clearTimeout(closeTimer.current);
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(null), 320);
  };

  const closeAll = useCallback(() => {
    clearTimeout(closeTimer.current);
    setOpen(null);
    setHovered(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => closeAll(), [pathname, closeAll]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Scroll: progress line + condense only (no auto-hide)
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useMotionValueEvent(scrollY, "change", (y) => {
    setCondensed(y > 24);
  });

  // Outside tap and Escape
  useEffect(() => {
    if (!open && !mobileOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!headerRef.current?.contains(t) && !sheetRef.current?.contains(t))
        setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) toggleRef.current?.focus();
      else if (open)
        headerRef.current
          ?.querySelector<HTMLElement>('[data-trigger][aria-expanded="true"]')
          ?.focus();
      closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, mobileOpen, closeAll]);

  // Mobile sheet: lock scroll, trap focus, close if the screen grows
  useEffect(() => {
    if (!mobileOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const nodes = [headerRef.current, sheetRef.current]
        .flatMap((el) =>
          Array.from(
            el?.querySelectorAll<HTMLElement>("a[href], button") ?? [],
          ),
        )
        .filter(
          (el) => el.getClientRects().length > 0 && !el.closest("[inert]"),
        );
      if (!nodes.length) return;
      const i = nodes.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? i <= 0
          ? nodes.length - 1
          : i - 1
        : i === nodes.length - 1
          ? 0
          : i + 1;
      e.preventDefault();
      nodes[next].focus();
    };
    const media = window.matchMedia(DESKTOP_QUERY);
    const onResize = () => media.matches && setMobileOpen(false);

    document.addEventListener("keydown", onTab);
    media.addEventListener("change", onResize);
    return () => {
      root.style.overflow = previous;
      document.removeEventListener("keydown", onTab);
      media.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  const toggleMobile = () => {
    const r = toggleRef.current?.getBoundingClientRect();
    if (r) setOrigin(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`);
    setOpen(null);
    setMobileOpen((v) => !v);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Page dim behind the desktop panel */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none fixed inset-0 z-40 hidden bg-[#062B1A]/25 min-[1180px]:block"
          />
        )}
      </AnimatePresence>

      {/* Sticky header — always visible */}
      <header
        ref={headerRef}
        onBlur={(e) => {
          if (
            e.relatedTarget &&
            !e.currentTarget.contains(e.relatedTarget as Node)
          )
            setOpen(null);
        }}
        className="pointer-events-none sticky top-0 z-[60] h-[84px]"
      >
        <motion.div
          initial={false}
          animate={{
            maxWidth: condensed ? 1136 : 1232,
            top: condensed ? 8 : 14,
          }}
          transition={SPRING}
          className="absolute inset-x-3 mx-auto sm:inset-x-5"
        >
          <div
            onPointerEnter={cancelClose}
            onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
            className={cx(
              "pointer-events-auto relative overflow-hidden rounded-[30px] border transition-[background-color,border-color,box-shadow] duration-300",
              mobileOpen
                ? "border-transparent bg-transparent"
                : activeItem
                  ? "border-[#006B38]/10 bg-white shadow-[0_30px_70px_-24px_rgba(6,43,26,0.45)]"
                  : "border-[#006B38]/10 bg-white/85 shadow-[0_12px_34px_-18px_rgba(6,43,26,0.35)] backdrop-blur-xl",
            )}
          >
            <nav
              aria-label="Main"
              className="relative flex h-[60px] items-center justify-between gap-3 pl-3 pr-2"
            >
              {/* Brand — image only */}
              <Link
                href="/"
                onClick={closeAll}
                className={cx("flex shrink-0 items-center", focusRing)}
              >
                <Image
                  src="/toymu-logo.png"
                  alt={`${brandName} logo`}
                  width={120}
                  height={40}
                  className="h-10 w-auto object-contain"
                  priority
                />
              </Link>

              {/* Desktop links — all caps */}
              <LayoutGroup id={`${uid}-bar`}>
                <ul
                  onPointerLeave={() => setHovered(null)}
                  className="hidden items-center min-[1180px]:flex"
                >
                  {links.map((item, index) => {
                    const isOpen = open === item.label;
                    const lit = hovered ? hovered === item.label : isOpen;
                    const current = sectionIsCurrent(item);
                    const className = cx(
                      "relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-[12px] font-semibold uppercase tracking-wide transition-colors",
                      lit || current ? "text-primary" : "text-body",
                      focusRing,
                    );
                    const inner = (
                      <>
                        {lit && (
                          <motion.span
                            layoutId="bar-highlight"
                            transition={SPRING}
                            className="absolute inset-0 bg-[#E6F5CF]"
                            style={{ borderRadius: 999 }}
                          />
                        )}
                        <span className="relative">{item.label}</span>
                        {item.children && (
                          <motion.span
                            aria-hidden
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.2, ease: EASE }}
                            className="relative text-sm leading-none opacity-60"
                          >
                            +
                          </motion.span>
                        )}
                        {current && (
                          <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#006B38]" />
                        )}
                      </>
                    );

                    return (
                      <li key={item.label}>
                        {item.children ? (
                          <button
                            type="button"
                            data-trigger
                            id={`${uid}-trigger-${index}`}
                            aria-expanded={isOpen}
                            aria-controls={isOpen ? `${uid}-panel` : undefined}
                            onPointerDown={(e) =>
                              (pointer.current = e.pointerType)
                            }
                            onPointerEnter={(e) => {
                              if (e.pointerType !== "mouse") return;
                              cancelClose();
                              setHovered(item.label);
                              setOpen(item.label);
                            }}
                            onClick={(e) => {
                              cancelClose();
                              const mouse =
                                e.detail > 0 && pointer.current === "mouse";
                              setOpen(!mouse && isOpen ? null : item.label);
                            }}
                            onKeyDown={(e) => {
                              if (e.key !== "ArrowDown") return;
                              e.preventDefault();
                              setOpen(item.label);
                              requestAnimationFrame(() =>
                                requestAnimationFrame(() =>
                                  headerRef.current
                                    ?.querySelector<HTMLElement>(
                                      "[data-panel-link]",
                                    )
                                    ?.focus(),
                                ),
                              );
                            }}
                            className={cx(className, "cursor-pointer")}
                          >
                            {inner}
                          </button>
                        ) : (
                          <Link
                            href={item.href!}
                            aria-current={
                              isCurrent(item.href) ? "page" : undefined
                            }
                            onClick={closeAll}
                            onPointerEnter={(e) => {
                              if (e.pointerType !== "mouse") return;
                              setHovered(item.label);
                              closeSoon();
                            }}
                            className={className}
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </LayoutGroup>

              {/* Actions */}
              <div className="flex shrink-0 items-center gap-1.5">
                <ActionButton
                  href="/donate"
                  size="sm"
                  className="hidden h-11 min-h-11 px-5 text-[12px] min-[1180px]:inline-flex"
                >
                  Donate Now
                </ActionButton>

                <button
                  ref={toggleRef}
                  type="button"
                  onClick={toggleMobile}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  aria-controls={mobileOpen ? `${uid}-sheet` : undefined}
                  className={cx(
                    "relative h-11 w-11 shrink-0 cursor-pointer rounded-full transition-colors min-[1180px]:hidden",
                    mobileOpen
                      ? "bg-white/10 text-white"
                      : "bg-[#006B38] text-white",
                    focusRing,
                  )}
                >
                  {[-4, 4].map((offset) => (
                    <motion.span
                      key={offset}
                      aria-hidden
                      initial={false}
                      animate={{
                        y: mobileOpen ? 0 : offset,
                        rotate: mobileOpen ? (offset < 0 ? 45 : -45) : 0,
                      }}
                      transition={SPRING}
                      className="absolute left-[13px] top-[21px] h-0.5 w-[18px] rounded-full bg-current"
                    />
                  ))}
                </button>
              </div>
            </nav>

            {/* Panel — smooth fade only, no height snap */}
            <AnimatePresence initial={false}>
              {activeItem && (
                <motion.div
                  key="panel"
                  id={`${uid}-panel`}
                  role="region"
                  aria-label={activeItem.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="hidden min-[1180px]:block"
                >
                  <Panel
                    key={activeItem.label}
                    item={activeItem}
                    isCurrent={isCurrent}
                    onNavigate={closeAll}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reading progress */}
            {!mobileOpen && (
              <motion.span
                aria-hidden
                style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
                className="absolute inset-x-7 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#006B38] to-[#9BCB3C]"
              />
            )}
          </div>
        </motion.div>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={sheetRef}
            id={`${uid}-sheet`}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: `circle(0% at ${origin})` }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { clipPath: `circle(150% at ${origin})` }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: `circle(0% at ${origin})` }
            }
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex h-[100dvh] flex-col bg-[#062B1A] text-white min-[1180px]:hidden"
          >
            <nav
              aria-label="Mobile"
              className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-[96px] sm:px-12"
            >
              <motion.ul
                initial="hide"
                animate="show"
                variants={{
                  show: {
                    transition: { staggerChildren: 0.045, delayChildren: 0.2 },
                  },
                }}
                className="mx-auto max-w-2xl"
              >
                {links.map((item, index) => {
                  const expanded = accordion === item.label;
                  const current = sectionIsCurrent(item);
                  const rowClass = cx(
                    "flex min-h-[60px] w-full items-center justify-between gap-4 py-2 text-left font-heading text-[clamp(1.6rem,6.5vw,2.5rem)] font-bold uppercase leading-tight tracking-tight outline-none focus-visible:underline",
                    expanded || current ? "text-sprout" : "text-white",
                  );
                  return (
                    <motion.li
                      key={item.label}
                      variants={{
                        hide: { opacity: 0, y: 24 },
                        show: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: EASE },
                        },
                      }}
                      className="border-b border-white/10"
                    >
                      {item.children ? (
                        <>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={
                              expanded ? `${uid}-sub-${index}` : undefined
                            }
                            onClick={() =>
                              setAccordion(expanded ? null : item.label)
                            }
                            className={cx(rowClass, "cursor-pointer")}
                          >
                            {item.label}
                            <motion.span
                              aria-hidden
                              animate={{ rotate: expanded ? 45 : 0 }}
                              transition={{ duration: 0.2, ease: EASE }}
                              className={cx(
                                "grid h-10 w-10 shrink-0 place-items-center rounded-full text-2xl font-normal",
                                expanded
                                  ? "bg-[#C9F26B] text-[#062B1A]"
                                  : "bg-white/10",
                              )}
                            >
                              +
                            </motion.span>
                          </button>
                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.div
                                id={`${uid}-sub-${index}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: EASE }}
                                className="overflow-hidden"
                              >
                                <ul className="grid gap-2 pb-5 pt-1 sm:grid-cols-2">
                                  {item.children.map((child) => (
                                    <li key={child.href}>
                                      <Link
                                        href={child.href}
                                        onClick={closeAll}
                                        aria-current={
                                          isCurrent(child.href)
                                            ? "page"
                                            : undefined
                                        }
                                        className="flex h-full min-h-[48px] items-center rounded-[18px_18px_18px_4px] bg-white/[0.07] px-4 py-3 text-[15px] font-medium text-white/90 outline-none transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#C9F26B] aria-[current=page]:bg-[#C9F26B] aria-[current=page]:text-[#062B1A]"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href!}
                          onClick={closeAll}
                          aria-current={
                            isCurrent(item.href) ? "page" : undefined
                          }
                          className={rowClass}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
              className="border-t border-white/10 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-12"
            >
              <div className="mx-auto flex max-w-2xl gap-3">
                <Link
                  href="/admin"
                  onClick={closeAll}
                  className="grid h-12 place-items-center rounded-full border border-white/25 px-6 text-sm font-semibold uppercase tracking-wide outline-none focus-visible:ring-2 focus-visible:ring-[#C9F26B]"
                >
                  Admin
                </Link>
                <ActionButton href="/donate" className="h-12 min-h-12 flex-1">
                  Donate Now
                </ActionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

/* Desktop panel */
function Panel({
  item,
  isCurrent,
  onNavigate,
}: {
  item: (typeof navItems)[number];
  isCurrent: (href?: string) => boolean;
  onNavigate: () => void;
}) {
  const children = item.children ?? [];
  const [preview, setPreview] = useState<number | null>(null);
  const shown = preview === null ? item.label : children[preview].label;
  const shapes = [
    "64px 20px 64px 20px",
    "20px 72px 20px 72px",
    "72px 72px 20px 72px",
    "20px 72px 72px 72px",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE, delay: 0.04 }}
      className="grid max-h-[calc(100dvh-110px)] grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] gap-4 overflow-y-auto p-3 pt-1"
    >
      <motion.div
        aria-hidden
        initial={false}
        animate={{ borderRadius: shapes[(preview ?? 0) % shapes.length] }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative flex min-h-[220px] items-end overflow-hidden bg-[#006B38] p-7"
      >
        <motion.svg
          viewBox="0 0 200 200"
          initial={false}
          animate={{ rotate: (preview ?? 0) * 14 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute -right-10 -top-12 h-64 w-64 text-[#C9F26B] opacity-30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M30 170C30 80 90 30 175 25C170 110 120 170 30 170ZM30 170L150 50" />
          <path d="M60 140V95M60 140H105M88 112V68M88 112H135M116 84V48M116 84H156" />
        </motion.svg>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={shown}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="relative break-words font-heading text-[32px] font-bold uppercase leading-[1.1] tracking-tight text-white"
          >
            {shown}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      <ul
        onPointerLeave={() => setPreview(null)}
        className={cx(
          "grid content-center gap-1 py-2",
          children.length > 4 && "grid-cols-2",
        )}
      >
        {children.map((child, i) => (
          <motion.li
            key={child.href}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 + i * 0.03, duration: 0.35, ease: EASE }}
          >
            <Link
              href={child.href}
              data-panel-link
              onClick={onNavigate}
              onPointerEnter={() => setPreview(i)}
              onFocus={() => setPreview(i)}
              aria-current={isCurrent(child.href) ? "page" : undefined}
              className="group relative flex min-h-[56px] items-center gap-3.5 rounded-2xl px-4 py-3 text-[15px] font-semibold text-night outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#006B38] aria-[current=page]:text-primary"
            >
              {preview === i && (
                <motion.span
                  layoutId="panel-highlight"
                  transition={SPRING}
                  className="absolute inset-0 bg-[#E6F5CF]"
                  style={{ borderRadius: 16 }}
                />
              )}
              <span
                aria-hidden
                className="relative h-3 w-3 shrink-0 rounded-[50%_50%_50%_2px] bg-[#006B38]/25 transition-all duration-300 group-hover:rotate-45 group-hover:scale-125 group-hover:bg-[#006B38] group-aria-[current=page]:bg-[#006B38]"
              />
              <span className="relative">{child.label}</span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
