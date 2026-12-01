"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  animate,
  AnimatePresence,
} from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";

import { Container } from "../_components/ui/Container";
import { Section } from "../_components/ui/Section";
import { PageBanner } from "../_components/ui/PageBanner";
import { SectionHeading } from "../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";
import Partners from "../_components/site/Partners";
import WordReveal from "../_components/ui/WordReveal";

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  kids: u("photo-1488521787991-ed7bbaae773c"),
  landscape: u("photo-1464822759023-fed622ff2c3b", 2000),
  vision: u("photo-1470071459604-3b5ec3a7fe05"),
  mission: u("photo-1531482615713-2afd69097998"),
  leader: u("photo-1560250097-0b93528c311a", 900),
  forest: u(
    "photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80",
  ),
  mountain: u("photo-1506905925346-21bda4d32df4", 2000),
  field: u("photo-1500382017468-9049fed747ef"),
  nature: u("photo-1469571486292-0ba58a3f068b"),
  volunteers: u("photo-1559027615-cd4628902d4a"),
  hands: u("photo-1593113598332-cd288d649433"),
  education: u("photo-1497486751825-1233686d5d80"),
  children: u("photo-1503676260728-1c00da094a0b"),
  together: u("photo-1542810634-71277d95dcbb"),
};

const OBJECTIVES = [
  {
    title: "Climate Change and Resilience",
    body: "Strengthen community resilience through climate adaptation, disaster risk reduction, ecosystem restoration and sustainable livelihoods.",
    img: IMG.forest,
  },
  {
    title: "Indigenous Peoples' Rights",
    body: "Protect the rights, dignity, identity, culture, traditions, land rights and self-determination of Indigenous Peoples.",
    img: IMG.community,
  },
  {
    title: "Environmental Protection and Biodiversity",
    body: "Promote forest conservation, biodiversity protection, watershed management and sustainable natural resource management.",
    img: IMG.nature,
  },
  {
    title: "Poverty Reduction and Sustainable Livelihoods",
    body: "Improve economic and social conditions through sustainable agriculture, income-generating activities and skills development.",
    img: IMG.field,
  },
  {
    title: "Education and Youth Empowerment",
    body: "Promote quality education, literacy, vocational skills, youth leadership and community participation.",
    img: IMG.education,
  },
  {
    title: "Gender Equality and Women's Empowerment",
    body: "Advance women's rights, leadership, economic empowerment and equal participation in decision-making.",
    img: IMG.volunteers,
  },
  {
    title: "Health, Nutrition and WASH",
    body: "Improve access to healthcare, nutrition, safe drinking water, sanitation and hygiene.",
    img: IMG.hands,
  },
  {
    title: "Child and Adolescent Rights",
    body: "Protect children and adolescents from discrimination, abuse, exploitation and violence while supporting their development.",
    img: IMG.children,
  },
  {
    title: "Community Leadership and Good Governance",
    body: "Strengthen community organizations, traditional institutions, civil society and local leadership.",
    img: IMG.together,
  },
  {
    title: "Peacebuilding and Social Inclusion",
    body: "Promote social harmony, equality, intercultural understanding and peaceful coexistence.",
    img: IMG.mountain,
  },
];

const VALUES = [
  {
    title: "Community Engagement",
    body: "Encourage meaningful community participation while respecting the needs, interests and decisions of community members.",
  },
  {
    title: "Women Empowerment and Leadership",
    body: "Empower women to exercise their socio-economic rights, participate in decision-making and live free from violence.",
  },
  {
    title: "Diversity and Inclusion",
    body: "Respect diverse identities, backgrounds and perspectives while ensuring every voice is heard.",
  },
  {
    title: "Equality and Non-discrimination",
    body: "Promote gender equality and address discriminatory practices that limit social and economic opportunities.",
  },
  {
    title: "Social Justice",
    body: "Work towards a fair and peaceful society where everyone lives with dignity and has access to resources and opportunities.",
  },
  {
    title: "Accountability & Transparency",
    body: "Maintain transparent processes, responsible resource management and accountability to all stakeholders.",
  },
  {
    title: "Collaboration and Partnership",
    body: "Build meaningful partnerships with government institutions, NGOs, civil society and international organizations to promote human rights.",
  },
];

