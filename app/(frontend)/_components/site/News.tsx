"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { ActionButton } from "../ui/Buttons";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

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

const EASE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function News() {
  return (
    <Section
      id="news"
      labelledBy="news-heading"
      className="bg-night text-white"
    >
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
          <path d="M120 280 L340 180 L340 420 L120 320 Z" strokeWidth="1.8" />
          <path d="M340 180 C390 220, 390 380, 340 420" strokeWidth="1.8" />
          <path
            d="M180 340 L180 420 C180 445, 200 465, 225 465 C250 465, 270 445, 270 420 L270 380"
            strokeWidth="1.6"
          />
          <path d="M140 290 L140 320" strokeWidth="1.4" />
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
          <circle cx="420" cy="300" r="3" fill="currentColor" stroke="none" />
          <circle cx="470" cy="260" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="470" cy="340" r="2.5" fill="currentColor" stroke="none" />
        </g>
      </svg>

      <Container>
        <SectionHeading
          id="news-heading"
          eyebrow="Latest Updates"
          lineOne="Stories of Change"
          lineTwo="and Progress"
          description="Stay informed about TOYMU's latest activities, community initiatives, project milestones and organizational developments across the Chittagong Hill Tracts."
          animationKey="news"
          theme="sprout"
        />

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-6"
        >
          {NEWS.map((item, index) => (
            <motion.li
              key={item.id}
              {...fadeUp}
              transition={{ duration: 0.7, delay: index * 0.12, ease: EASE }}
              className="group relative"
            >
              <NewsCard item={item} />
            </motion.li>
          ))}
        </ul>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
          className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-8 sm:mt-14"
        >
          <p className="max-w-[46ch] text-sm leading-relaxed text-white/60">
            Three latest articles shown here. All updates — including events,
            announcements and success stories — live on the news page.
          </p>
          <ActionButton
            href="/resources/news"
            className="bg-sprout text-night transition-colors duration-300 ease-out hover:bg-sprout/90"
          >
            View All News
          </ActionButton>
        </motion.div>
      </Container>
    </Section>
  );
}

function NewsCard({
  item,
}: {
  item: {
    id: string;
    image: string;
    alt: string;
    category: string;
    date: string;
    title: string;
    excerpt: string;
  };
}) {
  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-[24px_24px_24px_8px] border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-sprout/50">
      <Link
        href={`/news/${item.id}`}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover/card:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-night px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
          {item.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
          <FiCalendar aria-hidden className="text-sprout" />
          <span>{item.date}</span>
        </span>
        <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-white [text-wrap:balance]">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-white/60">
          {item.excerpt}
        </p>
        <Link
          href={`/resources/news`}
          className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-sprout"
        >
          Read More
          <FiArrowRight
            aria-hidden
            className="transition-transform duration-300 group-hover/card:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
