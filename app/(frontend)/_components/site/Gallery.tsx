"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ActionButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";

type Item = {
  id: string;
  src: string;
  alt: string;
  tall: boolean;
};

const GALLERY: Item[] = [
  {
    id: "watershed",
    src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&h=1000&fit=crop&q=80",
    alt: "Watershed restoration in the hill terraces",
    tall: true,
  },
  {
    id: "women",
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=600&fit=crop&q=80",
    alt: "Women at a community leadership workshop",
    tall: false,
  },
  {
    id: "classroom",
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop&q=80",
    alt: "Children learning together in a classroom",
    tall: false,
  },
  {
    id: "community",
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop&q=80",
    alt: "Community meeting in a hill village",
    tall: false,
  },
  {
    id: "forest",
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&h=600&fit=crop&q=80",
    alt: "Forest canopy in the Chittagong Hill Tracts",
    tall: false,
  },
  {
    id: "health",
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=1000&fit=crop&q=80",
    alt: "Health worker speaking with a family",
    tall: true,
  },
  {
    id: "climate",
    src: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&h=600&fit=crop&q=80",
    alt: "Community members working on climate adaptation",
    tall: false,
  },
  {
    id: "students",
    src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=1000&fit=crop&q=80",
    alt: "Students learning in a classroom",
    tall: true,
  },
  {
    id: "youth",
    src: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800&h=600&fit=crop&q=80",
    alt: "Youth gathering on a field day",
    tall: false,
  },
  {
    id: "placeholder-a",
    src: "https://picsum.photos/seed/toymu-gallery-a/800/600",
    alt: "Toymu Foundation community moment",
    tall: false,
  },
  {
    id: "placeholder-b",
    src: "https://picsum.photos/seed/toymu-gallery-b/800/1000",
    alt: "Toymu Foundation community moment",
    tall: true,
  },
  {
    id: "placeholder-c",
    src: "https://picsum.photos/seed/toymu-gallery-c/800/600",
    alt: "Toymu Foundation community moment",
    tall: false,
  },
];

const OFFSETS = ["sm:mt-[10%]", "", "sm:mt-[14%]", "sm:mt-[5%]"];

