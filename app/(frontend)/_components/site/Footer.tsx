"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUp, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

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
  { icon: FiMail, label: "info@toymu.org", href: "mailto:info@toymu.org" },
  { icon: FiPhone, label: "+880 123 456 7890", href: "tel:+8801234567890" },
  { icon: FiMapPin, label: "Bandarban, Chittagong Hill Tracts", href: null },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-night text-white">
      {/* ─── TOP BAND — logo + back to top ────────────────── */}
      <div className="border-b border-white/10">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
              <Link
                href="/"
                className="inline-flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-4 focus-visible:ring-offset-night"
              >
                <Image
                  src="/toymu-logo.png"
                  alt="Toymu Foundation"
                  width={220}
                  height={72}
                  className="h-14 w-auto object-contain sm:h-16"
                  priority={false}
                />
              </Link>
            </motion.div>

            <motion.button
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.15 }}
              type="button"
              onClick={scrollToTop}
              className="group flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-sprout/70 transition-colors duration-300 hover:text-sprout focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-4 focus-visible:ring-offset-night"
            >
              Back to top
              <span className="grid h-9 w-9 place-items-center rounded-full border border-sprout/30 transition-all duration-300 group-hover:border-sprout group-hover:bg-sprout group-hover:text-night">
                <FiArrowUp className="h-4 w-4" />
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* ─── MIDDLE — link columns + contact ─────────────── */}
      <div className="border-b border-white/10">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.2fr)] lg:gap-12">
            {LINK_GROUPS.map((group, gi) => (
              <motion.div
                key={group.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: 0.1 + gi * 0.1 }}
              >
                <h3 className="mb-5 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-sprout">
                  <span
                    aria-hidden
                    className="h-1 w-1 rotate-45 rounded-[50%_50%_50%_0] bg-sprout"
                  />
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-2 text-[14px] text-white/70 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:text-sprout"
                      >
                        <span className="relative">
                          {link.label}
                          <span
                            aria-hidden
                            className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-sprout transition-transform duration-500 ease-out group-hover:scale-x-100"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.4 }}>
              <h3 className="mb-5 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-sprout">
                <span
                  aria-hidden
                  className="h-1 w-1 rotate-45 rounded-[50%_50%_50%_0] bg-sprout"
                />
                Contact
              </h3>
              <ul className="space-y-4">
                {CONTACT.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sprout/80">
                      <item.icon className="h-3.5 w-3.5" />
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="pt-1.5 text-[13px] text-white/70 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:text-sprout"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="pt-1.5 text-[13px] text-white/70">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ─── BOTTOM BAR ──────────────────────────────────── */}
      <div className="relative z-10">
        <div className="mx-auto w-full max-w-[1280px] px-5 py-6 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="text-[11px] text-white/50"
            >
              © {new Date().getFullYear()} Toymu Foundation. All rights
              reserved.
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-5"
            >
              <Link
                href="/privacy"
                className="text-[11px] text-white/50 transition-colors duration-300 hover:text-sprout focus-visible:outline-none focus-visible:text-sprout"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[11px] text-white/50 transition-colors duration-300 hover:text-sprout focus-visible:outline-none focus-visible:text-sprout"
              >
                Terms of Use
              </Link>
              <span aria-hidden className="h-3 w-px bg-white/20" />
              <span className="text-[11px] text-white/50">
                Made with care in Bangladesh
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
