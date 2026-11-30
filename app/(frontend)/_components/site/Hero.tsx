"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

import { ActionButton, SecondaryButton } from "../ui/Buttons";
import WordReveal from "../ui/WordReveal";
import CountUp from "../ui/CountUp";

const AUTOPLAY_MS = 7000;
const AUTOPLAY_S = AUTOPLAY_MS / 1000;
const EASE = [0.22, 1, 0.36, 1] as const;
const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#C9F26B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#062B1A]";
const pad = (n: number) => String(n).padStart(2, "0");

type Slide = {
  tab: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  focus?: string;
  stat?: { value: number; label: string; prefix?: string; suffix?: string };
  cta: { label: string; href: string };
};

const slides: Slide[] = [
  {
    tab: "Education",
    title: "Every child deserves a place to learn",
    description:
      "Help children stay in school with books, supplies and people who believe in what they can become.",
    image: "https://picsum.photos/seed/toymu-education/1600/2000",
    alt: "Children learning together in a classroom",
    stat: { value: 1240, label: "children supported", suffix: "+" },
    cta: { label: "Support education", href: "/donate" },
  },
  {
    tab: "Health",
    title: "Care that reaches the last home",
    description:
      "Bring health checks and clear guidance closer to families who live far from services.",
    image: "https://picsum.photos/seed/toymu-health/1600/2000",
    alt: "A health worker speaking with a family",
    stat: { value: 86, label: "health camps held", suffix: "" },
    cta: { label: "Support health care", href: "/donate" },
  },
  {
    tab: "Women",
    title: "When women lead, families grow stronger",
    description:
      "Back women with practical skills and the confidence to earn, decide and lead.",
    image: "https://picsum.photos/seed/toymu-women/1600/2000",
    alt: "Women taking part in a skills workshop",
    stat: { value: 540, label: "women trained", suffix: "+" },
    cta: { label: "Empower women", href: "/donate" },
  },
  {
    tab: "Environment",
    title: "Plant today for the shade of tomorrow",
    description:
      "Work with local communities to protect land, water and the green spaces they share.",
    image: "https://picsum.photos/seed/toymu-environment/1600/2000",
    alt: "Volunteers planting young trees",
    stat: { value: 12000, label: "trees planted", suffix: "+" },
    cta: { label: "Join as a volunteer", href: "/contact" },
  },
  {
    tab: "Relief",
    title: "Standing together when it matters most",
    description:
      "Help families get food, shelter and essentials when a crisis turns life upside down.",
    image: "https://picsum.photos/seed/toymu-relief/1600/2000",
    alt: "Volunteers handing out relief supplies",
    stat: { value: 3200, label: "families reached", suffix: "+" },
    cta: { label: "Give to relief", href: "/donate" },
  },
];

const fadeUpMount = (delay = 0, distance = 20) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(id);
  }, []);

  const x = useSpring(0, { stiffness: 50, damping: 20 });
  const y = useSpring(0, { stiffness: 50, damping: 20 });

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * -22);
    y.set(((e.clientY - r.top) / r.height - 0.5) * -16);
  };

  const togglePlay = () => {
    const s = swiperRef.current;
    if (!s) return;
    if (paused) s.autoplay.start();
    else s.autoplay.stop();
    setPaused(!paused);
  };

  const goTo = (i: number) => swiperRef.current?.slideTo(i);
  const slide = slides[active];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-roledescription="carousel"
        aria-label="Our work"
        onPointerMove={onMove}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        className="relative isolate -mt-[84px] flex min-h-[max(640px,100svh)] flex-col overflow-hidden bg-[#062B1A] text-white"
      >
        <HeroPhotos
          x={x}
          y={y}
          mounted={mounted}
          reduceMotion={reduceMotion}
          swiperRef={swiperRef}
          onSlideChange={setActive}
        />
        <HeroShading mounted={mounted} />

        <HeroContent
          slides={slides}
          active={active}
          slide={slide}
          mounted={mounted}
          goTo={goTo}
          paused={paused}
          reduceMotion={reduceMotion}
          onTogglePlay={togglePlay}
          onNext={() => swiperRef.current?.slideNext()}
          onPrev={() => swiperRef.current?.slidePrev()}
        />
      </section>
    </MotionConfig>
  );
}

