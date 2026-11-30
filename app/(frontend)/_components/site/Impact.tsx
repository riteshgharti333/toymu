"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const STATS = [
  {
    value: 30,
    suffix: " +",
    label: "Years of Service",
    note: "Working since 1994",
  },
  {
    value: 100000,
    suffix: " +",
    label: "People Reached",
    note: "Across all programs",
  },
  {
    value: 12,
    suffix: " +",
    label: "Communities Supported",
    note: "In the Hill Tracts",
  },
  {
    value: 7,
    suffix: "",
    label: "Upazilas Reached",
    note: "Direct program coverage",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Impact() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      {/* Impact shape — rising growth / progress line */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] text-primary opacity-[0.06] sm:h-[640px] sm:w-[640px]"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* ascending bars */}
          <rect x="90" y="440" width="44" height="80" strokeWidth="1.4" />
          <rect x="160" y="380" width="44" height="140" strokeWidth="1.4" />
          <rect x="230" y="320" width="44" height="200" strokeWidth="1.4" />
          <rect x="300" y="250" width="44" height="270" strokeWidth="1.4" />
          <rect x="370" y="180" width="44" height="340" strokeWidth="1.4" />
          <rect x="440" y="110" width="44" height="410" strokeWidth="1.4" />

          {/* growth line zigzagging up through the bars */}
          <path
            d="M110 480 L180 420 L250 360 L320 290 L390 220 L460 150"
            strokeWidth="1.8"
            strokeDasharray="6 6"
          />

          {/* arrowhead at the end */}
          <path d="M460 150 L480 140 M460 150 L470 170" strokeWidth="2" />

          {/* sparkline dots on the line */}
          {[
            [110, 480],
            [180, 420],
            [250, 360],
            [320, 290],
            [390, 220],
            [460, 150],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="4"
              fill="currentColor"
              stroke="none"
            />
          ))}

          {/* baseline */}
          <line x1="70" y1="520" x2="500" y2="520" strokeWidth="1" />
        </g>
      </svg>
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
        {/* ─── Header ─────────────────────────────────────── */}
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-primary"
            >
              <span
                aria-hidden
                className="h-2.5 w-2.5 rotate-45 rounded-[50%_50%_50%_2px] bg-primary"
              />
              Our Impact
            </motion.p>

            <motion.div
              ref={headingRef}
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="impact-heading"
              className="space-y-1 sm:space-y-2"
            >
              <WordReveal
                as="h2"
                text="Making a Lasting"
                show={headingInView}
                animationKey="impact-l1"
                direction="right"
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-night [text-wrap:balance]"
              />
              <WordReveal
                as="h2"
                text="Difference"
                show={headingInView}
                animationKey="impact-l2"
                direction="left"
                delayMs={140}
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-primary [text-wrap:balance]"
              />
            </motion.div>
          </div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-[52ch] text-[15px] leading-[1.75] text-body sm:text-base"
          >
            Since 1994, TOYMU has worked alongside marginalized communities in
            the Chittagong Hill Tracts to improve lives, strengthen resilience
            and promote sustainable development.
          </motion.p>
        </div>

        {/* ─── Two-column body ───────────────────────────── */}
        <div className="mt-14 grid gap-10 sm:mt-16 lg:mt-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Left — image */}
          <motion.figure
            {...fadeUp}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px_26px_26px_6px] bg-night ring-1 ring-night/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&h=1200&fit=crop&q=80"
              alt="Community members gathered in the Chittagong Hill Tracts"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-night/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-sprout" />
                On the ground
              </span>
              <p className="mt-3 max-w-[28ch] font-heading text-lg font-semibold leading-snug text-white sm:text-xl">
                Thirty years of listening, building and handing over.
              </p>
            </figcaption>
          </motion.figure>

          {/* Right — stat stack */}
          <div className="flex flex-col justify-center">
            <ul role="list" className="flex flex-col gap-6 sm:gap-7">
              {STATS.map((stat, index) => (
                <motion.li
                  key={stat.label}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
                  className="grid grid-cols-[minmax(0,auto)_1fr] items-center gap-x-6 border-b border-night/10 pb-6 sm:gap-x-8 sm:pb-7 last:border-b-0 last:pb-0"
                >
                  <StatNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    delay={index * 0.15}
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-primary sm:text-xs">
                      {stat.label}
                    </span>
                    <span className="mt-1 block text-[12px] leading-snug text-body/60 sm:text-[13px]">
                      {stat.note}
                    </span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* ─── Supporting copy + CTA ──────────────────────── */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 max-w-[62ch] text-[15px] leading-[1.8] text-body/85 sm:mt-16 sm:text-base"
        >
          Through community-driven initiatives, TOYMU continues to create
          opportunities, protect natural resources and build a more inclusive
          and sustainable future.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-night/10 pt-8"
        >
          <p className="max-w-[46ch] text-sm leading-relaxed text-body/70">
            Statistics based on TOYMU&apos;s organization profile.
          </p>
          <ActionButton href="/impact">Explore Our Impact</ActionButton>
        </motion.div>
      </div>
    </section>
  );
}

function StatNumber({
  value,
  suffix,
  delay,
}: {
  value: number;
  suffix: string;
  delay: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 55, damping: 20, mass: 1 });
  const display = useTransform(spring, (v) =>
    Math.round(v).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      mv.set(value);
      return;
    }
    const timer = setTimeout(() => mv.set(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [inView, reduceMotion, value, delay, mv]);

  return (
    <span
      ref={ref}
      className="font-heading text-[clamp(2.5rem,5.5vw,4rem)] font-bold leading-none tracking-[-0.04em] tabular-nums text-night"
    >
      <motion.span>{display}</motion.span>
      {suffix && <span className="text-primary">{suffix}</span>}
    </span>
  );
}
