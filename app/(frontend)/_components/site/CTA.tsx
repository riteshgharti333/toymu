"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function CTA() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=2000&h=1200&fit=crop&q=80"
        alt="Community members gathered together in the Chittagong Hill Tracts"
        fill
        sizes="100vw"
        priority={false}
        className="-z-20 object-cover"
      />

      {/* Night overlay — heavy at bottom, light at top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-night/85 via-night/80 to-night/90"
      />

      {/* Subtle sprout tint on edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-night to-transparent"
      />

      {/* Contour lines — light touch, tied to the ridge/terrain metaphor */}
      <svg
        aria-hidden
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-sprout opacity-[0.06]"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M0 700 C300 650, 500 720, 800 680 C1100 640, 1300 700, 1600 660" />
          <path d="M0 760 C300 710, 500 780, 800 740 C1100 700, 1300 760, 1600 720" />
          <path d="M0 820 C300 770, 500 840, 800 800 C1100 760, 1300 820, 1600 780" />
        </g>
      </svg>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[820px] text-center">
          {/* Label */}
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 text-sm font-semibold text-sprout"
          >
            <span
              aria-hidden
              className="h-2.5 w-2.5 rotate-45 rounded-[50%_50%_50%_2px] bg-sprout"
            />
            Get Involved
          </motion.p>

          {/* Heading — two-line WordReveal, opposite directions */}
          <motion.div
            ref={headingRef}
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="cta-heading"
            className="space-y-1 sm:space-y-2"
          >
            <WordReveal
              as="h2"
              text="Together, We Can Build"
              show={headingInView}
              animationKey="cta-l1"
              direction="right"
              staggerMs={45}
              className="font-heading text-[clamp(2rem,5.2vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
            />
            <WordReveal
              as="h2"
              text="a Better Future"
              show={headingInView}
              animationKey="cta-l2"
              direction="left"
              delayMs={140}
              staggerMs={45}
              className="font-heading text-[clamp(2rem,5.2vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-sprout [text-wrap:balance]"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mx-auto mt-7 max-w-[62ch] text-[15px] leading-[1.8] text-white/80 sm:text-base"
          >
            Join TOYMU in creating sustainable change, protecting our
            environment and empowering marginalized communities across the
            Chittagong Hill Tracts. Together, we can build a more inclusive,
            resilient and equitable society.
          </motion.p>

          {/* Buttons */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12"
          >
            <ActionButton
              href="/partners"
              className="bg-sprout text-night transition-colors duration-300 ease-out hover:bg-sprout/90"
            >
              Partner With Us
            </ActionButton>

            <a
              href="/contact"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 text-[12px] font-semibold uppercase tracking-wide text-white backdrop-blur-md transition-all duration-300 ease-out hover:border-sprout hover:bg-white/10 hover:text-sprout focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-night"
            >
              Contact Us
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
