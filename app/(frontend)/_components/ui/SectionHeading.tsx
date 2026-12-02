"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

import { fadeUp, EASE } from "@/lib/motion";
import WordReveal from "./WordReveal";

const fadeUpSection = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.6, ease: EASE, delay },
});

type SectionHeadingProps = {
  eyebrow: string;
  lineOne: string;
  lineTwo: string;
  description?: string;
  theme?: "primary" | "sprout";
  accent?: "primary" | "sprout" | "white";
  animationKey: string;
  id?: string;
  delay?: number;
};

export function SectionHeading({
  eyebrow,
  lineOne,
  lineTwo,
  description,
  theme = "primary",
  accent,
  animationKey,
  id,
  delay = 0,
}: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  const isDark = theme === "sprout";

  const headingColor = isDark ? "text-white" : "text-night";
  const bodyColor = isDark ? "text-white/75" : "text-body";

  const accentColor =
    accent === "white"
      ? "text-white"
      : accent === "primary"
        ? "text-primary"
        : accent === "sprout"
          ? "text-sprout"
          : isDark
            ? "text-sprout"
            : "text-primary";

  const accentBg =
    accentColor === "text-white"
      ? "bg-white"
      : accentColor === "text-primary"
        ? "bg-primary"
        : "bg-sprout";

  return (
    <div
      className={
        description
          ? "grid items-end gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16"
          : ""
      }
    >
      <div>
        <motion.p
          {...fadeUpSection(delay)}
          className={`mb-4 flex items-center gap-3 text-sm font-semibold ${accentColor}`}
        >
          <span
            aria-hidden
            className={`h-2.5 w-2.5 shrink-0 rounded-[50%_0] ${accentBg}`}
          />
          {eyebrow}
          <span aria-hidden className={`h-px w-12 opacity-50 ${accentBg}`} />
        </motion.p>
        <motion.div
          ref={headingRef}
          {...fadeUpSection(delay + 0.1)}
          id={id}
          className="space-y-1 sm:space-y-2"
        >
          <WordReveal
            as="h2"
            text={lineOne}
            show={headingInView}
            animationKey={`${animationKey}-l1`}
            direction="right"
            staggerMs={45}
            className={`font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] ${headingColor} [text-wrap:balance]`}
          />
          <WordReveal
            as="h2"
            text={lineTwo}
            show={headingInView}
            animationKey={`${animationKey}-l2`}
            direction="left"
            delayMs={140}
            staggerMs={45}
            className={`font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] ${accentColor} [text-wrap:balance]`}
          />
        </motion.div>
      </div>

      {description && (
        <motion.p
          {...fadeUpSection(delay + 0.2)}
          className={`max-w-[52ch] text-[15px] leading-[1.75] sm:text-base ${bodyColor}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