const COLUMNS = OFFSETS.map((offset, c) => ({
  offset,
  items: GALLERY.map((item, index) => ({ item, index })).filter(
    ({ index }) => index % OFFSETS.length === c,
  ),
}));

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function Gallery() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative isolate overflow-hidden bg-night py-20 text-white sm:py-28 lg:py-36"
    >
      {/* Camera aperture shape at top-right */}
      {/* Camera film reel shape at top-right */}
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-10 -top-10 -z-10 h-[480px] w-[480px] text-sprout opacity-[0.05] sm:h-[600px] sm:w-[600px]"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Reel outer rim */}
          <circle cx="280" cy="280" r="180" strokeWidth="2" />
          {/* Reel mid-ring */}
          <circle cx="280" cy="280" r="130" strokeWidth="1.2" />
          {/* Reel inner hub */}
          <circle cx="280" cy="280" r="45" strokeWidth="1.6" />
          {/* Hub center dot */}
          <circle cx="280" cy="280" r="10" strokeWidth="1.4" />

          {/* Spokes radiating from hub — 6 spokes */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="280"
              y1="280"
              x2={280 + Math.cos((deg * Math.PI) / 180) * 130}
              y2={280 + Math.sin((deg * Math.PI) / 180) * 130}
              strokeWidth="1"
              transform={`rotate(${deg} 280 280)`}
              style={{ display: "none" }}
            />
          ))}
          {/* Explicit 6 spokes for clarity */}
          <line x1="280" y1="235" x2="280" y2="150" strokeWidth="1.2" />
          <line x1="280" y1="325" x2="280" y2="410" strokeWidth="1.2" />
          <line x1="235" y1="280" x2="150" y2="280" strokeWidth="1.2" />
          <line x1="325" y1="280" x2="410" y2="280" strokeWidth="1.2" />
          <line x1="248" y1="248" x2="188" y2="188" strokeWidth="1.2" />
          <line x1="312" y1="312" x2="372" y2="372" strokeWidth="1.2" />
          <line x1="312" y1="248" x2="372" y2="188" strokeWidth="1.2" />
          <line x1="248" y1="312" x2="188" y2="372" strokeWidth="1.2" />

          {/* Perforations around the outer rim — 16 small squares */}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            const rad = (angle * Math.PI) / 180;
            const x = 280 + Math.cos(rad) * 160;
            const y = 280 + Math.sin(rad) * 160;
            return (
              <rect
                key={i}
                x={x - 5}
                y={y - 6}
                width="10"
                height="12"
                rx="1.5"
                strokeWidth="1"
                transform={`rotate(${angle + 90} ${x} ${y})`}
              />
            );
          })}

          {/* Film strip tail unrolling to bottom-right */}
          <path
            d="M440 380 C470 420, 490 460, 500 510 C470 520, 430 520, 400 510 C400 480, 410 440, 430 410"
            strokeWidth="1.4"
          />

          {/* Two perforations visible on the tail */}
          <rect
            x="455"
            y="430"
            width="7"
            height="9"
            rx="1"
            strokeWidth="0.9"
            transform="rotate(30 458 434)"
          />
          <rect
            x="465"
            y="470"
            width="7"
            height="9"
            rx="1"
            strokeWidth="0.9"
            transform="rotate(20 468 474)"
          />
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
              Our Gallery
            </motion.p>

            <motion.div
              ref={headingRef}
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              id="gallery-heading"
              className="space-y-1 sm:space-y-2"
            >
              <WordReveal
                as="h2"
                text="Moments That Tell"
                show={headingInView}
                animationKey="gallery-l1"
                direction="right"
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white [text-wrap:balance]"
              />
              <WordReveal
                as="h2"
                text="Our Story"
                show={headingInView}
                animationKey="gallery-l2"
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
            Explore moments from TOYMU&apos;s community initiatives,
            environmental conservation efforts, educational programs and
            development activities across the Chittagong Hill Tracts.
          </motion.p>
        </div>

        {/* ─── Ridge collage ──────────────────────────────── */}
        <div className="mx-auto mt-14 columns-2 gap-2 sm:mt-16 sm:flex sm:max-w-[1100px] sm:items-start sm:gap-4 sm:[columns:auto] lg:mt-20 lg:gap-5">
          {COLUMNS.map((column, c) => (
            <div
              key={c}
              className={`contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:gap-4 lg:gap-5 ${column.offset}`}
            >
              {column.items.map(({ item, index }) => (
                <motion.figure
                  key={item.id}
                  {...fadeUp}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  className={`relative mb-2 w-full break-inside-avoid sm:mb-0 ${
                    item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <Link
                    href="/gallery"
                    aria-label={`Open the gallery: ${item.alt}`}
                    className="group relative block h-full w-full overflow-hidden rounded-[14px_14px_14px_4px] bg-[#0D4A2B] ring-1 ring-white/10 outline-none transition-[box-shadow,filter,transform] duration-500 ease-out hover:ring-sprout/60 hover:brightness-110 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sprout"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1100px) 270px, (min-width: 640px) 22vw, 48vw"
                      priority={index < 2}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Bottom gradient overlay on hover */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                    />

                    {/* "View" indicator on hover */}
                    <span
                      aria-hidden
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="-rotate-45"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                      View
                    </span>
                  </Link>
                </motion.figure>
              ))}
            </div>
          ))}
        </div>

        {/* ─── Button ─────────────────────────────────────── */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex justify-center sm:mt-14 lg:mt-16"
        >
          <ActionButton
            href="/gallery"
            className="bg-sprout text-night transition-colors duration-300 ease-out hover:bg-sprout/90"
          >
            View Full Gallery
          </ActionButton>
        </motion.div>
      </div>
    </section>
  );
}
