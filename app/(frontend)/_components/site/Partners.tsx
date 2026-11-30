"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const PARTNERS = [
  "Asian Development Bank",
  "United Nations Development Programme",
  "UNICEF",
  "World Food Programme",
  "European Commission",
  "Save the Children",
  "CARE Bangladesh",
  "Arannayak Foundation",
  "DANIDA",
  "ICIMOD",
  "HOPE'87 Austria",
  "Government of Bangladesh",
  "Bandarban Hill District Council",
  "German Embassy",
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Partners() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  const rowOne = PARTNERS.slice(0, 7);
  const rowTwo = PARTNERS.slice(7);

  return (
    <>
      <section
        id="partners"
        aria-labelledby="partners-heading"
        className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-36"
      >
        <svg
          aria-hidden
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[480px] w-[480px] text-primary opacity-[0.05] sm:h-[600px] sm:w-[600px]"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="240" cy="300" r="160" strokeWidth="1.8" />
            <circle cx="400" cy="300" r="160" strokeWidth="1.8" />
            <circle cx="240" cy="300" r="110" strokeWidth="1.2" />
            <circle cx="400" cy="300" r="110" strokeWidth="1.2" />
            <circle
              cx="320"
              cy="300"
              r="48"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </g>
        </svg>

        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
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
                Our Partners
              </motion.p>

              <motion.div
                ref={headingRef}
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.1 }}
                id="partners-heading"
                className="space-y-1 sm:space-y-2"
              >
                <WordReveal
                  as="h2"
                  text="Together for"
                  show={headingInView}
                  animationKey="partners-l1"
                  direction="right"
                  staggerMs={45}
                  className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-night [text-wrap:balance]"
                />
                <WordReveal
                  as="h2"
                  text="Sustainable Development"
                  show={headingInView}
                  animationKey="partners-l2"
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
              TOYMU collaborates with national and international organizations,
              development partners and government institutions to create lasting
              change and improve the lives of marginalized communities.
            </motion.p>
          </div>
        </div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-14 overflow-hidden py-2 sm:mt-16 lg:mt-20"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />

          <div className="marquee-track flex w-max gap-4 pr-4 sm:gap-6 sm:pr-6">
            {[...rowOne, ...rowOne].map((name, i) => (
              <span
                key={`r1-${i}`}
                className="whitespace-nowrap font-heading text-[clamp(1.25rem,2.4vw,2rem)] font-semibold leading-none text-night/70 transition-colors duration-300 ease-out hover:text-primary"
              >
                {name}
                <span className="ml-4 inline-block h-1.5 w-1.5 -translate-y-1 rounded-full bg-primary/40 align-middle sm:ml-6" />
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mt-4 overflow-hidden py-2 sm:mt-6"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />

          <div className="marquee-track-reverse flex w-max gap-4 pr-4 sm:gap-6 sm:pr-6">
            {[...rowTwo, ...rowTwo].map((name, i) => (
              <span
                key={`r2-${i}`}
                className="whitespace-nowrap font-heading text-[clamp(1.25rem,2.4vw,2rem)] font-semibold leading-none text-night/70 transition-colors duration-300 ease-out hover:text-primary"
              >
                {name}
                <span className="ml-4 inline-block h-1.5 w-1.5 -translate-y-1 rounded-full bg-primary/40 align-middle sm:ml-6" />
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-night/10 pt-8 sm:mt-16"
          >
            <p className="max-w-[46ch] text-sm leading-relaxed text-body/70">
              Partner organizations listed in TOYMU&apos;s organizational
              profile. The full list — with partnership details — lives on the
              partners page.
            </p>
            <ActionButton href="/partners">View All Partners</ActionButton>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .marquee-track {
          animation: scrollLeft 60s linear infinite;
        }

        .marquee-track-reverse {
          animation: scrollRight 70s linear infinite;
        }

        @keyframes scrollLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes scrollRight {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
