"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const PARAGRAPHS = [
  "Toymu Foundation works alongside families in underserved regions — with people, not for them. What began as one classroom grew into a shared practice: listen first, build together, hand over when the community can stand on its own.",
  "Our programs span education, health, women's livelihoods, environment and emergency relief. Each is co-designed with local partners, measured in the open, and published in full — including what didn't work.",
];

const PHOTOS = [
  {
    src: "https://picsum.photos/seed/toymu-about-a/800/1000",
    alt: "Children learning together in a classroom",
    from: { x: 80, y: 80, rotate: -8 },
  },
  {
    src: "https://picsum.photos/seed/toymu-about-b/800/1000",
    alt: "A health worker speaking with a family",
    from: { x: -80, y: 80, rotate: 8 },
  },
  {
    src: "https://picsum.photos/seed/toymu-about-c/800/1000",
    alt: "Volunteers planting young trees",
    from: { x: 80, y: -80, rotate: 8 },
  },
  {
    src: "https://picsum.photos/seed/toymu-about-main/800/1000",
    alt: "Toymu Foundation community",
    from: { x: -80, y: -80, rotate: -8 },
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function About() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.25 });

  return (
    <section
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-mist py-16 sm:py-24 lg:py-28"
    >
      {/* About shape — tree with roots */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-40 -top-15 -z-10 h-[480px] w-[480px] text-primary opacity-[0.05] sm:h-[600px] sm:w-[600px]"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M300 460 L300 280" strokeWidth="2.2" />
          <path d="M300 340 C260 310, 220 280, 190 240" strokeWidth="1.8" />
          <path d="M300 340 C340 310, 380 280, 410 240" strokeWidth="1.8" />
          <path d="M300 300 C275 275, 250 250, 230 210" strokeWidth="1.4" />
          <path d="M300 300 C325 275, 350 250, 370 210" strokeWidth="1.4" />
          <path
            d="M300 90
         C240 90, 190 130, 180 185
         C160 195, 145 225, 155 260
         C160 290, 195 310, 225 305
         C235 330, 265 345, 300 340
         C335 345, 365 330, 375 305
         C405 310, 440 290, 445 260
         C455 225, 440 195, 420 185
         C410 130, 360 90, 300 90 Z"
            strokeWidth="1.8"
          />
          <path
            d="M300 130 C270 150, 250 185, 240 220"
            strokeWidth="0.9"
            strokeDasharray="2 6"
          />
          <path
            d="M300 130 C330 150, 350 185, 360 220"
            strokeWidth="0.9"
            strokeDasharray="2 6"
          />
          <path d="M300 130 L300 220" strokeWidth="0.9" strokeDasharray="2 6" />
          <path d="M300 460 C280 480, 250 500, 220 510" strokeWidth="1.6" />
          <path d="M300 460 C320 480, 350 500, 380 510" strokeWidth="1.6" />
          <path d="M300 460 C295 490, 290 515, 285 535" strokeWidth="1.4" />
          <path d="M300 460 C310 490, 320 515, 330 530" strokeWidth="1.2" />
          <path
            d="M120 510 C200 500, 400 500, 480 510"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <path
            d="M170 220 C165 225, 165 235, 170 240 C175 235, 175 225, 170 220 Z"
            strokeWidth="0.8"
          />
          <path
            d="M430 260 C425 265, 425 275, 430 280 C435 275, 435 265, 430 260 Z"
            strokeWidth="0.8"
          />
          <path
            d="M370 320 C365 325, 365 335, 370 340 C375 335, 375 325, 370 320 Z"
            strokeWidth="0.8"
          />
        </g>
      </svg>
      <div className="mx-auto grid w-full max-w-[1232px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* ─── Image grid with unfold entrance ─────────────── */}
        <div className="mx-auto w-full max-w-[480px] lg:max-w-none">
          <div
            ref={gridRef}
            className="grid grid-cols-2 gap-3 pb-6 sm:gap-4 sm:pb-10"
          >
            {PHOTOS.map((photo, i) => (
              <motion.figure
                key={photo.src}
                initial={{
                  opacity: 0,
                  scale: 0.85,
                  ...photo.from,
                }}
                animate={
                  gridInView
                    ? { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }
                    : {}
                }
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1 + i * 0.12,
                }}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-night even:translate-y-6 sm:even:translate-y-10"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 240px, 45vw"
                  className="object-cover"
                />
              </motion.figure>
            ))}
          </div>
        </div>

        {/* ─── Copy ───────────────────────────────────────── */}
        <div className="min-w-0">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-semibold text-primary"
          >
            About the foundation
          </motion.p>

          <motion.div
            ref={headingRef}
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="about-heading"
            className="space-y-1 sm:space-y-2"
          >
            <WordReveal
              as="h2"
              text="We grow with communities,"
              show={headingInView}
              animationKey="about-l1"
              direction="right"
              className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-night [text-wrap:balance]"
            />
            <WordReveal
              as="h2"
              text="not around them."
              show={headingInView}
              animationKey="about-l2"
              direction="left"
              delayMs={160}
              className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-primary [text-wrap:balance]"
            />
          </motion.div>

          <div className="mt-7 space-y-5 sm:mt-8">
            {PARAGRAPHS.map((p, i) => (
              <motion.p
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.35 + i * 0.1 }}
                className="max-w-[58ch] text-[15px] leading-[1.75] text-body sm:text-base"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ActionButton href="/donate">Donate Now</ActionButton>
            <Link
              href="/about-us"
              className="inline-flex h-12 items-center rounded-full border border-night/20 px-6 text-[13px] font-semibold text-night transition-colors duration-300 ease-out hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-mist motion-reduce:transition-none"
            >
              Our full story
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
