"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { Container } from "./Container";
import { fadeUpMount } from "@/lib/motion";
import WordReveal from "./WordReveal";

type Crumb = { label: string; href?: string };
type Action = { label: string; href: string; variant?: "primary" | "ghost" };

type PageBannerProps = {
  breadcrumbs: Crumb[];
  lineOne: string;
  lineTwo: string;
  description?: string;
  animationKey: string;
  image: string;
  location?: string;
  actions?: Action[];
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function PageBanner({
  breadcrumbs,
  lineOne,
  lineTwo,
  description,
  animationKey,
  image,
  location,
  actions,
}: PageBannerProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={ref}
      className="relative isolate -mt-[84px] flex min-h-[640px] items-end overflow-hidden bg-night pt-[180px] pb-16 text-white sm:min-h-[720px] sm:pb-20 lg:min-h-[82vh] lg:pb-24"
    >
      <motion.div
        style={{ y: yImage, scale, willChange: "transform" }}
        className="absolute inset-0 -z-20 transform-gpu"
      >
        <Image
          src={image}
          alt="TOYMU community work in the Chittagong Hill Tracts"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-night/80 via-night/20 to-transparent"
      />

      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.08] mix-blend-overlay"
      >
        <filter id="banner-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#banner-grain)" />
      </svg>

      <Container>
        <div className="max-w-[820px]">
          <motion.nav
            {...fadeUpMount(0, 12)}
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60"
          >
            {breadcrumbs.map((crumb, i) => {
              const isLast = i === breadcrumbs.length - 1;
              return (
                <span key={crumb.label} className="flex items-center gap-2.5">
                  {crumb.href && !isLast ? (
                    <a
                      href={crumb.href}
                      className="transition-colors hover:text-sprout"
                    >
                      {crumb.label}
                    </a>
                  ) : (
                    <span className={isLast ? "text-sprout" : undefined}>
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && (
                    <span aria-hidden className="h-px w-4 bg-white/40" />
                  )}
                </span>
              );
            })}
          </motion.nav>

          <motion.div {...fadeUpMount(0.15, 20)}>
            <WordReveal
              as="h1"
              text={lineOne}
              show
              animationKey={`${animationKey}-l1`}
              direction="right"
              staggerMs={45}
              className="font-heading text-[clamp(2.8rem,7vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.05em] text-white [text-wrap:balance]"
            />
            <WordReveal
              as="h1"
              text={lineTwo}
              show
              animationKey={`${animationKey}-l2`}
              direction="left"
              delayMs={160}
              staggerMs={45}
              className="font-heading text-[clamp(2.8rem,7vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.05em] text-sprout [text-wrap:balance]"
            />
          </motion.div>

          <motion.div
            {...fadeUpMount(0.3, 12)}
            className="mt-10 flex items-center gap-4"
          >
            <span aria-hidden className="h-px w-12 bg-sprout" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/50">
              Since 1994
            </span>
          </motion.div>

          {description && (
            <motion.p
              {...fadeUpMount(0.4, 20)}
              className="mt-6 max-w-[56ch] text-[15px] leading-[1.85] text-white/80 sm:text-[17px]"
            >
              {description}
            </motion.p>
          )}

          {actions && actions.length > 0 && (
            <motion.div
              {...fadeUpMount(0.5, 20)}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              {actions.slice(0, 2).map((a) =>
                a.variant === "ghost" ? (
                  <a
                    key={a.label}
                    href={a.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur transition-colors hover:border-white hover:bg-white/10"
                  >
                    {a.label}
                  </a>
                ) : (
                  <a
                    key={a.label}
                    href={a.href}
                    className="group inline-flex items-center gap-2 rounded-full bg-sprout px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:bg-white"
                  >
                    {a.label}
                    <FiArrowRight
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                ),
              )}
            </motion.div>
          )}
        </div>
      </Container>

      {location && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.4 }}
          className="absolute bottom-8 right-8 hidden items-center gap-2 rounded-full border border-white/20 bg-night/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:inline-flex"
        >
          <FiMapPin aria-hidden className="text-sprout" />
          {location}
        </motion.span>
      )}
    </section>
  );
}
