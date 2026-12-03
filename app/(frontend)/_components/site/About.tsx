"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { fadeUp, EASE } from "@/lib/motion";

/* ------------------------------------------------------------------ */
/* Content (all taken from the existing copy)                         */
/* ------------------------------------------------------------------ */

const PARAGRAPHS = [
  "Toymu Foundation works alongside families in underserved regions — with people, not for them. What began as one classroom grew into a shared practice: listen first, build together, hand over when the community can stand on its own.",
  "Our programs span education, health, women's livelihoods, environment and emergency relief. Each is co-designed with local partners, measured in the open, and published in full — including what didn't work.",
];

const STEPS = ["Listen first", "Build together", "Hand over"];

const PROGRAMS = [
  "Education",
  "Health",
  "Women's livelihoods",
  "Environment",
  "Emergency relief",
];

const PHOTOS = {
  main: {
    src: "https://picsum.photos/seed/toymu-about-main/800/1000",
    alt: "Toymu Foundation community",
  },
  arch: {
    src: "https://picsum.photos/seed/toymu-about-a/800/1000",
    alt: "Children learning together in a classroom",
  },
  leaf: {
    src: "https://picsum.photos/seed/toymu-about-b/800/1000",
    alt: "A health worker speaking with a family",
  },
};

/* ------------------------------------------------------------------ */
/* Shapes: three members of the same leaf family. They flip on hover.  */
/* ------------------------------------------------------------------ */

const MORPH = "transition-[border-radius] duration-700 ease-out";

const SHAPE_MAIN = `rounded-tl-[96px] rounded-br-[96px] rounded-tr-[24px] rounded-bl-[24px] sm:rounded-tl-[130px] sm:rounded-br-[130px] hover:rounded-tl-[24px] hover:rounded-br-[24px] hover:rounded-tr-[96px] hover:rounded-bl-[96px] sm:hover:rounded-tr-[130px] sm:hover:rounded-bl-[130px] ${MORPH}`;
const SHAPE_OUTLINE =
  "rounded-tl-[96px] rounded-br-[96px] rounded-tr-[24px] rounded-bl-[24px] sm:rounded-tl-[130px] sm:rounded-br-[130px]";
const SHAPE_ARCH = `rounded-t-full rounded-b-[20px] hover:rounded-b-[80px] ${MORPH}`;
const SHAPE_LEAF = `rounded-[50%_0] hover:rounded-[0_50%] ${MORPH}`;

const shadow = "shadow-[0_24px_50px_-20px_rgba(0,0,0,0.4)]";

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export default function About() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <Section
      id="about"
      labelledBy="about-heading"
      className="bg-mist py-16 sm:py-24 lg:py-28"
    >
      <TreeArt />

      <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20">
        <Collage />

        <div className="min-w-0">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-4 flex items-center gap-3 text-sm font-semibold text-primary"
          >
            <span
              aria-hidden
              className="h-2.5 w-2.5 shrink-0 rounded-[50%_0] bg-primary"
            />
            About the foundation
            <span aria-hidden className="h-px w-12 bg-primary/40" />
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
            transition={{ duration: 0.5, delay: 0.7 }}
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
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Photo collage: three shapes, a floating quote card, light parallax  */
/* (everything uses transform / opacity only, so it stays smooth)      */
/* ------------------------------------------------------------------ */

function Collage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = !!useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yArch = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [26, -26],
  );
  const yLeaf = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-16, 16],
  );

  const reveal = (i: number) => ({
    initial: { opacity: 0, scale: 0.9, y: 36 },
    animate: inView ? { opacity: 1, scale: 1, y: 0 } : {},
    transition: { duration: 0.9, ease: EASE, delay: 0.1 + i * 0.14 },
  });

  return (
    <div className="mx-auto w-full max-w-[480px] lg:max-w-none">
      <div ref={ref} className="relative aspect-[5/6] w-full">
        {/* Offset outline behind the main photo */}
        <div
          aria-hidden
          className={`absolute left-[4%] top-[4%] h-[76%] w-[70%] border-2 border-primary/30 ${SHAPE_OUTLINE}`}
        />

        {/* Main photo */}
        <motion.div
          {...reveal(0)}
          className="absolute left-0 top-0 h-[76%] w-[70%]"
        >
          <div
            className={`group relative h-full w-full overflow-hidden bg-night ${shadow} ${SHAPE_MAIN}`}
          >
            <Image
              src={PHOTOS.main.src}
              alt={PHOTOS.main.alt}
              fill
              sizes="(min-width: 1024px) 400px, 70vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Arch photo */}
        <motion.div
          style={{ y: yArch }}
          className="absolute right-0 top-[10%] z-10 h-[44%] w-[34%]"
        >
          <motion.div {...reveal(1)} className="h-full w-full">
            <div
              className={`group relative h-full w-full overflow-hidden bg-night ring-4 ring-mist ${shadow} ${SHAPE_ARCH}`}
            >
              <Image
                src={PHOTOS.arch.src}
                alt={PHOTOS.arch.alt}
                fill
                sizes="(min-width: 1024px) 200px, 34vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Leaf photo */}
        <motion.div
          style={{ y: yLeaf }}
          className="absolute bottom-0 left-[14%] z-10 aspect-square w-[34%]"
        >
          <motion.div {...reveal(2)} className="h-full w-full">
            <div
              className={`group relative h-full w-full overflow-hidden bg-night ring-4 ring-mist ${shadow} ${SHAPE_LEAF}`}
            >
              <Image
                src={PHOTOS.leaf.src}
                alt={PHOTOS.leaf.alt}
                fill
                sizes="(min-width: 1024px) 200px, 34vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Quote card (text from the section copy) */}
        <motion.div
          {...reveal(3)}
          className="absolute bottom-[6%] right-0 z-20 w-[48%]"
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-br-[44px] rounded-tl-[44px] rounded-bl-[10px] rounded-tr-[10px] bg-night p-4 text-white shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55)] sm:p-6"
          >
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-sprout sm:text-[11px]">
              <span
                aria-hidden
                className="h-2 w-2 shrink-0 rounded-[50%_0] bg-sprout"
              />
              Our approach
            </p>
            <p className="mt-2 font-heading text-[clamp(1.05rem,2.4vw,1.6rem)] font-bold leading-[1.1] tracking-[-0.02em]">
              With people, not for them.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Background line art (unchanged, memoized because it never changes)  */
/* ------------------------------------------------------------------ */

const TreeArt = memo(function TreeArt() {
  return (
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
  );
});
