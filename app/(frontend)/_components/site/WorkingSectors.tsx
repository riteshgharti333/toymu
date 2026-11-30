"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const SECTORS = [
  {
    no: "01",
    title: "Climate Change & Resilience",
    body: "Community resilience through climate adaptation, disaster risk reduction and sustainable livelihoods.",
    image:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=900&h=700&fit=crop&q=80",
    alt: "Community members working on climate adaptation",
  },
  {
    no: "02",
    title: "Environment & Biodiversity",
    body: "Protecting forests, conserving biodiversity and promoting sustainable natural resource management.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&h=700&fit=crop&q=80",
    alt: "Forest canopy in the Chittagong Hill Tracts",
  },
  {
    no: "03",
    title: "Indigenous Peoples' Rights",
    body: "Protecting the rights, dignity, cultural identity and traditions of Indigenous communities.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900&h=700&fit=crop&q=80",
    alt: "Indigenous community members gathered together",
  },
  {
    no: "04",
    title: "Sustainable Livelihoods",
    body: "Reducing poverty through sustainable agriculture, skills development and income generation.",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&h=700&fit=crop&q=80",
    alt: "Farmers working in a terraced field",
  },
  {
    no: "05",
    title: "Education & Youth Empowerment",
    body: "Promoting quality education, literacy, vocational training and youth leadership.",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=900&h=700&fit=crop&q=80",
    alt: "Students learning in a classroom",
  },
  {
    no: "06",
    title: "Gender Equality & Women's Empowerment",
    body: "Promoting women's rights, economic independence, leadership and equal opportunities.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&h=700&fit=crop&q=80",
    alt: "Women collaborating at a community workshop",
  },
];

const CONTOUR_PATH =
  "M800 240 C850 235 880 270 875 310 C870 355 830 375 790 368 C745 360 722 325 730 290 C738 255 765 243 800 240Z";
const CONTOUR_SCALES = [1, 1.9, 2.9, 4, 5.2, 6.6];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function WorkingSectors() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      className="relative isolate overflow-hidden bg-night py-20 text-white sm:py-28 lg:py-36"
    >
      <svg
        aria-hidden
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-sprout opacity-[0.10]"
      >
        {CONTOUR_SCALES.map((k) => (
          <g
            key={k}
            transform={`translate(800 300) scale(${k}) translate(-800 -300)`}
          >
            <path
              d={CONTOUR_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </svg>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-sprout"
            >
              <span
                aria-hidden
                className="h-2.5 w-2.5 rotate-45 rounded-[50%_50%_50%_2px] bg-sprout"
              />
              What we do
            </motion.p>

            <motion.div
              ref={headingRef}
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="sectors-heading"
              className="space-y-1 sm:space-y-2"
            >
              <WordReveal
                as="h2"
                text="Creating Sustainable"
                show={headingInView}
                animationKey="sectors-l1"
                direction="right"
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
              />
              <WordReveal
                as="h2"
                text="Change"
                show={headingInView}
                animationKey="sectors-l2"
                direction="left"
                delayMs={140}
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-sprout [text-wrap:balance]"
              />
            </motion.div>
          </div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-[52ch] text-[15px] leading-[1.75] text-white/75 sm:text-base"
          >
            TOYMU works to empower marginalized communities in the Chittagong
            Hill Tracts through environmental protection, sustainable
            livelihoods, education, human rights and inclusive community
            development.
          </motion.p>
        </div>

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-6 lg:pb-12"
        >
          {SECTORS.map((sector, index) => (
            <motion.li
              key={sector.no}
              {...fadeUp}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={index % 3 === 1 ? "lg:translate-y-12" : ""}
            >
              <Link
                href={`/working-sectors#${sector.no}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px_22px_22px_6px] border border-white/10 bg-white/[0.03] transition-all duration-500 ease-out hover:border-sprout/60 hover:bg-white/[0.06] hover:shadow-[0_24px_50px_-30px_rgba(201,242,107,0.35)] focus-visible:border-sprout focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sprout"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D4A2B]">
                  <Image
                    src={sector.image}
                    alt={sector.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    priority={index < 2}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-0 right-0 flex h-14 w-14 origin-bottom-right items-end justify-end rounded-tl-full bg-sprout pb-2.5 pr-2.5 text-night transition-transform duration-300 ease-out group-hover:scale-110"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="text-sm font-semibold text-sprout">
                    {sector.no}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-white sm:text-xl">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                    {sector.body}
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8 sm:mt-14"
        >
          <p className="max-w-[46ch] text-sm leading-relaxed text-white/70">
            Showing 6 of 10 working sectors. The full list — from child rights
            to peacebuilding — lives on the sectors page.
          </p>
          <ActionButton
            href="/working-sectors"
            className="bg-sprout text-night hover:bg-sprout/90"
          >
            View All 10 Working Sectors
          </ActionButton>
        </motion.div>
      </div>
    </section>
  );
}
