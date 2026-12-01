"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  A11y,
  Autoplay,
  EffectCreative,
  Keyboard,
  Pagination,
} from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";
import { Container } from "../ui/Container";
import { Section } from "../ui/Section";
import { fadeUp, EASE } from "@/lib/motion";
import WordReveal from "../ui/WordReveal";

const VOICES = [
  {
    id: "lalmohon",
    name: "Lalmohon Chakma",
    community: "Thanchi, Bandarban",
    program: "Clean Water",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&q=80",
    alt: "Portrait of Lalmohon Chakma",
    quote:
      "Before the pipeline, I walked two hours to the stream every morning. Now my children drink clean water and I use that time to teach them to read.",
  },
  {
    id: "anjali",
    name: "Anjali Chakma",
    community: "Belaichori, Rangamati",
    program: "Health",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=1000&fit=crop&q=80",
    alt: "Portrait of Anjali Chakma",
    quote:
      "I walk between four villages every week with a medical bag. TOYMU trained me, and now I'm the first person many families call when someone is sick.",
  },
  {
    id: "ushai",
    name: "Ushai Marma",
    community: "Ruma, Bandarban",
    program: "Food & Nutrition",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=1000&fit=crop&q=80",
    alt: "Portrait of Ushai Marma",
    quote:
      "The community kitchen feeds forty families twice a week. What we pool together stretches further when we cook together, not apart.",
  },
  {
    id: "sujan",
    name: "Sujan Tripura",
    community: "Alikadam, Bandarban",
    program: "Education",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=1000&fit=crop&q=80",
    alt: "Portrait of Sujan Tripura",
    quote:
      "I was the first student in my family to sit for the secondary exam. The scholarship and the hostel gave me a room, meals, and quiet to study.",
  },
  {
    id: "bani",
    name: "Bani Chakma",
    community: "Rangamati Sadar",
    program: "Women's Leadership",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1000&fit=crop&q=80",
    alt: "Portrait of Bani Chakma",
    quote:
      "Ten of us started a savings circle after the workshop. Six months later, three women opened small shops in the market.",
  },
];