const CHAPTERS = [
  {
    eyebrow: "Who We Are",
    title: "Rooted in the Hills since 1994",
    body: "TOYMU is a non-governmental voluntary development organization established in 1994 in the Chittagong Hill Tracts of Bangladesh. It was founded to address poverty, social inequality, discrimination and human rights challenges faced by Indigenous and marginalized communities.",
    img: IMG.community,
    alt: "Community members of the Chittagong Hill Tracts gathered together",
  },
  {
    eyebrow: "How We Work",
    title: "Participatory. Need-based. Rights-based.",
    body: "Our work spans community empowerment, economic development, education, gender equality, child development, health and nutrition, water and sanitation, agriculture, environmental protection, human rights and good governance.",
    img: IMG.field,
    alt: "Field work with farming communities",
  },
  {
    eyebrow: "Our Vision",
    title: "A peaceful society, free from poverty, disease and discrimination",
    body: "To establish a peaceful society where the people of the Chittagong Hill Tracts enjoy a life free from poverty, disease and discrimination.",
    img: IMG.vision,
    alt: "Peaceful hill landscape",
  },
  {
    eyebrow: "Our Mission",
    title: "Sustainable development, led by people",
    body: "To bring sustainable development to the people of the Chittagong Hill Tracts by reducing poverty, eradicating illiteracy, eliminating discrimination and reducing disease and disability among marginalized communities through participatory, need-based and rights-based development programmes.",
    img: IMG.mission,
    alt: "Community members participating in a development programme",
  },
];

const JOURNEY = [
  {
    year: "1994",
    title: "TOYMU is founded",
    body: "Established in the Chittagong Hill Tracts to tackle poverty, inequality and discrimination faced by Indigenous and marginalized communities.",
    img: IMG.landscape,
  },
  {
    year: "1996",
    title: "Registered with Social Service Department",
    body: "Officially recognised under registration number Ban-96/96.",
    img: IMG.together,
  },
  {
    year: "1998",
    title: "NGO Affairs Bureau registration",
    body: "Registered with the NGO Affairs Bureau of the Government of Bangladesh under number 1231.",
    img: IMG.hands,
  },
  {
    year: "2025",
    title: "100,000+ people reached",
    body: "Three decades of community-led work across health, education, livelihoods, rights and the environment.",
    img: IMG.kids,
  },
];

const GALLERY = [
  { img: IMG.forest, cap: "Forests & watersheds" },
  { img: IMG.kids, cap: "Children & education" },
  { img: IMG.volunteers, cap: "Women-led action" },
  { img: IMG.field, cap: "Sustainable livelihoods" },
  { img: IMG.mountain, cap: "The Hill Tracts" },
  { img: IMG.hands, cap: "Health & WASH" },
  { img: IMG.together, cap: "Community leadership" },
];

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

