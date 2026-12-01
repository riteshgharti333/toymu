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
  animationKey,
  id,
  delay = 0,
}: SectionHeadingProps) {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  const accentText = theme === "sprout" ? "text-sprout" : "text-primary";
  const accentBg = theme === "sprout" ? "bg-sprout" : "bg-primary";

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
          className={`mb-4 flex items-center gap-2.5 text-sm font-semibold ${accentText}`}
        >
          <span
            aria-hidden
            className={`h-2.5 w-2.5 rotate-45 rounded-[50%_50%_50%_2px] ${accentBg}`}
          />
          {eyebrow}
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
            className={`font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] ${
              theme === "sprout" ? "text-white" : "text-night"
            } [text-wrap:balance]`}
          />
          <WordReveal
            as="h2"
            text={lineTwo}
            show={headingInView}
            animationKey={`${animationKey}-l2`}
            direction="left"
            delayMs={140}
            staggerMs={45}
            className={`font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] ${accentText} [text-wrap:balance]`}
          />
        </motion.div>
      </div>

      {description && (
        <motion.p
          {...fadeUpSection(delay + 0.2)}
          className={`max-w-[52ch] text-[15px] leading-[1.75] sm:text-base ${
            theme === "sprout" ? "text-white/75" : "text-body"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
