"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const EASE = [0.22, 1, 0.36, 1] as const;

const QUICK_LINKS = [
  { label: "About Us", href: "/about-us" },
  { label: "Working Sectors", href: "/working-sectors" },
  { label: "Projects", href: "/projects" },
  { label: "News & Updates", href: "/news" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Contact", href: "/contact" },
];

// Fixed positions (no randomness) so server and client render the same.
const DRIFTING_LEAVES = [
  {
    left: "7%",
    top: "20%",
    size: 28,
    rotate: -20,
    dur: 9,
    delay: 0,
    solid: true,
  },
  {
    left: "90%",
    top: "16%",
    size: 40,
    rotate: 25,
    dur: 11,
    delay: 1,
    solid: false,
  },
  {
    left: "15%",
    top: "60%",
    size: 18,
    rotate: 40,
    dur: 8,
    delay: 0.5,
    solid: false,
  },
  {
    left: "82%",
    top: "56%",
    size: 30,
    rotate: -35,
    dur: 10,
    delay: 2,
    solid: true,
  },
  {
    left: "48%",
    top: "9%",
    size: 16,
    rotate: 10,
    dur: 7,
    delay: 1.5,
    solid: true,
  },
  {
    left: "70%",
    top: "34%",
    size: 14,
    rotate: -10,
    dur: 9,
    delay: 0.8,
    solid: false,
  },
  {
    left: "28%",
    top: "30%",
    size: 14,
    rotate: 30,
    dur: 12,
    delay: 2.4,
    solid: false,
  },
];

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-night";

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

export default function NotFound() {
  const router = useRouter();
  const reduceMotion = !!useReducedMotion();

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  return (
    <main className="relative isolate -mt-[84px] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-night px-5 pb-44 pt-[140px] text-center text-white sm:px-6">
      <Backdrop reduceMotion={reduceMotion} />

      <div className="relative z-10 mx-auto w-full max-w-[820px]">
        {/* Big 404 with a growing sprout as the zero */}
        <div
          aria-hidden
          className="mb-8 flex items-center justify-center gap-[0.04em] font-heading text-[clamp(7rem,26vw,17rem)] font-bold leading-none tracking-[-0.06em]"
        >
          <motion.span {...rise(0)} className="block">
            4
          </motion.span>
          <SproutZero />
          <motion.span {...rise(0.15)} className="block">
            4
          </motion.span>
        </div>

        <motion.p
          {...rise(0.3)}
          className="mb-4 flex items-center justify-center gap-3 text-[12px] font-bold uppercase tracking-[0.22em] text-sprout"
        >
          <span aria-hidden className="h-2.5 w-2.5 rounded-[50%_0] bg-sprout" />
          Error 404
          <span aria-hidden className="h-px w-12 bg-sprout/50" />
        </motion.p>

        <motion.h1
          {...rise(0.4)}
          className="font-heading text-[clamp(1.9rem,4.6vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.03em] [text-wrap:balance]"
        >
          This path hasn&apos;t grown yet.
        </motion.h1>

        <motion.p
          {...rise(0.5)}
          className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed text-white/75 sm:text-lg"
        >
          The page you&apos;re looking for may have moved, or the link may be
          broken. Let&apos;s take you back to where the work happens.
        </motion.p>

        <motion.div
          {...rise(0.6)}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/"
            className={`group inline-flex h-12 items-center gap-2.5 rounded-full bg-sprout px-7 text-[15px] font-semibold text-night transition-colors duration-300 hover:bg-white ${focusRing}`}
          >
            Back to home
            <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={goBack}
            className={`inline-flex h-12 items-center gap-2.5 rounded-full border-2 border-white/30 px-7 text-[15px] font-semibold text-white transition-colors duration-300 hover:border-sprout hover:text-sprout ${focusRing}`}
          >
            <FiArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </motion.div>

        <motion.nav
          aria-label="Helpful pages"
          {...rise(0.75)}
          className="mt-14"
        >
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white/50">
            Or try one of these
          </p>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {QUICK_LINKS.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`inline-block border border-white/20 bg-white/[0.05] px-5 py-2.5 text-[14px] font-semibold text-white/85 backdrop-blur-sm transition-colors duration-300 hover:border-sprout hover:bg-sprout hover:text-night ${focusRing} ${
                    i % 2
                      ? "rounded-[8px_22px_8px_22px]"
                      : "rounded-[22px_8px_22px_8px]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* The "0": a leaf with a sprout that grows in                         */
/* ------------------------------------------------------------------ */

function SproutZero() {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.6, rotate: -18 }}
      animate={{ opacity: 1, scale: 1, rotate: -6 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className="relative grid h-[0.82em] w-[0.72em] place-items-center rounded-[50%_0] bg-sprout"
    >
      <svg
        viewBox="0 0 100 120"
        className="h-[74%] w-auto overflow-visible"
        fill="none"
        aria-hidden
      >
        {/* ground */}
        <motion.path
          d="M14 112 C34 104 66 104 86 112"
          stroke="currentColor"
          className="text-night"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
        />
        {/* stem */}
        <motion.path
          d="M50 108 C50 88 48 68 52 46"
          stroke="currentColor"
          className="text-night"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1 }}
        />
        {/* left leaf */}
        <motion.path
          d="M50 82 C28 82 17 68 17 52 C36 52 50 64 50 82 Z"
          fill="currentColor"
          className="text-night"
          style={{ transformBox: "fill-box", transformOrigin: "100% 100%" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.7 }}
        />
        {/* right leaf */}
        <motion.path
          d="M52 58 C74 58 85 44 85 28 C66 28 52 40 52 58 Z"
          fill="currentColor"
          className="text-night"
          style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.95 }}
        />
      </svg>
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Background: glow, drifting leaves, hills and a trail that ends      */
/* ------------------------------------------------------------------ */

function Backdrop({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute left-1/2 top-[34%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sprout opacity-[0.08] blur-3xl" />
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

      {DRIFTING_LEAVES.map((leaf, i) => (
        <motion.span
          key={i}
          className={`absolute block rounded-[50%_0] border border-sprout ${
            leaf.solid ? "bg-sprout opacity-[0.18]" : "opacity-[0.3]"
          }`}
          style={{
            left: leaf.left,
            top: leaf.top,
            width: leaf.size,
            height: leaf.size,
            rotate: leaf.rotate,
          }}
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -20, 0],
                  rotate: [leaf.rotate, leaf.rotate + 14, leaf.rotate],
                }
          }
          transition={{
            duration: leaf.dur,
            delay: leaf.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Hills with a dotted trail that fades out halfway */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[26vh] min-h-[150px] w-full"
      >
        <path
          className="fill-sprout opacity-[0.07]"
          d="M0 320V170C160 120 300 90 460 130C620 170 720 90 900 100C1080 110 1200 170 1440 120V320Z"
        />
        <path
          className="fill-sprout opacity-[0.13]"
          d="M0 320V230C180 190 320 170 500 210C680 250 800 190 980 190C1160 190 1300 240 1440 210V320Z"
        />
        <motion.path
          d="M720 320C700 292 764 272 732 248C700 224 640 232 652 206C662 186 722 190 720 168"
          className="stroke-sprout"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 12"
          fill="none"
          vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0 }}
          animate={
            reduceMotion
              ? { opacity: 0.6 }
              : { opacity: 0.6, strokeDashoffset: [0, -28] }
          }
          transition={{
            opacity: { duration: 1.2, delay: 1.2 },
            strokeDashoffset: {
              duration: 1.6,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        />
      </svg>
    </div>
  );
}
