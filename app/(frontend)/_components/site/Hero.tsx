"use client";

import Image from "next/image";
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";

import { ActionButton, SecondaryButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";
import CountUp from "../ui/CountUp";

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const AUTOPLAY_MS = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;

type Slide = {
  tab: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  focus?: string;
  stat?: { value: number; label: string; prefix?: string; suffix?: string };
};

const slides: Slide[] = [
  {
    tab: "Education",
    title: "Every child deserves a place to learn",
    description:
      "Help children stay in school with books, supplies and people who believe in what they can become.",
    image:
      "https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1600&q=80",
    alt: "Children learning together in a classroom",
    focus: "center 40%",
    stat: { value: 1240, label: "children supported", suffix: "+" },
  },
  {
    tab: "Health",
    title: "Care that reaches the last home",
    description:
      "Bring health checks and clear guidance closer to families who live far from services.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    alt: "A health worker speaking with a family",
    focus: "center 35%",
    stat: { value: 86, label: "health camps held" },
  },
  {
    tab: "Women",
    title: "When women lead, families grow stronger",
    description:
      "Back women with practical skills and the confidence to earn, decide and lead.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1600&q=80",
    alt: "Women taking part in a skills workshop",
    focus: "center 30%",
    stat: { value: 540, label: "women trained", suffix: "+" },
  },
  {
    tab: "Environment",
    title: "Plant today for the shade of tomorrow",
    description:
      "Work with local communities to protect land, water and the green spaces they share.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80",
    alt: "Volunteers planting young trees",
    focus: "center 50%",
    stat: { value: 12000, label: "trees planted", suffix: "+" },
  },
  {
    tab: "Relief",
    title: "Standing together when it matters most",
    description:
      "Help families get food, shelter and essentials when a crisis turns life upside down.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1600&q=80",
    alt: "Volunteers handing out relief supplies",
    focus: "center 45%",
    stat: { value: 3200, label: "families reached", suffix: "+" },
  },
];

/* ------------------------------------------------------------------ */
/* Shared bits                                                        */
/* ------------------------------------------------------------------ */

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#C9F26B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#062B1A]";

const SHAPES = [
  "rounded-tl-[88px] rounded-br-[88px] rounded-tr-[20px] rounded-bl-[20px] lg:rounded-tl-[170px] lg:rounded-br-[170px] lg:rounded-tr-[28px] lg:rounded-bl-[28px]",
  "rounded-tr-[88px] rounded-bl-[88px] rounded-tl-[20px] rounded-br-[20px] lg:rounded-tr-[170px] lg:rounded-bl-[170px] lg:rounded-tl-[28px] lg:rounded-br-[28px]",
  "rounded-l-[20px] rounded-r-[160px] lg:rounded-l-[28px] lg:rounded-r-[300px]",
];

const SHAPE_MORPH =
  "transition-[border-radius] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

// useLayoutEffect on the client, useEffect on the server (avoids SSR warning)
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Fade-up with an explicit exit, so slides never linger or overlap.
const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 24, transition: { duration: 0.25, ease: "easeIn" } },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay },
  }),
};

/* ------------------------------------------------------------------ */
/* Autoplay: one rAF loop drives a motion value (no React re-renders)  */
/* ------------------------------------------------------------------ */

function useAutoplay(
  enabled: boolean,
  duration: number,
  resetKey: number,
  onComplete: () => void,
) {
  const progress = useMotionValue(0);
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    progress.set(0);
  }, [resetKey, progress]);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(now - last, 100));
      last = now;
      const next = progress.get() + dt / duration;
      if (next >= 1) {
        progress.set(0);
        done.current();
        return;
      }
      progress.set(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, duration, resetKey, progress]);

  return progress;
}

