"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiTwitter,
  FiYoutube,
} from "react-icons/fi";

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

const LINK_GROUPS = [
  {
    title: "Organization",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Our Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Annual Reports", href: "/reports" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Our Work",
    links: [
      { label: "Working Sectors", href: "/working-sectors" },
      { label: "Projects", href: "/projects" },
      { label: "Impact", href: "/impact" },
      { label: "Gallery", href: "/gallery" },
      { label: "News & Updates", href: "/news" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Partner With Us", href: "/partners" },
      { label: "Donate", href: "/donate" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Newsletter", href: "/newsletter" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const CONTACT = [
  {
    icon: FiMail,
    label: "Write to us",
    value: "info@toymu.org",
    href: "mailto:info@toymu.org",
  },
  {
    icon: FiPhone,
    label: "Call us",
    value: "+880 123 456 7890",
    href: "tel:+8801234567890",
  },
  {
    icon: FiMapPin,
    label: "Visit us",
    value: "Bandarban, Chittagong Hill Tracts",
    href: null as string | null,
  },
];

// Placeholder links: replace with the real social pages.
const SOCIALS = [
  { icon: FiFacebook, label: "Facebook", href: "https://facebook.com" },
  { icon: FiInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: FiTwitter, label: "Twitter", href: "https://twitter.com" },
  { icon: FiLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: FiYoutube, label: "YouTube", href: "https://youtube.com" },
];

// Focus areas shown as chips in the call-to-action card.
const FOCUS_AREAS = ["Education", "Health", "Women", "Environment", "Relief"];

/* ------------------------------------------------------------------ */
/* Shared bits                                                        */
/* ------------------------------------------------------------------ */

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-night";

const TILE_SHAPES = [
  "rounded-tl-[44px] rounded-br-[44px] rounded-tr-xl rounded-bl-xl",
  "rounded-tr-[44px] rounded-bl-[44px] rounded-tl-xl rounded-br-xl",
];

/* ------------------------------------------------------------------ */
/* Footer                                                             */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

  return (
    <footer className="relative isolate bg-night text-white">
      {/* <Hills /> */}

      <div className="relative overflow-hidden">
        <Decor reduceMotion={!!reduceMotion} />

        <div className="relative mx-auto w-full max-w-[1280px] px-5 pb-6 pt-16 sm:px-6 sm:pt-20 lg:px-10 lg:pt-24">
          {/* 1. Call to action */}
          <CtaCard reduceMotion={!!reduceMotion} />

          {/* 2. Brand + newsletter + links */}
          <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
            <motion.div {...fadeUp(0)} className="min-w-0">
              <Link
                href="/"
                className={`inline-flex items-center rounded-lg ${focusRing}`}
              >
                <Image
                  src="/toymu-logo.png"
                  alt="Toymu Foundation"
                  width={220}
                  height={72}
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </Link>

              <p className="mt-6 max-w-[40ch] text-[15px] leading-[1.75] text-white/70">
                Standing with communities through education, health,
                women&apos;s empowerment, environment and relief.
              </p>

              <Newsletter />

              <ul className="mt-8 flex flex-wrap gap-2.5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className={`grid h-11 w-11 place-items-center rounded-[50%_50%_50%_8px] border border-white/20 text-white/80 transition-[border-radius,background-color,color,border-color] duration-500 hover:rounded-[50%_8px_50%_50%] hover:border-sprout hover:bg-sprout hover:text-night ${focusRing}`}
                    >
                      <s.icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
              {LINK_GROUPS.map((group, gi) => (
                <motion.nav
                  key={group.title}
                  aria-label={group.title}
                  {...fadeUp(0.1 + gi * 0.1)}
                  className={gi === 2 ? "col-span-2 sm:col-span-1" : undefined}
                >
                  <h3 className="mb-6 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-sprout">
                    <span
                      aria-hidden
                      className="h-2 w-2 shrink-0 rounded-[50%_0] bg-sprout"
                    />
                    {group.title}
                  </h3>
                  <ul className="space-y-3.5">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className={`group inline-flex items-center gap-0 rounded text-[15px] text-white/70 transition-[color,gap] duration-300 hover:gap-2.5 hover:text-white focus-visible:text-white ${focusRing}`}
                        >
                          <span
                            aria-hidden
                            className="h-2 w-0 shrink-0 rounded-[50%_0] bg-sprout transition-[width] duration-300 group-hover:w-2 group-focus-visible:w-2"
                          />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.nav>
              ))}
            </div>
          </div>

          {/* 3. Contact tiles */}
          <ul className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-20">
            {CONTACT.map((item, i) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[50%_0] bg-sprout/15 text-sprout transition-colors duration-300 group-hover:bg-sprout group-hover:text-night">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-sprout/80">
                      {item.label}
                    </span>
                    <span className="mt-1 block break-words text-[15px] text-white">
                      {item.value}
                    </span>
                  </span>
                  {item.href && (
                    <FiArrowUpRight
                      aria-hidden
                      className="h-5 w-5 shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sprout"
                    />
                  )}
                </>
              );
              const shape = `group flex items-center gap-4 border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors duration-300 ${TILE_SHAPES[i % 2]}`;
              return (
                <motion.li key={item.label} {...fadeUp(i * 0.1)}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className={`${shape} hover:border-sprout/60 hover:bg-white/[0.08] ${focusRing}`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={shape}>{inner}</div>
                  )}
                </motion.li>
              );
            })}
          </ul>

          {/* 4. Oversized wordmark */}
          <WordMark />

          {/* 5. Bottom bar */}
          <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-white/10 pt-6">
            <p className="text-[12px] text-white/50">
              © {new Date().getFullYear()} Toymu Foundation. All rights
              reserved.
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-white/50">
              <Link
                href="/privacy"
                className={`rounded transition-colors duration-300 hover:text-sprout ${focusRing}`}
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className={`rounded transition-colors duration-300 hover:text-sprout ${focusRing}`}
              >
                Terms of Use
              </Link>
              <span
                aria-hidden
                className="hidden h-3 w-px bg-white/20 sm:block"
              />
              <span>Made with care in Bangladesh</span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className={`group flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-sprout/80 transition-colors duration-300 hover:text-sprout ${focusRing}`}
            >
              Back to top
              <span className="grid h-11 w-11 place-items-center rounded-[50%_50%_50%_8px] border border-sprout/40 transition-[border-radius,background-color,color] duration-500 group-hover:rounded-[50%_8px_50%_50%] group-hover:bg-sprout group-hover:text-night">
                <FiArrowUp className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Hill ridge: rises from the footer into the section above            */
/* ------------------------------------------------------------------ */

function Hills() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -translate-y-[calc(100%-1px)]"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 lg:h-20"
      >
        <path
          className="fill-night opacity-40"
          d="M0 120V58C110 20 210 6 330 34C450 62 540 4 680 14C830 26 920 74 1070 52C1190 34 1320 4 1440 38V120Z"
        />
        <path
          className="fill-night"
          d="M0 120V84C140 52 250 40 380 66C510 92 600 40 740 50C880 60 970 100 1110 84C1230 70 1340 46 1440 70V120Z"
        />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Background decoration                                              */
/* ------------------------------------------------------------------ */

function Decor({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-sprout opacity-[0.07] blur-3xl" />
      <motion.div
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute -right-32 top-[38%] h-[460px] w-[460px] rounded-[50%_0] border border-sprout opacity-[0.14] lg:-right-20"
      />
      <div className="absolute -right-10 top-[44%] h-[300px] w-[300px] rounded-[50%_0] border border-sprout opacity-[0.1]" />
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Call to action card                                                */
/* ------------------------------------------------------------------ */

function CtaCard({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.section
      aria-labelledby="footer-cta-title"
      {...fadeUp(0)}
      className="relative overflow-hidden rounded-tl-[72px] rounded-br-[72px] rounded-tr-[24px] rounded-bl-[24px] bg-sprout text-night lg:rounded-tl-[130px] lg:rounded-br-[130px] lg:rounded-tr-[32px] lg:rounded-bl-[32px]"
    >
      {/* Decorative rings and leaves */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full border border-night opacity-[0.12]" />
        <div className="absolute -right-6 -top-6 h-[220px] w-[220px] rounded-full border border-night opacity-[0.12]" />
        <motion.div
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-24 right-1/4 h-[260px] w-[260px] rounded-[50%_0] border-2 border-night opacity-[0.1]"
        />
      </div>

      <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:p-16">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em]">
            <span
              aria-hidden
              className="h-2.5 w-2.5 rounded-[50%_0] bg-night"
            />
            Join the movement
          </p>
          <h2
            id="footer-cta-title"
            className="max-w-[16ch] font-heading text-[clamp(2.1rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]"
          >
            Small acts. Lasting change.
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-night/80 sm:text-lg">
            Give, volunteer or partner with us. Every contribution helps a
            family, a child or a community move forward.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/donate"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-night px-7 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-night/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-night focus-visible:ring-offset-2 focus-visible:ring-offset-sprout"
            >
              Donate now
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/volunteer"
              className="inline-flex h-12 items-center rounded-full border-2 border-night px-7 text-[15px] font-semibold transition-colors duration-300 hover:bg-night hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-night focus-visible:ring-offset-2 focus-visible:ring-offset-sprout"
            >
              Become a volunteer
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.22em] text-night/70">
            Where your support goes
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {FOCUS_AREAS.map((area, i) => (
              <li key={area}>
                <Link
                  href="/working-sectors"
                  className={`inline-block border border-night/25 bg-night/[0.06] px-5 py-2.5 text-[14px] font-semibold transition-colors duration-300 hover:bg-night hover:text-sprout focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-night ${
                    i % 2
                      ? "rounded-[8px_22px_8px_22px]"
                      : "rounded-[22px_8px_22px_8px]"
                  }`}
                >
                  {area}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/* Newsletter (UI only: connect `onSubmit` to your API)                */
/* ------------------------------------------------------------------ */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: send `email` to your newsletter endpoint here.
    setDone(true);
  };

  return (
    <div className="mt-8 max-w-[440px]">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-sprout">
        Stay in the loop
      </p>

      {done ? (
        <p
          role="status"
          className="rounded-[22px_8px_22px_8px] border border-sprout/40 bg-sprout/10 px-5 py-4 text-[15px] text-white"
        >
          Thank you. We&apos;ll be in touch.
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate={false}>
          <label htmlFor="footer-email" className="sr-only">
            Email address
          </label>
          <div className="flex items-center rounded-full border border-white/20 bg-white/[0.05] p-1.5 transition-colors duration-300 focus-within:border-sprout">
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              autoComplete="email"
              className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-white outline-none placeholder:text-white/40"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-[50%_50%_50%_10px] bg-sprout text-night transition-[border-radius] duration-500 hover:rounded-[50%_10px_50%_50%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-night"
            >
              <FiSend className="h-[18px] w-[18px]" />
            </button>
          </div>
          <p className="mt-3 text-[13px] text-white/50">
            Field stories and updates, straight to your inbox.
          </p>
        </form>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Oversized outline wordmark that fades into the bottom bar           */
/* ------------------------------------------------------------------ */

function WordMark() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: EASE }}
      className="pointer-events-none mt-14 select-none overflow-hidden text-center lg:mt-20"
    >
      <span className="block font-heading text-[clamp(5rem,27vw,24rem)] font-bold uppercase leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(201,242,107,0.22)] [mask-image:linear-gradient(to_bottom,black_25%,transparent_95%)]">
        Toymu
      </span>
    </motion.div>
  );
}
