"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

const NEWS = [
  {
    id: "watershed-consultation",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&h=600&fit=crop&q=80",
    alt: "Community consultation in the hills",
    category: "Project Updates",
    date: "Feb 2026",
    title: "Community consultation opens for CRLIWM watershed work",
    excerpt:
      "Local leaders and farmers gathered in Thanchi to shape the next phase of watershed restoration.",
  },
  {
    id: "women-leadership-workshop",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop&q=80",
    alt: "Women at a leadership workshop",
    category: "Events",
    date: "Jan 2026",
    title: "Women's leadership workshop held across four villages",
    excerpt:
      "Women from four villages shared strategies on cooperative farming and savings groups.",
  },
  {
    id: "toydang-hostel-expansion",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop&q=80",
    alt: "Students studying at the hostel",
    category: "Success Stories",
    date: "Dec 2025",
    title: "Toydang Hostel welcomes its largest student cohort yet",
    excerpt:
      "Fifty students from remote areas now have a safe place to live, study and receive daily meals.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function News() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="relative isolate overflow-hidden bg-night py-20 text-white sm:py-28 lg:py-36"
    >
      {/* News shape — megaphone / broadcast */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[480px] w-[480px] text-sprout opacity-[0.06] sm:h-[600px] sm:w-[600px]"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* megaphone body — cone shape */}
          <path d="M120 280 L340 180 L340 420 L120 320 Z" strokeWidth="1.8" />

          {/* megaphone mouth (front, rounded) */}
          <path d="M340 180 C390 220, 390 380, 340 420" strokeWidth="1.8" />

          {/* handle */}
          <path
            d="M180 340 L180 420 C180 445, 200 465, 225 465 C250 465, 270 445, 270 420 L270 380"
            strokeWidth="1.6"
          />

          {/* trigger */}
          <path d="M140 290 L140 320" strokeWidth="1.4" />

          {/* sound waves — concentric arcs from the mouth */}
          <path d="M400 200 C440 240, 440 360, 400 400" strokeWidth="1.4" />
          <path
            d="M430 170 C490 220, 490 380, 430 430"
            strokeWidth="1.2"
            strokeDasharray="4 8"
          />
          <path
            d="M460 140 C540 200, 540 400, 460 460"
            strokeWidth="1"
            strokeDasharray="2 10"
          />

          {/* small radiating dots */}
          <circle cx="420" cy="300" r="3" fill="currentColor" stroke="none" />
          <circle cx="470" cy="260" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="470" cy="340" r="2.5" fill="currentColor" stroke="none" />
        </g>
      </svg>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
        {/* ─── Header ─────────────────────────────────────── */}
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
              Latest Updates
            </motion.p>

            <motion.div
              ref={headingRef}
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="news-heading"
              className="space-y-1 sm:space-y-2"
            >
              <WordReveal
                as="h2"
                text="Stories of Change"
                show={headingInView}
                animationKey="news-l1"
                direction="right"
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
              />
              <WordReveal
                as="h2"
                text="and Progress"
                show={headingInView}
                animationKey="news-l2"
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
            Stay informed about TOYMU&apos;s latest activities, community
            initiatives, project milestones and organizational developments
            across the Chittagong Hill Tracts.
          </motion.p>
        </div>

        {/* ─── News cards ─────────────────────────────────── */}
        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-6"
        >
          {NEWS.map((item, index) => (
            <motion.li
              key={item.id}
              {...fadeUp}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group relative"
            >
              <Link
                href={`/news/${item.id}`}
                className="relative flex h-full flex-col overflow-hidden rounded-[20px_20px_20px_6px] border border-white/10 bg-white/[0.03] outline-none transition-all duration-500 ease-out hover:border-sprout/40 hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sprout"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D4A2B]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Vertical category tab — unrolls on hover */}
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex w-9 -translate-x-full items-center justify-center bg-sprout text-night transition-transform duration-500 ease-out group-hover:translate-x-0">
                    <span className="rotate-180 text-[9px] font-bold uppercase tracking-[0.16em] [writing-mode:vertical-rl]">
                      {item.category}
                    </span>
                  </span>

                  {/* Corner date */}
                  <span className="absolute right-3 top-3 rounded-full bg-night/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    {item.date}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="font-heading text-[15px] font-bold leading-snug tracking-[-0.01em] text-white sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-white/60 sm:text-[13px]">
                    {item.excerpt}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-sprout transition-colors duration-300 ease-out group-hover:text-white">
                    Read
                    <FiArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* ─── Footer CTA ─────────────────────────────────── */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8 sm:mt-14"
        >
          <p className="max-w-[46ch] text-sm leading-relaxed text-white/60">
            Three latest articles shown here. All updates — including events,
            announcements and success stories — live on the news page.
          </p>
          <ActionButton
            href="/news"
            className="bg-sprout text-night transition-colors duration-300 ease-out hover:bg-sprout/90"
          >
            View All News
          </ActionButton>
        </motion.div>
      </div>
    </section>
  );
}