function ParallaxImage({
  src,
  alt,
  className = "",
  speed = 40,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  priority?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  const positioned = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div
      ref={ref}
      className={`${positioned ? "" : "relative"} overflow-hidden ${className}`}
    >
      <motion.div
        style={{ y, top: -speed, bottom: -speed }}
        className="absolute inset-x-0 will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}

function Counter({
  to,
  suffix = "",
  duration = 2.2,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {to === 1994 ? val : val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function Eyebrow({
  children,
  tone = "sprout",
}: {
  children: React.ReactNode;
  tone?: "sprout" | "primary";
}) {
  const c = tone === "sprout" ? "text-sprout" : "text-primary";
  const b = tone === "sprout" ? "bg-sprout" : "bg-primary";
  return (
    <p
      className={`flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${c}`}
    >
      <span aria-hidden className={`h-2 w-2 rotate-45 ${b}`} />
      {children}
    </p>
  );
}

export default function AboutUsPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        lineOne="Empowering Communities,"
        lineTwo="Building a Sustainable Future"
        description="Since 1994, TOYMU has worked across the Chittagong Hill Tracts — advancing sustainable development, social equality and the rights of Indigenous communities."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80"
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Our Programs", href: "/programs", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="about-hero"
      />
      <MosaicIntro />
      <ImpactBand />
      <StorySection />
      <ObjectivesSection />
      <JourneySection />
      <CoreValuesSection />
      <ManagementSection />
      <LegalStatusSection />
      <Partners />
    </>
  );
}

function MosaicIntro() {
  return (
    <Section
      id="overview"
      labelledBy="overview-heading"
      className="scroll-mt-24 overflow-hidden bg-mist"
    >
      <Container>
        <SectionHeading
          eyebrow="Who We Are"
          lineOne="Over three decades of"
          lineTwo="walking alongside the hills."
          description="Through participatory, need-based and rights-based development programmes, TOYMU works to improve the quality of life of vulnerable communities while promoting sustainable development, equality and environmental conservation."
          id="overview-heading"
          animationKey="overview"
        />

        <div className="mt-14 grid items-center gap-16 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-24">
          <div className="relative">
            <motion.div {...reveal(0.1)} className="mb-6 space-y-4">
              <h3 className="font-heading text-xl font-bold text-primary">
                Rooted in Communities, Committed to Change
              </h3>

              <p className="text-[15px] leading-relaxed text-body/85">
                The name TOYMU comes from the Tripura language, meaning "never
                ending," reflecting the organization's continued commitment to
                community development. Established by a group of socially
                committed students in 1994, TOYMU emerged in response to
                poverty, low literacy, social inequality and the erosion of
                cultural identity in the Chittagong Hill Tracts.
              </p>

              <p className="text-[15px] leading-relaxed text-body/85">
                At the heart of TOYMU's approach is the belief that sustainable
                development begins with meaningful community participation.
                Through need-based and rights-based programmes, the organization
                works to empower disadvantaged Indigenous communities, women and
                children while promoting social justice, economic opportunities
                and environmental sustainability.
              </p>
            </motion.div>

            <motion.ul
              {...reveal(0.2)}
              className="space-y-3 border-t border-night/10 pt-6"
            >
              {[
                "Community-driven, participatory and rights-based development",
                "Empowerment of Indigenous and marginalized communities",
                "Gender equality, social inclusion and human rights",
                "Sustainable livelihoods and climate resilience",
                "Environmental conservation and biodiversity protection",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-body/85"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary"
                  />
                  {line}
                </li>
              ))}
            </motion.ul>

            <motion.div
              {...reveal(0.35)}
              className="mt-10 inline-flex items-center gap-4 rounded-full border border-night/10 bg-white py-2.5 pl-2.5 pr-6 shadow-[0_14px_40px_-24px_rgba(15,23,42,0.35)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white">
                30+
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-night/70">
                Years of community service
              </span>
            </motion.div>
          </div>
          <div className="relative mx-auto w-full max-w-[620px]">
            <motion.div
              {...reveal(0.15)}
              className="relative ml-auto w-[78%] overflow-hidden rounded-[32px_32px_32px_10px] shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)]"
            >
              <div className="aspect-[4/5]">
                <ParallaxImage
                  src={IMG.community}
                  alt="TOYMU field staff working with Indigenous community members"
                  priority
                  speed={30}
                  className="h-full w-full"
                />
              </div>
            </motion.div>

            <motion.div
              {...reveal(0.3)}
              className="absolute left-0 top-8 w-[38%] overflow-hidden rounded-[100px_100px_24px_24px] border-4 border-mist shadow-[0_20px_50px_-30px_rgba(15,23,42,0.4)]"
            >
              <div className="aspect-[3/4]">
                <ParallaxImage
                  src={IMG.kids}
                  alt="Children from the community"
                  speed={20}
                  sizes="25vw"
                  className="h-full w-full"
                />
              </div>
            </motion.div>

            <motion.div
              {...reveal(0.45)}
              className="absolute -bottom-6 left-0 w-[62%] overflow-hidden rounded-[24px_24px_24px_8px] border-4 border-mist shadow-[0_24px_60px_-32px_rgba(15,23,42,0.45)]"
            >
              <div className="aspect-[16/10]">
                <ParallaxImage
                  src={IMG.nature}
                  alt="Green hill landscape of the Chittagong Hill Tracts"
                  speed={18}
                  sizes="35vw"
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ImpactBand() {
  const stats = [
    { to: 1994, label: "Year Established", suffix: "" },
    { to: 30, label: "Years of Commitment", suffix: "+" },
    { to: 100000, label: "People Reached by 2025", suffix: "+" },
  ];
  return (
    <section
      aria-label="TOYMU impact in numbers"
      className="relative isolate overflow-hidden bg-night text-white"
    >
      <ParallaxImage
        src="https://images.unsplash.com/photo-1652858672796-960164bd632b?q=80&w=1600&auto=format&fit=crop"
        alt="Wide view of the Chittagong Hill Tracts landscape where TOYMU works"
        speed={60}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night/95 via-night/80 to-night/95" />
      <Container className="py-24 sm:py-32 lg:py-40">
        <motion.div {...reveal(0)} className="max-w-[900px]">
          <SectionHeading
            eyebrow="In the Field"
            lineOne="Real change happens when communities lead —"
            lineTwo="we walk alongside Indigenous families across the Chittagong Hill Tracts."
            theme="sprout"
            animationKey="impact-band"
          />
        </motion.div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-[24px_24px_24px_8px] border border-white/15 bg-white/15 sm:mt-20 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              {...reveal(0.15 + i * 0.1)}
              className="bg-night/60 p-7 backdrop-blur-md sm:p-9"
            >
              <dd className="font-heading text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-none tracking-tight">
                <Counter to={s.to} suffix={s.suffix} />
              </dd>
              <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-sprout">
                {s.label}
              </dt>
            </motion.div>
          ))}
        </dl>
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
          Country of operation — Bangladesh
        </p>
      </Container>
    </section>
  );
}

function StoryChapter({
  index,
  onActive,
  children,
}: {
  index: number;
  onActive: (i: number) => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-55% 0px -35% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  return (
    <div
      ref={ref}
      className="flex min-h-[70vh] flex-col justify-center py-10 lg:min-h-[85vh]"
    >
      {children}
    </div>
  );
}

function StorySection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="vision-mission"
      aria-labelledby="story-heading"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Story & Purpose"
          lineOne="From a Single Idea to"
          lineTwo="a Shared Vision"
          id="story-heading"
          animationKey="story"
        />

        <div className="mt-12 grid items-start gap-4 lg:mt-20 lg:grid-cols-2 lg:gap-20">
          <div className="sticky top-16 z-10 self-start bg-white pb-3 pt-2 lg:top-24 lg:order-2 lg:bg-transparent lg:p-0">
            <div className="relative h-[38vh] overflow-hidden rounded-[24px_24px_24px_10px] lg:h-[74vh] lg:rounded-[32px_32px_32px_12px]">
              <AnimatePresence mode="sync">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={CHAPTERS[active].img}
                    alt={CHAPTERS[active].alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sprout">
                  {CHAPTERS[active].eyebrow}
                </span>
                <span className="font-heading text-sm font-bold tabular-nums text-white/80">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(CHAPTERS.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:order-1">
            {CHAPTERS.map((c, i) => (
              <StoryChapter key={c.eyebrow} index={i} onActive={setActive}>
                <div
                  className={`transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-primary">
                    {String(i + 1).padStart(2, "0")} — {c.eyebrow}
                  </span>
                  <h3 className="mt-4 font-heading text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-night [text-wrap:balance]">
                    {c.title}
                  </h3>
                  <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.85] text-body/90 sm:text-base">
                    {c.body}
                  </p>
                </div>
              </StoryChapter>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ObjectivesSection() {
  return (
    <Section
      id="objectives-values"
      labelledBy="objectives-heading"
      className="scroll-mt-24 bg-mist"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Objectives"
          lineOne="What We Strive"
          lineTwo="to Achieve"
          description="TOYMU promotes sustainable, inclusive and rights-based development, with particular emphasis on climate change, Indigenous Peoples' rights and community empowerment."
          id="objectives-heading"
          animationKey="objectives"
        />

        <ul
          role="list"
          className="mt-12 grid auto-rows-[300px] gap-4 sm:mt-16 sm:grid-cols-2 lg:auto-rows-[270px] lg:grid-cols-4"
        >
          {OBJECTIVES.map((o, i) => {
            const SPANS = [
              "lg:col-span-2 lg:row-span-2",
              "",
              "lg:row-span-2",
              "",
              "lg:col-span-2",
              "",
              "",
              "",
              "",
              "lg:col-span-2",
            ];
            const big = i === 0;
            return (
              <motion.li
                key={o.title}
                {...reveal(0.05 + (i % 4) * 0.07)}
                className={`group relative isolate overflow-hidden rounded-[24px_24px_24px_8px] bg-night ${SPANS[i]}`}
              >
                <Image
                  src={o.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="-z-10 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/45 to-night/5 transition-colors duration-500 group-hover:from-night group-hover:via-night/70" />

                <div className="flex h-full flex-col justify-between p-6 text-white sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-sprout">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-sprout group-hover:bg-sprout group-hover:text-night"
                    >
                      <FiArrowUpRight />
                    </span>
                  </div>
                  <div>
                    <h3
                      className={`font-heading font-bold leading-tight ${
                        big
                          ? "text-2xl sm:text-3xl lg:text-4xl lg:tracking-[-0.02em]"
                          : "text-[19px] sm:text-xl"
                      }`}
                    >
                      {o.title}
                    </h3>
                    <p className="mt-0 max-h-0 overflow-hidden text-[13px] leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:mt-3 group-hover:max-h-40 group-hover:opacity-100 max-lg:mt-3 max-lg:max-h-none max-lg:opacity-100">
                      {o.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

function JourneySection() {
  return (
    <Section id="journey" labelledBy="journey-heading" className="scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Our Journey"
          lineOne="Milestones That"
          lineTwo="Shaped Our Work"
          id="journey-heading"
          animationKey="journey"
        />

        <ol className="relative mt-14 space-y-16 sm:mt-20 sm:space-y-24">
          <span
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent lg:left-1/2"
          />
          {JOURNEY.map((j, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={j.year}
                className="relative grid items-center gap-6 pl-12 lg:grid-cols-2 lg:gap-20 lg:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute left-4 top-8 h-3 w-3 -translate-x-1/2 rotate-45 bg-primary ring-4 ring-white lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
                />
                <motion.div
                  {...reveal(0.1)}
                  className={flip ? "lg:order-2" : ""}
                >
                  <ParallaxImage
                    src={j.img}
                    alt={j.title}
                    speed={25}
                    className="aspect-[16/11] w-full rounded-[28px_28px_28px_10px]"
                  />
                </motion.div>
                <motion.div
                  {...reveal(0.2)}
                  className={flip ? "lg:order-1 lg:text-right" : ""}
                >
                  <span className="font-heading text-[clamp(3.2rem,8vw,6rem)] font-bold leading-none tracking-[-0.04em] text-primary/15">
                    {j.year}
                  </span>
                  <h3 className="font-heading text-[clamp(1.3rem,2.4vw,1.9rem)] font-bold leading-tight text-night">
                    {j.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-body/85 ${
                      flip ? "lg:ml-auto" : ""
                    }`}
                  >
                    {j.body}
                  </p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}

function CoreValuesSection() {
  return (
    <section
      id="core-values"
      aria-labelledby="values-heading"
      className="relative isolate scroll-mt-24 overflow-hidden text-white"
    >
      <ParallaxImage
        src={IMG.forest}
        alt=""
        speed={70}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-night/80" />

      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Core Values"
          lineOne="The Principles"
          lineTwo="That Guide Us"
          description="Our values define who we are, guide our decisions and shape how we work with communities, partners and stakeholders."
          theme="sprout"
          id="values-heading"
          animationKey="values"
        />

        <ul
          role="list"
          className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {VALUES.map((v, i) => (
            <motion.li
              key={v.title}
              {...reveal(0.1 + i * 0.05)}
              className={`rounded-[24px_24px_24px_8px] border border-white/15 bg-white/[0.07] p-7 backdrop-blur-md transition-colors duration-300 hover:border-sprout/50 hover:bg-white/[0.12] ${
                i === VALUES.length - 1 ? "lg:col-span-1" : ""
              }`}
            >
              <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-sprout">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold leading-snug">
                {v.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                {v.body}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function ManagementSection() {
  const cards = [
    {
      label: "General Body",
      body: "Responsible for organizational policymaking, approving annual and project budgets, reviewing audits and appointing auditors through the Annual General Meeting (AGM).",
      total: 22,
      women: 7,
    },
    {
      label: "Executive Committee",
      body: "Oversees administrative and financial affairs, strategic management, project approvals and annual planning, guiding the Executive Director on programme implementation.",
      total: 7,
      women: 3,
    },
  ];
  return (
    <Section
      id="management"
      labelledBy="management-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Leadership & Governance"
          lineOne="Guided by Leadership,"
          lineTwo="Driven by Accountability"
          description="TOYMU operates through a structured governance and management system that promotes effective leadership, responsible decision-making, financial transparency and organizational accountability."
          id="management-heading"
          animationKey="management"
        />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <motion.div
            {...reveal(0.1)}
            className="group relative min-h-[460px] overflow-hidden rounded-[32px_32px_32px_12px] bg-night lg:min-h-[620px]"
          >
            <Image
              src={IMG.leader}
              alt="Dinendra Tripura, Executive Director of TOYMU"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-[900ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sprout">
                Executive Director
              </span>
              <p className="mt-2 font-heading text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-tight">
                Dinendra Tripura
              </p>
              <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-white/80">
                Leads the organization, oversees its activities and maintains
                relationships with donors, government officials, civil society
                and development partners. Accountable to the Executive
                Committee.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-5">
            {cards.map((c, i) => (
              <motion.div
                key={c.label}
                {...reveal(0.15 + i * 0.1)}
                className="grid gap-6 rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-7 sm:grid-cols-[1fr_auto] sm:p-8"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                    {c.label}
                  </span>
                  <p className="mt-3 text-[14px] leading-relaxed text-body/85">
                    {c.body}
                  </p>
                </div>
                <dl className="flex gap-3 sm:flex-col">
                  {[
                    ["Members", c.total],
                    ["Women", c.women],
                  ].map(([k, v]) => (
                    <div
                      key={String(k)}
                      className="min-w-[110px] rounded-2xl bg-mist px-5 py-3"
                    >
                      <dd className="font-heading text-2xl font-bold leading-none text-night">
                        {v}
                      </dd>
                      <dt className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                        {k}
                      </dt>
                    </div>
                  ))}
                </dl>
              </motion.div>
            ))}

            <motion.div
              {...reveal(0.35)}
              className="rounded-[24px_24px_24px_8px] border border-primary/20 bg-mist p-7 sm:p-8"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                Advisory Board &amp; Financial Management
              </span>
              <p className="mt-3 text-[14px] leading-relaxed text-body/85">
                The Advisory Board provides guidance to support the effective
                functioning of the organization. TOYMU follows a Financial
                Management Policy to ensure transparency, accountability and
                responsible management of programme and project funds in line
                with accounting standards, statutory obligations and donor
                requirements.
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function LegalStatusSection() {
  return (
    <Section
      id="legal-status"
      labelledBy="legal-heading"
      className="scroll-mt-24 bg-mist"
    >
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <motion.div
            {...reveal(0.1)}
            className="relative isolate min-h-[320px] overflow-hidden rounded-[28px_28px_28px_10px] bg-night text-white"
          >
            <Image
              src={IMG.together}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="-z-10 object-cover opacity-60"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/20" />
            <div className="flex h-full flex-col justify-end p-7 sm:p-10">
              <Eyebrow>Legal Recognition</Eyebrow>
              <h2
                id="legal-heading"
                className="mt-4 font-heading text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.025em]"
              >
                A registered development organization.
              </h2>
              <p className="mt-3 max-w-[44ch] text-[14px] leading-relaxed text-white/75">
                Officially registered with the Social Service Department and the
                NGO Affairs Bureau of the Government of Bangladesh.
              </p>
            </div>
          </motion.div>

          <motion.div
            {...reveal(0.2)}
            className="overflow-hidden rounded-[28px_28px_28px_10px] border border-night/10 bg-white"
          >
            <table className="w-full text-left text-[13px] sm:text-sm">
              <thead className="bg-mist text-[10px] uppercase tracking-[0.14em] text-primary">
                <tr>
                  <th className="px-6 py-4 font-semibold">Authority</th>
                  <th className="px-6 py-4 font-semibold">Number</th>
                  <th className="px-6 py-4 font-semibold">Year</th>
                </tr>
              </thead>
              <tbody className="text-body/90">
                <tr className="border-t border-night/10">
                  <td className="px-6 py-4">Social Service Department</td>
                  <td className="px-6 py-4 font-mono text-[12px]">Ban-96/96</td>
                  <td className="px-6 py-4">1996</td>
                </tr>
                <tr className="border-t border-night/10">
                  <td className="px-6 py-4">NGO Affairs Bureau</td>
                  <td className="px-6 py-4 font-mono text-[12px]">1231</td>
                  <td className="px-6 py-4">1998</td>
                </tr>
              </tbody>
            </table>
            <ul className="space-y-3 border-t border-night/10 p-6 text-[14px] leading-relaxed text-body/85 sm:p-8">
              {[
                "Maintains annual audit reports, statutory filings and donor compliance documentation.",
                "Operates under a written constitution, financial management policy and governance guidelines.",
                "Works in partnership with government departments and local institutions in the Chittagong Hill Tracts.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  duration = 60,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
}) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <motion.ul
        role="list"
        aria-label="Partners and donors"
        className="flex w-max gap-3"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {loop.map((p, i) => (
          <li
            key={`${p}-${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center gap-3 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white/85"
          >
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-sprout" />
            {p}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
