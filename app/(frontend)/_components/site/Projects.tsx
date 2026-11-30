"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const PROJECTS = [
  {
    no: "01",
    title: "Climate Resilient Livelihoods Improvement and Watershed Management",
    shortTitle: "CRLIWM-CHT",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&h=800&fit=crop&q=80",
    alt: "Terraced fields in the Chittagong Hill Tracts",
    meta: [
      {
        label: "Donor",
        value: "Asian Development Bank and Government of Bangladesh",
      },
      { label: "Beneficiaries", value: "25,000 people" },
      { label: "Location", value: "Thanchi and Bandarban Sadar" },
    ],
    focus:
      "Watershed management, forest conservation and sustainable agriculture.",
  },
  {
    no: "02",
    title:
      "Integrated Climate Adaptation Solutions for the Hindu Kush Himalaya Region",
    shortTitle: "HI-CAS",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1000&h=800&fit=crop&q=80",
    alt: "Springs and hills in the Himalayan region",
    meta: [
      { label: "Donor", value: "Arannayak Foundation" },
      { label: "Beneficiaries", value: "1,500 people" },
      { label: "Duration", value: "November 2025 – December 2028" },
    ],
    focus:
      "Springshed restoration, solar irrigation, biodiversity and climate-resilient livelihoods.",
  },
  {
    no: "03",
    title: "Toydang Hostel",
    shortTitle: "Toydang Hostel",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1000&h=800&fit=crop&q=80",
    alt: "Students studying together in a hostel",
    meta: [
      { label: "Funding", value: "TOYMU's own fund" },
      { label: "Beneficiaries", value: "50 students" },
      { label: "Duration", value: "1999 – Ongoing" },
    ],
    focus:
      "Residential facilities, educational support, food and basic healthcare for disadvantaged students.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Projects() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative isolate overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      {/* Project shape — open book */}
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
          {/* left page */}
          <path
            d="M300 180 C240 150, 160 150, 100 180 L100 460 C160 430, 240 430, 300 460 Z"
            strokeWidth="1.6"
          />
          {/* right page */}
          <path
            d="M300 180 C360 150, 440 150, 500 180 L500 460 C440 430, 360 430, 300 460 Z"
            strokeWidth="1.6"
          />
          {/* spine curve */}
          <path d="M300 180 L300 460" strokeWidth="1.4" />
          {/* left page text lines */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={`l${i}`}
              d={`M130 ${240 + i * 30} C180 ${232 + i * 30}, 240 ${232 + i * 30}, 280 ${240 + i * 30}`}
              strokeWidth="0.9"
            />
          ))}
          {/* right page text lines */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={`r${i}`}
              d={`M320 ${240 + i * 30} C360 ${232 + i * 30}, 420 ${232 + i * 30}, 470 ${240 + i * 30}`}
              strokeWidth="0.9"
            />
          ))}
          {/* bookmark ribbon */}
          <path
            d="M380 150 L380 220 L395 205 L410 220 L410 150"
            strokeWidth="1.4"
          />
          {/* underline flourish beneath */}
          <path
            d="M140 500 C220 490, 380 490, 460 500"
            strokeWidth="1.2"
            strokeDasharray="4 8"
          />
        </g>
      </svg>

      {/* Spiral shape — bottom-left, mirrored */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -bottom-52 -left-52 -z-10 h-[480px] w-[480px] text-primary opacity-[0.05] sm:h-[600px] sm:w-[600px]"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <path
              key={i}
              d={`M300 300 m0 -${24 + i * 26} a${24 + i * 26} ${24 + i * 26} 0 1 1 -0.1 0`}
              transform={`rotate(${-i * 14} 300 300)`}
            />
          ))}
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
              Our Projects
            </motion.p>

            <motion.div
              ref={headingRef}
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="projects-heading"
              className="space-y-1 sm:space-y-2"
            >
              <WordReveal
                as="h2"
                text="Turning Commitment"
                show={headingInView}
                animationKey="projects-l1"
                direction="right"
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-night [text-wrap:balance]"
              />
              <WordReveal
                as="h2"
                text="into Action"
                show={headingInView}
                animationKey="projects-l2"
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
            Explore TOYMU&apos;s development initiatives that strengthen
            community resilience, protect natural resources and improve the
            lives of marginalized communities across the Chittagong Hill Tracts.
          </motion.p>
        </div>

        {/* ─── Projects ───────────────────────────────────── */}
        <ul role="list" className="mt-14 sm:mt-16 lg:mt-20">
          {PROJECTS.map((project, index) => (
            <motion.li
              key={project.no}
              {...fadeUp}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group relative border-t border-night/10 py-10 last:border-b sm:py-12 lg:py-16"
            >
              <Link
                href={`/projects/${project.no}`}
                className="relative grid items-start gap-6 outline-none transition-colors duration-500 ease-out focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12"
              >
                {/* Ghost numeral */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-6 right-0 select-none font-heading text-[clamp(6rem,18vw,14rem)] font-bold leading-none tracking-tighter text-night/[0.04] transition-colors duration-700 ease-out group-hover:text-primary/[0.12] lg:left-auto lg:right-4 lg:top-1/2 lg:-translate-y-1/2"
                >
                  {project.no}
                </span>

                {/* Featured image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px_22px_22px_6px] bg-night ring-1 ring-night/10 lg:aspect-[5/4]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Project details */}
                <div className="relative flex flex-col">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-heading text-sm font-semibold tabular-nums text-primary">
                      {project.no}
                    </span>
                    {project.shortTitle && (
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                        {project.shortTitle}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 max-w-[34ch] font-heading text-xl font-bold leading-snug tracking-[-0.01em] text-night sm:text-2xl lg:text-[26px] lg:leading-[1.15]">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-body/85 sm:text-[15px]">
                    {project.focus}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-3">
                    {project.meta.map((item) => (
                      <div key={item.label}>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary/70">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-[13px] leading-snug text-night/85">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors duration-300 ease-out group-hover:text-night">
                    View Project
                    <FiArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* ─── Footer CTA ─────────────────────────────────── */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-night/10 pt-8 sm:mt-14"
        >
          <p className="max-w-[46ch] text-sm leading-relaxed text-body/70">
            Three ongoing projects on this page. The full project archive —
            including completed initiatives — lives on the projects page.
          </p>
          <ActionButton href="/projects">View All Projects</ActionButton>
        </motion.div>
      </div>
    </section>
  );
}