function HeroPhotos({
  x,
  y,
  mounted,
  reduceMotion,
  swiperRef,
  onSlideChange,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  mounted: boolean;
  reduceMotion: boolean | null;
  swiperRef: React.MutableRefObject<SwiperType | null>;
  onSlideChange: (idx: number) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: mounted ? 1 : 0 }}
      transition={{ duration: 1.4, ease: EASE }}
      style={{ x, y }}
      className="absolute -inset-4 -z-20"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={reduceMotion ? 0 : 1400}
        keyboard={{ enabled: true, onlyInViewport: true }}
        autoplay={{
          delay: AUTOPLAY_MS,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        onSwiper={(s) => {
          swiperRef.current = s;
          if (!reduceMotion) s.autoplay.start();
        }}
        onSlideChange={(s) => onSlideChange(s.realIndex)}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={s.image}>
            <div className="absolute inset-0 bg-[#0D4A2B]">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: s.focus ?? "center" }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
}

function HeroShading({ mounted }: { mounted: boolean }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: mounted ? 1 : 0 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="absolute inset-0 bg-[#062B1A]/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#031A0F]/85 via-[#031A0F]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#031A0F]/95 via-[#031A0F]/50 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#031A0F]/60 to-transparent" />
    </motion.div>
  );
}

function HeroContent({
  slides,
  active,
  slide,
  mounted,
  goTo,
  paused,
  reduceMotion,
  onTogglePlay,
  onNext,
  onPrev,
}: {
  slides: Slide[];
  active: number;
  slide: Slide;
  mounted: boolean;
  goTo: (i: number) => void;
  paused: boolean;
  reduceMotion: boolean | null;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <div className="pointer-events-none mx-auto flex w-full max-w-[1232px] flex-1 flex-col px-5 pb-5 pt-[112px] sm:px-8 sm:pb-8">
      <div className="grid flex-1 content-end items-end gap-7 pb-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:pb-12">
        <HeroCopy slides={slides} active={active} mounted={mounted} />
        {slide.stat && <HeroStat slide={slide} active={active} />}
      </div>

      <HeroNavigation
        slides={slides}
        active={active}
        goTo={goTo}
        paused={paused}
        reduceMotion={reduceMotion}
        onTogglePlay={onTogglePlay}
        onNext={onNext}
        onPrev={onPrev}
      />
    </div>
  );
}