/* ------------------------------------------------------------------ */
/* Hero                                                               */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const reduceMotion = !!useReducedMotion();
  const count = slides.length;

  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });

  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [ready, setReady] = useState(false);

  // Small delay so the first frame paints in its "before" state and the
  // entrance transitions actually play.
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(id);
  }, []);

  // Only the current and the NEXT image are mounted ahead of time, and once
  // an image has been mounted it stays, so crossfades never wait on a download.
  const seen = useRef(new Set<number>([0, 1 % count]));
  seen.current.add(active);
  seen.current.add((active + 1) % count);
  const mounted = slides.map((_, i) => seen.current.has(i));

  // Autoplay stops when off-screen, paused, or a keyboard user is inside.
  const playing = ready && inView && !userPaused && !focusPaused;

  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);
  const prev = useCallback(
    () => setActive((i) => (i - 1 + count) % count),
    [count],
  );
  const togglePlay = useCallback(() => setUserPaused((p) => !p), []);

  const progress = useAutoplay(playing, AUTOPLAY_MS, active, next);

  return (
    <MotionConfig reducedMotion="never">
      <section
        ref={sectionRef}
        aria-roledescription="carousel"
        aria-label="Our work"
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) setFocusPaused(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocusPaused(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
        }}
        className="relative isolate -mt-[84px] overflow-hidden bg-[#062B1A] text-white"
      >
        <Backdrop
          active={active}
          ready={ready}
          zoom={!reduceMotion}
          mounted={mounted}
        />

        <div className="mx-auto flex min-h-[max(700px,100svh)] max-w-[1232px] flex-col px-4 pb-8 pt-[124px] sm:px-8 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-20 lg:pb-16">
          <div className="min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="mb-6 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-[#C9F26B]"
            >
              <span
                aria-hidden
                className="h-2.5 w-2.5 rounded-[50%_0] bg-[#C9F26B]"
              />
              Toymu Foundation
              <span aria-hidden className="h-px w-12 bg-[#C9F26B]/50" />
            </motion.p>

            <SlideCopy active={active} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            className="mt-8 lg:mt-0"
          >
            <PhotoFrame
              active={active}
              ready={ready}
              zoom={!reduceMotion}
              mounted={mounted}
              onNext={next}
              onPrev={prev}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-auto w-full pt-8 lg:col-span-2 lg:mt-0 lg:pt-0"
          >
            <Controls
              active={active}
              progress={progress}
              userPaused={userPaused}
              onSelect={setActive}
              onPrev={prev}
              onNext={next}
              onTogglePlay={togglePlay}
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

/* ------------------------------------------------------------------ */
/* Crossfading image layer. Every slide's layer stays in the DOM and    */
/* only its opacity / scale change via CSS transitions, which run on    */
/* the compositor (no mount/unmount, no JS per frame).                  */
/* ------------------------------------------------------------------ */

type LayerProps = {
  src: string;
  alt: string;
  focus?: string;
  on: boolean;
  mount: boolean;
  zoom: boolean;
  priority: boolean;
  sizes: string;
  fadeMs: number;
  zoomMs: number;
  fromScale: number;
};

const CrossfadeImage = memo(function CrossfadeImage({
  src,
  alt,
  focus,
  on,
  mount,
  zoom,
  priority,
  sizes,
  fadeMs,
  zoomMs,
  fromScale,
}: LayerProps) {
  return (
    <div
      aria-hidden={!on}
      className="absolute inset-0"
      style={{
        opacity: on ? 1 : 0,
        transition: `opacity ${fadeMs}ms ease-in-out`,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          // Slow zoom while active; snaps back only after the fade-out ends.
          transform: `scale(${on || !zoom ? 1 : fromScale})`,
          transition: `transform ${on ? zoomMs : 0}ms linear ${on ? 0 : fadeMs}ms`,
          willChange: on ? "transform" : undefined,
        }}
      >
        {mount && (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? undefined : "eager"}
            fetchPriority={priority ? undefined : "low"}
            draggable={false}
            sizes={sizes}
            onLoad={(e) => {
              // Decode ahead of time so the first frame of the fade is smooth
              e.currentTarget.decode?.().catch(() => {});
            }}
            className="select-none object-cover"
            style={{ objectPosition: focus ?? "center" }}
          />
        )}
      </div>
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Full-view background                                               */
/* ------------------------------------------------------------------ */

function Backdrop({
  active,
  ready,
  zoom,
  mounted,
}: {
  active: number;
  ready: boolean;
  zoom: boolean;
  mounted: boolean[];
}) {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 -z-20 overflow-hidden bg-[#062B1A]"
      >
        {slides.map((s, i) => (
          <CrossfadeImage
            key={s.image}
            src={s.image}
            alt=""
            focus={s.focus}
            on={ready && i === active}
            mount={mounted[i]}
            zoom={zoom}
            priority={i === 0}
            sizes="100vw"
            fadeMs={1400}
            zoomMs={AUTOPLAY_MS + 1400}
            fromScale={1.06}
          />
        ))}
      </div>
      <Shading />
    </>
  );
}

// Static: never re-renders
const Shading = memo(function Shading() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[#031A0F]/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#031A0F]/90 via-[#031A0F]/65 to-[#031A0F]/40 lg:via-[#031A0F]/55 lg:to-[#031A0F]/15" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#031A0F]/95 via-[#031A0F]/45 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#031A0F]/60 to-transparent" />
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Left column: all slides stacked so the height never jumps           */
/* ------------------------------------------------------------------ */

function SlideCopy({ active }: { active: number }) {
  return (
    <div className="grid min-w-0">
      {slides.map((s, i) => (
        <SlideItem key={s.tab} slide={s} on={i === active} />
      ))}
    </div>
  );
}

// Memoized: on each change only the outgoing and incoming slide re-render.
const SlideItem = memo(function SlideItem({
  slide,
  on,
}: {
  slide: Slide;
  on: boolean;
}) {
  const state = on ? "show" : "hidden";

  return (
    <div
      aria-hidden={!on}
      className={`col-start-1 row-start-1 self-start ${
        on ? "visible" : "invisible delay-300 [transition-property:visibility]"
      }`}
    >
      <WordReveal
        as="h1"
        text={slide.title}
        show={on}
        // Key only changes for the two slides that switch state
        animationKey={`${slide.tab}-${on ? "on" : "off"}`}
        className="max-w-[16ch] font-heading text-[clamp(2.5rem,min(5.6vw,10vh),5.25rem)] font-bold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]"
      />

      <motion.p
        variants={fadeVariants}
        custom={0.55}
        initial="hidden"
        animate={state}
        className="mt-6 max-w-[50ch] text-base leading-relaxed text-white/90 sm:text-lg"
      >
        {slide.description}
      </motion.p>

      <motion.div
        variants={fadeVariants}
        custom={0.7}
        initial="hidden"
        animate={state}
        className="mt-8 flex flex-wrap items-center gap-3"
      >
        <ActionButton href="/our-project" tabIndex={on ? 0 : -1}>
          Our projects
        </ActionButton>
        <SecondaryButton href="/about-us" tabIndex={on ? 0 : -1} tone="dark">
          About us
        </SecondaryButton>
      </motion.div>
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Controls                                                           */
/* ------------------------------------------------------------------ */

const Controls = memo(function Controls({
  active,
  progress,
  userPaused,
  onSelect,
  onPrev,
  onNext,
  onTogglePlay,
}: {
  active: number;
  progress: MotionValue<number>;
  userPaused: boolean;
  onSelect: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 border-t border-white/15 pt-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
      <ul className="flex w-full max-w-[320px] items-center gap-1.5 sm:gap-2 lg:max-w-[300px] lg:flex-1">
        {slides.map((s, i) => {
          const on = i === active;
          return (
            <li
              key={s.tab}
              className={`min-w-0 transition-[flex-grow] duration-500 ease-out ${
                on ? "flex-[2_1_0%]" : "flex-[1_1_0%]"
              }`}
            >
              <ProgressBar
                index={i}
                state={i < active ? "done" : on ? "active" : "idle"}
                label={`Show slide ${i + 1} of ${slides.length}: ${s.tab}`}
                progress={progress}
                onSelect={onSelect}
              />
            </li>
          );
        })}
      </ul>

      <div className="flex shrink-0 items-center gap-2">
        <RoundButton
          label="Previous slide"
          onClick={onPrev}
          d="M15 5l-7 7 7 7"
        />
        <RoundButton
          label={userPaused ? "Play slideshow" : "Pause slideshow"}
          onClick={onTogglePlay}
          d={userPaused ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"}
        />
        <RoundButton label="Next slide" onClick={onNext} d="M9 5l7 7-7 7" />
      </div>
    </div>
  );
});

/**
 * The fill and the glowing dot move with `transform` (compositor) instead of
 * `width` / `left` (layout), so the bar animates without triggering layout.
 */
const ProgressBar = memo(function ProgressBar({
  index,
  state,
  label,
  progress,
  onSelect,
}: {
  index: number;
  state: "done" | "active" | "idle";
  label: string;
  progress: MotionValue<number>;
  onSelect: (i: number) => void;
}) {
  const trackRef = useRef<HTMLSpanElement>(null);
  const width = useMotionValue(0);

  // Keep the track's pixel width in a motion value (updates during resize
  // and while the active bar grows).
  useIsoLayoutEffect(() => {
    if (state !== "active") return;
    const el = trackRef.current;
    if (!el) return;
    width.set(el.clientWidth);
    const ro = new ResizeObserver(() => width.set(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [state, width]);

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={label}
      aria-current={state === "active" ? "true" : undefined}
      className={`group flex min-h-[44px] w-full cursor-pointer items-center rounded-xl sm:min-h-[48px] ${focusRing}`}
    >
      <span aria-hidden className="relative block w-full">
        <span
          ref={trackRef}
          className="block h-1 w-full overflow-hidden rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-white/35 sm:h-1.5"
        >
          {state === "done" && (
            <span className="block h-full w-full rounded-full bg-[#C9F26B]" />
          )}
          {state === "active" && (
            <ProgressFill progress={progress} width={width} />
          )}
        </span>
        {state === "active" && (
          <ProgressDot progress={progress} width={width} />
        )}
      </span>
    </button>
  );
});

function ProgressFill({
  progress,
  width,
}: {
  progress: MotionValue<number>;
  width: MotionValue<number>;
}) {
  // Slides in from the left; hidden until the width is measured
  const x = useTransform([progress, width], ([p, w]: number[]) =>
    w === 0 ? -9999 : (p - 1) * w,
  );
  return (
    <motion.span
      className="block h-full w-full rounded-full bg-gradient-to-r from-[#B5E04F] to-[#DFFB9A] will-change-transform"
      style={{ x }}
    />
  );
}

function ProgressDot({
  progress,
  width,
}: {
  progress: MotionValue<number>;
  width: MotionValue<number>;
}) {
  const x = useTransform([progress, width], ([p, w]: number[]) => p * w);
  return (
    <motion.span
      className="absolute left-0 top-1/2 -ml-1 h-2 w-2 rounded-full bg-white shadow-[0_0_0_2px_rgba(201,242,107,0.35),0_0_10px_rgba(201,242,107,0.8)] will-change-transform sm:-ml-[5px] sm:h-2.5 sm:w-2.5"
      style={{ x, y: "-50%" }}
    />
  );
}

const RoundButton = memo(function RoundButton({
  label,
  onClick,
  d,
}: {
  label: string;
  onClick: () => void;
  d: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid h-10 w-10 cursor-pointer place-items-center rounded-[50%_50%_50%_8px] border border-white/35 bg-white/10 text-white backdrop-blur-md transition-[border-radius,background-color,color] duration-500 hover:rounded-[50%_8px_50%_50%] hover:bg-[#C9F26B] hover:text-[#062B1A] sm:h-12 sm:w-12 ${focusRing}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 sm:h-5 sm:w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d={d} />
      </svg>
    </button>
  );
});

/* ------------------------------------------------------------------ */
/* Photo frame                                                        */
/* ------------------------------------------------------------------ */

function PhotoFrame({
  active,
  ready,
  zoom,
  mounted,
  onNext,
  onPrev,
}: {
  active: number;
  ready: boolean;
  zoom: boolean;
  mounted: boolean[];
  onNext: () => void;
  onPrev: () => void;
}) {
  const shape = SHAPES[active % SHAPES.length];

  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div
        aria-hidden
        className={`absolute inset-0 translate-x-3 translate-y-3 border-2 border-[#C9F26B]/45 sm:translate-x-5 sm:translate-y-5 ${shape} ${SHAPE_MORPH}`}
      />

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) onNext();
          else if (info.offset.x > 60) onPrev();
        }}
        className="relative aspect-[4/3] w-full cursor-grab active:cursor-grabbing sm:aspect-[16/11] lg:aspect-auto lg:h-[min(640px,70svh)]"
      >
        {/* Shadow + ring live on their own layer, so the clipped photo layer
            above is cheap to repaint while the shape morphs. */}
        <div
          aria-hidden
          className={`absolute inset-0 bg-[#0D4A2B] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/25 ${shape} ${SHAPE_MORPH}`}
        />
        <div
          className={`absolute inset-0 overflow-hidden ${shape} ${SHAPE_MORPH}`}
        >
          {slides.map((s, i) => (
            <CrossfadeImage
              key={s.image}
              src={s.image}
              alt={s.alt}
              focus={s.focus}
              on={ready && i === active}
              mount={mounted[i]}
              zoom={zoom}
              priority={i === 0}
              sizes="(min-width: 1024px) 560px, 100vw"
              fadeMs={1100}
              zoomMs={AUTOPLAY_MS + 1100}
              fromScale={1.1}
            />
          ))}
        </div>
      </motion.div>

      <StatChip slide={slides[active]} active={active} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stat chip                                                          */
/* ------------------------------------------------------------------ */

const StatChip = memo(function StatChip({
  slide,
  active,
}: {
  slide: Slide;
  active: number;
}) {
  const stat = slide.stat;
  if (!stat) return null;

  const text = `${stat.prefix ?? ""}${stat.value.toLocaleString("en-US")}${stat.suffix ?? ""}`;
  const size =
    text.length <= 5
      ? "text-4xl lg:text-6xl"
      : text.length <= 7
        ? "text-3xl lg:text-5xl"
        : "text-3xl lg:text-4xl";

  return (
    <div
      className={`absolute bottom-3 left-3 z-10 w-fit max-w-[calc(100%-1.5rem)] transform-gpu border border-white/40 bg-white/25 px-4 py-3.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-[border-radius] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-5 sm:left-5 lg:-left-12 lg:bottom-14 lg:px-8 lg:py-6 ${
        active % 2
          ? "rounded-[12px_44px_12px_44px]"
          : "rounded-[44px_12px_44px_12px]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="flex items-center gap-3 lg:block"
        >
          <CountUp
            to={stat.value}
            prefix={stat.prefix}
            suffix={stat.suffix}
            className={`block shrink-0 whitespace-nowrap font-heading font-bold leading-none tracking-tight text-[#C9F26B] tabular-nums ${size}`}
          />
          <span className="block min-w-0 max-w-[16ch] text-sm font-semibold leading-snug text-white lg:mt-3 lg:text-base">
            {stat.label}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
});
