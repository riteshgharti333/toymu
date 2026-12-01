"use client";

import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCompass,
  FiFileText,
  FiImage,
  FiMail,
  FiUsers,
} from "react-icons/fi";

import { fadeUp, EASE } from "@/lib/motion";
import { Container } from "@/app/(frontend)/_components/ui/Container";

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

const LINKS = [
  {
    label: "About Us",
    description: "Our history, mission and governance.",
    href: "/about",
    icon: FiUsers,
  },
  {
    label: "Our Programs",
    description: "Development work across the Hill Tracts.",
    href: "/programs",
    icon: FiCompass,
  },
  {
    label: "News & Updates",
    description: "Latest stories from the field.",
    href: "/resources/news",
    icon: FiFileText,
  },
  {
    label: "Gallery",
    description: "Photo albums from our activities.",
    href: "/gallery",
    icon: FiImage,
  },
];

export default function NotFound() {
  return (
    <section
      aria-labelledby="notfound-heading"
      className="relative scroll-mt-24 bg-mist py-20 sm:py-28 lg:py-36"
    >
      <Container>
        <div className="mx-auto max-w-[820px] text-center">
          <motion.p
            {...reveal(0)}
            className="flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary"
          >
            <span aria-hidden className="h-2 w-2 rotate-45 bg-primary" />
            Error 404
          </motion.p>

          <motion.h1
            {...reveal(0.1)}
            id="notfound-heading"
            className="mt-6 font-heading text-[clamp(2rem,5.5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.035em] text-night [text-wrap:balance]"
          >
            We couldn&apos;t find that page.
          </motion.h1>

          <motion.p
            {...reveal(0.2)}
            className="mx-auto mt-5 max-w-[52ch] text-[15px] leading-[1.85] text-body/85 sm:text-base"
          >
            The page may have been moved, renamed or removed. You can return to
            the homepage or explore one of the sections below.
          </motion.p>

          <motion.div
            {...reveal(0.3)}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="/"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night sm:w-auto"
            >
              <FiArrowLeft
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Home
            </a>
            <a
              href="/contact"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-night/20 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night hover:bg-night hover:text-white sm:w-auto"
            >
              Report a Broken Link
              <FiMail aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.45)}
          className="mx-auto mt-16 max-w-[1000px] sm:mt-20"
        >
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
            Popular Destinations
          </p>
          <ul role="list" className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {LINKS.map(({ label, description, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className="group flex items-center gap-4 rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-5 transition-colors hover:border-primary/50 sm:p-6"
                >
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-lg text-primary transition-colors group-hover:bg-primary group-hover:text-white"
                  >
                    <Icon />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block font-heading text-base font-bold leading-snug text-night">
                      {label}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-body/75">
                      {description}
                    </span>
                  </span>
                  <FiArrowRight
                    aria-hidden
                    className="shrink-0 text-night/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