export default function CommunityVoices() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <Section id="voices" labelledBy="voices-heading">
      <svg
        aria-hidden
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-primary opacity-[0.04]"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M0 200 C300 160, 500 240, 800 200 C1100 160, 1300 240, 1600 200" />
          <path d="M0 400 C300 360, 500 440, 800 400 C1100 360, 1300 440, 1600 400" />
          <path d="M0 600 C300 560, 500 640, 800 600 C1100 560, 1300 640, 1600 600" />
          <path d="M0 800 C300 760, 500 840, 800 800 C1100 760, 1300 840, 1600 800" />
        </g>
      </svg>

      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-20 -top-10 -z-10 h-[280px] w-[280px] text-primary opacity-[0.06] sm:h-[380px] sm:w-[380px]"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M140 120 C110 120, 90 140, 90 170 C90 195, 105 210, 130 210 C150 210, 158 200, 158 185 C158 170, 148 160, 135 160 C125 160, 118 165, 118 175"
            strokeWidth="2.2"
          />
          <path
            d="M240 120 C210 120, 190 140, 190 170 C190 195, 205 210, 230 210 C250 210, 258 200, 258 185 C258 170, 248 160, 235 160 C225 160, 218 165, 218 175"
            strokeWidth="2.2"
          />
        </g>
      </svg>

      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-4 flex items-center gap-2.5 text-sm font-semibold text-primary"
            >
              <span
                aria-hidden
                className="h-2.5 w-2.5 rotate-45 rounded-[50%_50%_50%_2px] bg-primary"
              />
              Community Voices
            </motion.p>

            <motion.div
              ref={headingRef}
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              id="voices-heading"
              className="space-y-1 sm:space-y-2"
            >
              <WordReveal
                as="h2"
                text="Real Stories,"
                show={headingInView}
                animationKey="voices-l1"
                direction="right"
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-night [text-wrap:balance]"
              />
              <WordReveal
                as="h2"
                text="Lasting Change"
                show={headingInView}
                animationKey="voices-l2"
                direction="left"
                delayMs={140}
                staggerMs={45}
                className="font-heading text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-primary [text-wrap:balance]"
              />
            </motion.div>
          </div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="max-w-[52ch] text-[15px] leading-[1.75] text-body sm:text-base"
          >
            Hear from the communities, individuals and partners whose lives and
            livelihoods have been positively impacted by TOYMU&apos;s
            initiatives.
          </motion.p>
        </div>
      </Container>

      <motion.div
        {...fadeUp}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        className="mt-14 sm:mt-16 lg:mt-20"
      >
        <Swiper
          modules={[A11y, Autoplay, EffectCreative, Keyboard, Pagination]}
          effect="creative"
          creativeEffect={{
            prev: {
              translate: ["-20%", 0, -1],
              opacity: 0,
            },
            next: {
              translate: ["100%", 0, 0],
            },
          }}
          speed={900}
          loop
          keyboard={{ enabled: true, onlyInViewport: true }}
          autoplay={{
            delay: 8000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            el: ".voices-pagination",
            clickable: true,
            bulletClass: "voices-bullet",
            bulletActiveClass: "voices-bullet-active",
          }}
          onSwiper={(s) => {
            swiperRef.current = s;
            s.autoplay.start();
          }}
          onSlideChange={(s) => setActive(s.realIndex)}
          className="w-full"
        >
          {VOICES.map((voice) => (
            <SwiperSlide key={voice.id}>
              <Container>
                <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14">
                  <div className="relative mx-auto w-full max-w-[380px] lg:mx-0 lg:max-w-none">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px_26px_26px_8px] bg-night ring-1 ring-night/10">
                      <Image
                        src={voice.image}
                        alt={voice.alt}
                        fill
                        sizes="(min-width: 1024px) 32vw, 90vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent"
                      />
                    </div>
                  </div>

                  <div className="relative flex flex-col">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -left-4 -top-10 select-none font-heading text-[120px] leading-none text-primary/15 sm:-left-6 sm:-top-14 sm:text-[160px]"
                    >
                      &ldquo;
                    </span>

                    <blockquote className="relative font-heading text-[clamp(1.15rem,2.4vw,1.75rem)] font-semibold leading-[1.4] tracking-[-0.01em] text-night">
                      {voice.quote}
                    </blockquote>

                    <div className="mt-8 flex items-center gap-4">
                      <span aria-hidden className="h-px w-12 bg-primary/50" />
                      <div>
                        <p className="font-heading text-base font-bold text-primary sm:text-lg">
                          {voice.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-body/70 sm:text-[13px]">
                          {voice.community} · {voice.program}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Container>
            </SwiperSlide>
          ))}
        </Swiper>

        <Container>
          <div className="mt-10 flex items-center justify-between gap-6 border-t border-night/10 pt-6 sm:mt-12">
            <div className="voices-pagination flex gap-2" />

            <div className="flex items-center gap-3">
              <span className="font-heading text-sm font-bold tabular-nums text-body/60">
                {String(active + 1).padStart(2, "0")}
                <span className="mx-1.5 text-body/40">/</span>
                {String(VOICES.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous voice"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-night/20 text-night transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next voice"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-night/20 text-night transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </Container>
      </motion.div>

      <style jsx global>{`
        .voices-pagination {
          display: flex;
          gap: 0.5rem;
        }

        .voices-bullet {
          display: block;
          width: 24px;
          height: 3px;
          border-radius: 999px;
          background: rgba(6, 43, 26, 0.15);
          cursor: pointer;
          transition:
            width 400ms cubic-bezier(0.22, 1, 0.36, 1),
            background-color 400ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .voices-bullet-active {
          width: 48px;
          background: #006b38;
        }

        @media (prefers-reduced-motion: reduce) {
          .voices-bullet {
            transition: none;
          }
        }
      `}</style>
    </Section>
  );
}