function HeroCopy({
  slides,
  active,
  mounted,
}: {
  slides: Slide[];
  active: number;
  mounted: boolean;
}) {
  return (
    <div className="grid min-w-0">
      {slides.map((s, i) => {
        const on = i === active;
        return (
          <div
            key={s.tab}
            aria-hidden={!on}
            className={`col-start-1 row-start-1 self-end ${on ? "visible" : "invisible delay-300 [transition-property:visibility]"}`}
          >
            <motion.div
              {...fadeUpMount(0.15, 32)}
              animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 32 }}
            >
              <WordReveal
                as="h1"
                text={s.title}
                show={on && mounted}
                animationKey={`${s.tab}-${active}`}
                className="max-w-[14ch] font-heading text-[clamp(2.6rem,min(7.6vw,11vh),6.25rem)] font-bold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]"
              />
            </motion.div>

            <motion.div
              initial={false}
              animate={{
                opacity: on && mounted ? 1 : 0,
                y: on && mounted ? 0 : 24,
              }}
              transition={{
                duration: on ? 0.7 : 0.25,
                delay: on ? 0.55 : 0,
                ease: EASE,
              }}
            >
              <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-white/90 sm:text-lg">
                {s.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ActionButton
                  href={s.cta.href}
                  tabIndex={on ? 0 : -1}
                  className="pointer-events-auto"
                >
                  {s.cta.label}
                </ActionButton>
                <SecondaryButton
                  href="/about-us"
                  tabIndex={on ? 0 : -1}
                  tone="dark"
                  className="pointer-events-auto"
                >
                  About us
                </SecondaryButton>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

function HeroStat({ slide, active }: { slide: Slide; active: number }) {
  if (!slide.stat) return null;
  return (
    <motion.div {...fadeUpMount(0.5, 20)}>
      <motion.div
        animate={{
          borderRadius:
            active % 2 ? "12px 56px 12px 56px" : "56px 12px 56px 12px",
        }}
        style={{ borderRadius: "56px 12px 56px 12px" }}
        transition={{ duration: 1.1, ease: EASE }}
        className="pointer-events-auto justify-self-start border border-white/25 bg-white/10 px-6 py-4 backdrop-blur-xl lg:w-[230px] lg:px-7 lg:py-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ duration: 0.3, ease: EASE }}
            className="flex items-center gap-4 lg:block"
          >
            <CountUp
              to={slide.stat.value}
              prefix={slide.stat.prefix}
              suffix={slide.stat.suffix}
              className="block font-heading text-4xl font-bold leading-none tracking-tight text-[#C9F26B] tabular-nums lg:text-7xl"
            />
            <span className="block max-w-[16ch] text-sm font-semibold leading-snug text-white lg:mt-3 lg:text-base">
              {slide.stat.label}
            </span>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function HeroNavigation({
  slides,
  active,
  goTo,
  paused,
  reduceMotion,
  onTogglePlay,
  onNext,
  onPrev,
}: {
  slides: Slide[];
  active: number;
  goTo: (i: number) => void;
  paused: boolean;
  reduceMotion: boolean | null;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <motion.div
      {...fadeUpMount(0.65, 20)}
      className="pointer-events-auto flex items-end gap-3 border-t border-white/20 pt-5 lg:gap-6"
    >
      <ul className="grid flex-1 grid-cols-5 gap-1.5 sm:gap-3">
        {slides.map((s, i) => (
          <li key={s.tab} className="min-w-0">
            <Thumb
              slide={s}
              index={i}
              on={i === active}
              onClick={() => goTo(i)}
            />
          </li>
        ))}
      </ul>

      <div className="flex shrink-0 gap-2">
        <RoundButton
          label="Previous slide"
          onClick={onPrev}
          className="hidden md:grid"
        >
          <path d="M15 5l-7 7 7 7" />
        </RoundButton>
        {!reduceMotion && (
          <RoundButton
            label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={onTogglePlay}
          >
            <path d={paused ? "M8 5l11 7-11 7z" : "M9 5v14M15 5v14"} />
          </RoundButton>
        )}
        <RoundButton
          label="Next slide"
          onClick={onNext}
          className="hidden md:grid"
        >
          <path d="M9 5l7 7-7 7" />
        </RoundButton>
      </div>
    </motion.div>
  );
}

function Thumb({
  slide,
  index,
  on,
  onClick,
}: {
  slide: Slide;
  index: number;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Show slide ${index + 1}: ${slide.tab}`}
      aria-current={on ? "true" : undefined}
      className={`group flex min-h-[48px] w-full cursor-pointer flex-col justify-end gap-3 rounded-xl text-left ${focusRing}`}
    >
      <span className="flex items-center gap-3">
        <span
          aria-hidden
          className={`relative hidden h-14 w-14 shrink-0 overflow-hidden border-2 transition-all duration-700 ease-out xl:block ${
            on
              ? "-translate-y-1 rounded-[50%_8px_50%_8px] border-[#C9F26B]"
              : "translate-y-0 rounded-[50%_50%_50%_8px] border-white/30 group-hover:-translate-y-1 group-hover:border-white/60"
          }`}
        >
          <Image
            src={slide.image}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </span>
        <span className="min-w-0">
          <span
            className={`block font-heading text-sm font-bold tabular-nums transition-colors duration-500 ease-out ${
              on ? "text-[#C9F26B]" : "text-white/70 group-hover:text-white"
            }`}
          >
            {pad(index + 1)}
          </span>
          <span
            className={`hidden truncate text-[13px] font-semibold transition-colors duration-500 ease-out lg:block ${
              on ? "text-white" : "text-white/75 group-hover:text-white"
            }`}
          >
            {slide.tab}
          </span>
        </span>
      </span>

      <span
        className="relative block h-1 w-full overflow-hidden rounded-full bg-white/25"
        aria-hidden
      >
        {on && (
          <motion.span
            key={`bar-${index}-${on}`}
            className="absolute inset-y-0 left-0 rounded-full bg-[#C9F26B]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: AUTOPLAY_S, ease: "linear" }}
          />
        )}
      </span>
    </button>
  );
}

function RoundButton({
  label,
  onClick,
  className = "grid",
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`${className} h-12 w-12 cursor-pointer place-items-center rounded-[50%_50%_50%_8px] border border-white/35 bg-white/10 text-white backdrop-blur-md transition-[border-radius,background-color,color] duration-500 hover:rounded-[50%_8px_50%_50%] hover:bg-[#C9F26B] hover:text-[#062B1A] ${focusRing}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
    </button>
  );
}
