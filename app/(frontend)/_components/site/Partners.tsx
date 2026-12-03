"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { fadeUp, EASE } from "@/lib/motion";
import { SectionHeading } from "../ui/SectionHeading";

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

const EASE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Partners() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  const rowOne = PARTNERS.slice(0, 7);
  const rowTwo = PARTNERS.slice(7);

  return (
    <>
      <Section id="partners" labelledBy="partners-heading">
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

        <Container>
          <SectionHeading
            id="partners-heading"
            eyebrow="Our Partners"
            lineOne="Together for"
            lineTwo="Sustainable Development"
            description="TOYMU collaborates with national and international organizations, development partners and government institutions to create lasting change and improve the lives of marginalized communities."
            animationKey="partners"
          />
        </Container>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="relative mt-14 overflow-hidden py-2 sm:mt-16 lg:mt-20"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />

          <div className="marquee-track flex w-max gap-4 pr-4 sm:gap-6 sm:pr-6">
            {[...rowOne, ...rowOne].map((name, i) => (
              <span
                key={`r1-${i}`}
                className={`whitespace-nowrap font-heading text-[clamp(1.25rem,2.4vw,2rem)] font-semibold leading-none text-night/70 transition-colors duration-300 ${EASE_CLASS} hover:text-primary`}
              >
                {name}
                <span className="ml-4 inline-block h-1.5 w-1.5 -translate-y-1 rounded-full bg-primary/40 align-middle sm:ml-6" />
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="relative mt-4 overflow-hidden py-2 sm:mt-6"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#FDFDFB] via-[#FDFDFB]/90 to-transparent sm:w-32" />

          <div className="marquee-track-reverse flex w-max gap-4 pr-4 sm:gap-6 sm:pr-6">
            {[...rowTwo, ...rowTwo].map((name, i) => (
              <span
                key={`r2-${i}`}
                className={`whitespace-nowrap font-heading text-[clamp(1.25rem,2.4vw,2rem)] font-semibold leading-none text-night/70 transition-colors duration-300 ${EASE_CLASS} hover:text-primary`}
              >
                {name}
                <span className="ml-4 inline-block h-1.5 w-1.5 -translate-y-1 rounded-full bg-primary/40 align-middle sm:ml-6" />
              </span>
            ))}
          </div>
        </motion.div>

        <Container>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
            className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-night/10 pt-8 sm:mt-16"
          >
            <p className="max-w-[46ch] text-sm leading-relaxed text-body/70">
              Partner organizations listed in TOYMU&apos;s organizational
              profile. The full list — with partnership details — lives on the
              partners page.
            </p>
            <ActionButton href="/about-us">View All Partners</ActionButton>
          </motion.div>
        </Container>
      </Section>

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
