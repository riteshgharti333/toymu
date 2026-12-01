"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";

import { Container } from "../_components/ui/Container";
import { Section } from "../_components/ui/Section";
import { PageBanner } from "../_components/ui/PageBanner";
import { SectionHeading } from "../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   IMAGES — replace with real TOYMU field photography
   ────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  kids: u("photo-1488521787991-ed7bbaae773c"),
  landscape: u("photo-1464822759023-fed622ff2c3b", 2000),
  vision: u("photo-1470071459604-3b5ec3a7fe05"),
  mission: u("photo-1531482615713-2afd69097998"),
  forest: u("photo-1441974231531-c6227db76b6e"),
  mountain: u("photo-1506905925346-21bda4d32df4", 2000),
  field: u("photo-1500382017468-9049fed747ef"),
  nature: u("photo-1469571486292-0ba58a3f068b"),
  volunteers: u("photo-1559027615-cd4628902d4a"),
  hands: u("photo-1593113598332-cd288d649433"),
  education: u("photo-1497486751825-1233686d5d80"),
  children: u("photo-1503676260728-1c00da094a0b"),
  together: u("photo-1542810634-71277d95dcbb"),
};

/* ─── DATA (from the Our Work content document) ─────────── */

const APPROACH = [
  {
    title: "Community Participation",
    body: "Involve communities in development planning, implementation and decision-making.",
  },
  {
    title: "Rights-Based Development",
    body: "Promote human rights, equality, dignity and social justice.",
  },
  {
    title: "Need-Based Programmes",
    body: "Address the actual needs and challenges of disadvantaged communities.",
  },
  {
    title: "Sustainable Development",
    body: "Promote long-term social, economic and environmental well-being.",
  },
  {
    title: "Collaborative Partnerships",
    body: "Work with government institutions, civil society and development partners.",
  },
  {
    title: "Monitoring & Evaluation",
    body: "Assess programme progress, measure outcomes and use evidence to improve development activities.",
  },
];

const SECTORS = [
  {
    title: "Climate Change & Resilience",
    body: "Strengthening community resilience to climate change through climate adaptation, disaster risk reduction, ecosystem restoration and climate-resilient livelihoods.",
    img: IMG.forest,
  },
  {
    title: "Indigenous Peoples' Rights",
    body: "Protecting and promoting the rights, dignity, cultural identity, traditions and land rights of Indigenous Peoples while supporting their meaningful participation in development.",
    img: IMG.community,
  },
  {
    title: "Environmental Protection & Biodiversity",
    body: "Promoting forest conservation, biodiversity protection, watershed management and the sustainable use of natural resources to protect ecosystems for future generations.",
    img: IMG.nature,
  },
  {
    title: "Poverty Reduction & Sustainable Livelihoods",
    body: "Improving the socio-economic conditions of marginalized communities through sustainable agriculture, income-generating opportunities and skills development.",
    img: IMG.field,
  },
  {
    title: "Education & Youth Empowerment",
    body: "Supporting quality education, literacy, vocational skills, youth leadership and meaningful participation in community development.",
    img: IMG.education,
  },
  {
    title: "Gender Equality & Women's Empowerment",
    body: "Promoting women's rights, economic independence, leadership and equal participation in social, economic and community decision-making.",
    img: IMG.volunteers,
  },
  {
    title: "Health, Nutrition & WASH",
    body: "Improving community access to healthcare, nutrition, safe drinking water, sanitation and hygiene services.",
    img: IMG.hands,
  },
  {
    title: "Child & Adolescent Rights",
    body: "Protecting children and adolescents from discrimination, abuse, exploitation and violence while supporting their development, well-being and participation.",
    img: IMG.children,
  },
  {
    title: "Community Leadership & Good Governance",
    body: "Strengthening community-based organizations, traditional institutions, civil society and local leadership to promote participatory and accountable development.",
    img: IMG.together,
  },
  {
    title: "Peacebuilding & Social Inclusion",
    body: "Promoting social harmony, equality, intercultural understanding and peaceful coexistence among Indigenous and other communities.",
    img: IMG.mountain,
  },
];

const UPAZILAS = [
  { district: "Bandarban", upazila: "Alikadam" },
  { district: "Bandarban", upazila: "Lama" },
  { district: "Bandarban", upazila: "Thanchi" },
  { district: "Bandarban", upazila: "Rowangchori" },
  { district: "Bandarban", upazila: "Bandarban Sadar" },
];

const OFFICES = [
  { area: "Alikadam", location: "Pan Bazar, Sadar Union" },
  { area: "Thanchi", location: "Mariam Para, Sadar Union" },
  { area: "Ruma", location: "Thana Para, Sadar Union" },
  { area: "Bandarban Sadar", location: "New Gulshan, Bandarban" },
  { area: "Rowangchori", location: "Rowangchori Bazar" },
];

const TARGET_GROUPS = [
  {
    title: "Indigenous Communities",
    body: "Supporting cultural identity, human rights, sustainable livelihoods and community empowerment.",
    img: IMG.community,
  },
  {
    title: "Women & Girls",
    body: "Promoting gender equality, leadership, economic opportunities and protection from violence.",
    img: IMG.volunteers,
  },
  {
    title: "Children & Adolescents",
    body: "Supporting education, nutrition, child protection and personal development.",
    img: IMG.children,
  },
  {
    title: "Youth & Students",
    body: "Creating opportunities for education, skills development and youth leadership.",
    img: IMG.education,
  },
  {
    title: "Economically Disadvantaged Families",
    body: "Supporting poverty reduction, income generation and access to essential services.",
    img: IMG.field,
  },
  {
    title: "Vulnerable & Marginalized Communities",
    body: "Addressing social exclusion, discrimination and barriers to development.",
    img: IMG.hands,
  },
];

const COMMUNITIES = [
  "Marma",
  "Mro",
  "Tripura",
  "Bawm",
  "Bengali",
  "Chakma",
  "Khumi",
  "Tanchangya",
  "Kheyang",
  "Lusai",
];

const IMPACT_STATS = [
  { to: 100000, suffix: "+", label: "People Reached", sub: "By 2025" },
  {
    to: 30,
    suffix: "+",
    label: "Years of Community Service",
    sub: "Since 1994",
  },
  {
    to: 10,
    suffix: "",
    label: "Development Objectives",
    sub: "Inclusive and sustainable development",
  },
  {
    to: 5,
    suffix: "",
    label: "Regional Offices",
    sub: "Across Bandarban District",
  },
];

const ACHIEVEMENTS = [
  {
    to: 45862,
    name: "CHT Rural Development Project (2013–2019)",
    unit: "beneficiaries",
  },
  {
    to: 6222,
    name: "Sustainable Agriculture and Nutrition — SAPLING",
    unit: "beneficiaries",
  },
  {
    to: 1500,
    name: "Supporting Empowerment of Adolescents",
    unit: "beneficiaries",
  },
  { to: 1864, name: "Support to Basic Education in CHT", unit: "students" },
  { to: 350, name: "School Feeding Programme", unit: "students" },
  { to: 147, name: "Community Empowerment Project", unit: "villages / PDCs" },
];

const PROJECTS = [
  {
    title:
      "Climate Resilient Livelihoods Improvement and Watershed Management in CHT (CRLIWM-CHT)",
    body: "Strengthening community resilience through watershed management, forest conservation, sustainable agriculture, community mobilization and water resource management.",
    img: IMG.forest,
    info: [
      ["Donor", "ADB and Government of Bangladesh"],
      ["Location", "Thanchi and Bandarban Sadar"],
      ["Listed beneficiaries", "25,000"],
    ],
  },
  {
    title:
      "Integrated Climate Adaptation Solutions for the Hindu Kush Himalaya Region (HI-CAS)",
    body: "Supporting climate adaptation through springshed restoration, solar irrigation, agro-biodiversity conservation, climate-resilient livelihoods and community capacity building.",
    img: IMG.mountain,
    info: [
      ["Donor", "Arannayak Foundation"],
      ["Location", "Bandarban Sadar"],
      ["Duration", "November 2025 – December 2028"],
      ["Listed beneficiaries", "1,500"],
    ],
  },
  {
    title: "Toydang Hostel",
    body: "Supporting disadvantaged students through residential facilities, food, educational materials, basic healthcare and awareness activities to improve access to education.",
    img: IMG.education,
    info: [
      ["Funding", "TOYMU's Own Fund"],
      ["Location", "Alikadam, Bandarban"],
      ["Duration", "1999 – Ongoing"],
      ["Listed beneficiaries", "50 students"],
    ],
  },
];

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

/* ─── SHARED BUILDING BLOCKS (same as About page) ────────── */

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
      {val.toLocaleString("en-US")}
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

/* ─── PAGE ───────────────────────────────────────────────── */

const WorkPage = () => {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
        lineOne="Empowering Communities Through"
        lineTwo="Sustainable Development"
        description="TOYMU works with Indigenous and marginalized communities across the Chittagong Hill Tracts to address social, economic and environmental challenges through inclusive, participatory and rights-based development programmes."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Our Projects", href: "/projects", variant: "primary" },
          { label: "Partner With Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="work-hero"
      />
      <ApproachSection />
      <SectorsSection />
      <AreasSection />
      <TargetGroupsSection />
      <CommunitiesSection />
      <ImpactSection />
      <ProjectsSection />
      <WorkCTA />
    </>
  );
};

export default WorkPage;

/* ─── 02. Our Approach — sticky photo + numbered principles ─ */

function ApproachSection() {
  return (
    // plain <section>: any overflow on an ancestor breaks position: sticky
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative scroll-mt-24 py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Development Approach"
          lineOne="Local Solutions for"
          lineTwo="Lasting Change"
          id="approach-heading"
          animationKey="approach"
        />

        <div className="mt-12 grid items-start gap-12 lg:mt-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          {/* Sticky photo + story */}
          <div className="lg:sticky lg:top-24">
            <motion.div {...reveal(0.1)}>
              <ParallaxImage
                src={IMG.field}
                alt="Community members taking part in a local development activity"
                speed={30}
                className="aspect-[4/5] w-full rounded-[32px_32px_32px_10px]"
              />
            </motion.div>
            <motion.div {...reveal(0.2)} className="mt-8 space-y-4">
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                TOYMU believes that sustainable development begins with
                understanding the needs, challenges and aspirations of local
                communities. Our approach places community participation,
                equality and human rights at the centre of development.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                Through collaboration with local communities, government
                institutions and development partners, TOYMU implements
                programmes that address poverty, strengthen livelihoods, improve
                access to essential services and protect natural resources.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                We work towards long-term solutions that enable communities to
                actively participate in their own development and build a more
                resilient and inclusive future.
              </p>
            </motion.div>
          </div>

          {/* Principles */}
          <ol role="list" className="border-t border-night/10">
            {APPROACH.map((a, i) => (
              <motion.li
                key={a.title}
                {...reveal(0.08 + i * 0.05)}
                className="group grid grid-cols-[auto_1fr] gap-x-6 border-b border-night/10 py-8 transition-colors duration-300 hover:bg-mist sm:gap-x-10 sm:px-4"
              >
                <span className="font-heading text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-none tracking-[-0.04em] text-primary/20 transition-colors duration-300 group-hover:text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold leading-tight text-night sm:text-2xl">
                    {a.title}
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-[14px] leading-relaxed text-body/85 sm:text-[15px]">
                    {a.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ─── 03. Working Sectors — interactive list + photo panel ── */

function SectorsSection() {
  const [active, setActive] = useState(0);
  const current = SECTORS[active];

  return (
    <section
      id="working-sectors"
      aria-labelledby="sectors-heading"
      className="relative scroll-mt-24 bg-night py-20 text-white sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          lineOne="Our Areas of"
          lineTwo="Development"
          description="TOYMU addresses interconnected development challenges through a range of programmes focused on improving livelihoods, protecting the environment, strengthening communities and promoting equal opportunities."
          theme="sprout"
          id="sectors-heading"
          animationKey="sectors"
        />

        <div className="mt-12 grid items-start gap-8 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          {/* Photo panel (shown first on mobile, sticky on desktop) */}
          <div className="sticky top-16 z-10 bg-night pb-3 pt-2 lg:top-24 lg:order-2 lg:bg-transparent lg:p-0">
            <div className="overflow-hidden rounded-[28px_28px_28px_10px] border border-white/15 bg-white/[0.04]">
              <div className="relative h-[210px] sm:h-[300px] lg:h-[400px]">
                <AnimatePresence mode="sync">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.img}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="p-6 sm:p-8">
                <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-sprout">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(SECTORS.length).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold leading-tight sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
                  {current.body}
                </p>
              </div>
            </div>
          </div>

          {/* Sector list */}
          <ul role="list" className="border-t border-white/15 lg:order-1">
            {SECTORS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group flex w-full items-center gap-5 py-4 text-left sm:gap-7 sm:py-5"
                  >
                    <span
                      className={`font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] transition-colors duration-300 ${
                        on ? "text-sprout" : "text-white/40"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-heading text-[17px] font-bold leading-snug transition-all duration-300 sm:text-xl ${
                        on
                          ? "translate-x-1 text-white"
                          : "text-white/55 group-hover:text-white/85"
                      }`}
                    >
                      {s.title}
                    </span>
                    <span
                      aria-hidden
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        on
                          ? "border-sprout bg-sprout text-night"
                          : "border-white/25 text-white/60"
                      }`}
                    >
                      <FiArrowUpRight />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ─── 04. Working Areas ──────────────────────────────────── */

function AreasSection() {
  return (
    <Section
      id="working-areas"
      labelledBy="areas-heading"
      className="scroll-mt-24 bg-mist"
    >
      <Container>
        <SectionHeading
          eyebrow="Where We Work"
          lineOne="Reaching Communities Across the"
          lineTwo="Chittagong Hill Tracts"
          id="areas-heading"
          animationKey="areas"
        />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
          {/* Photo + story */}
          <motion.div
            {...reveal(0.1)}
            className="flex flex-col overflow-hidden rounded-[28px_28px_28px_10px] border border-night/10 bg-white"
          >
            <div className="relative">
              <ParallaxImage
                src={IMG.mountain}
                alt="Hills of Bandarban District in the Chittagong Hill Tracts"
                speed={30}
                className="h-[280px] w-full sm:h-[360px]"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-night px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                <FiMapPin aria-hidden className="text-sprout" />
                Headquarters — Bandarban District
              </span>
            </div>
            <div className="space-y-4 p-7 sm:p-9">
              <p className="text-[15px] leading-[1.85] text-body/90">
                TOYMU operates in the Chittagong Hill Tracts of southeastern
                Bangladesh, with its headquarters in Bandarban District. The
                region is home to diverse Indigenous and Bengali communities,
                each with unique cultural identities, traditions and development
                needs.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90">
                Through its regional offices and community-based programmes,
                TOYMU works to address development challenges faced by
                marginalized communities, particularly those living in remote
                and underserved areas.
              </p>
            </div>
          </motion.div>

          {/* Tables */}
          <div className="grid gap-6">
            <motion.div
              {...reveal(0.2)}
              className="overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white"
            >
              <div className="border-b border-night/10 bg-night px-6 py-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sprout">
                  Current Programme Operational Areas
                </span>
              </div>
              <table className="w-full text-left text-[13px] sm:text-sm">
                <thead className="text-[10px] uppercase tracking-[0.14em] text-primary/70">
                  <tr>
                    <th className="px-6 py-3 font-semibold">District</th>
                    <th className="px-6 py-3 font-semibold">Upazila</th>
                  </tr>
                </thead>
                <tbody className="text-body/90">
                  {UPAZILAS.map((r) => (
                    <tr key={r.upazila} className="border-t border-night/10">
                      <td className="px-6 py-3">{r.district}</td>
                      <td className="px-6 py-3 font-semibold text-night">
                        {r.upazila}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div
              {...reveal(0.3)}
              className="overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white"
            >
              <div className="border-b border-night/10 bg-night px-6 py-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sprout">
                  Branch &amp; Regional Offices
                </span>
              </div>
              <ul role="list">
                {OFFICES.map((o, i) => (
                  <li
                    key={o.area}
                    className={`flex items-start gap-4 px-6 py-3.5 text-[13px] sm:text-sm ${
                      i > 0 ? "border-t border-night/10" : ""
                    }`}
                  >
                    <FiMapPin
                      aria-hidden
                      className="mt-0.5 shrink-0 text-primary"
                    />
                    <span className="font-semibold text-night">{o.area}</span>
                    <span className="ml-auto text-right text-body/80">
                      {o.location}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ─── 05. Target Groups — arch-photo cards ───────────────── */

function TargetGroupsSection() {
  return (
    <Section
      id="target-groups"
      labelledBy="groups-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Who We Serve"
          lineOne="Putting People at the"
          lineTwo="Heart of Development"
          description="TOYMU works with people across the Chittagong Hill Tracts who experience poverty, disease, deprivation and discrimination, with special emphasis on disadvantaged Indigenous communities, women and children. Our programmes aim to reduce barriers to development, improve access to essential services and create opportunities for people to live with dignity, equality and security."
          id="groups-heading"
          animationKey="groups"
        />

        <ul
          role="list"
          className="mt-12 grid gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TARGET_GROUPS.map((g, i) => (
            <motion.li
              key={g.title}
              {...reveal(0.05 + (i % 3) * 0.08)}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[24px]">
                <Image
                  src={g.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
              </div>
              <div className="mt-6 flex gap-4">
                <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold leading-tight text-night">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-body/85">
                    {g.body}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ─── 06. Community Coverage — typographic wall ─────────── */

function CommunitiesSection() {
  return (
    <Section
      id="community-coverage"
      labelledBy="communities-heading"
      className="scroll-mt-24 bg-mist"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Communities"
          lineOne="Celebrating Diversity,"
          lineTwo="Strengthening Communities"
          description="The Chittagong Hill Tracts is home to communities with diverse languages, cultures, traditions and ways of life. TOYMU recognizes this diversity as an important foundation for inclusive and sustainable development."
          id="communities-heading"
          animationKey="communities"
        />

        <ul
          role="list"
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[28px_28px_28px_10px] border border-night/10 bg-night/10 sm:mt-16 sm:grid-cols-3 lg:grid-cols-5"
        >
          {COMMUNITIES.map((c, i) => (
            <motion.li
              key={c}
              {...reveal(0.04 + (i % 5) * 0.05)}
              className="group flex min-h-[150px] flex-col justify-between bg-white p-6 transition-colors duration-300 hover:bg-night sm:min-h-[180px] sm:p-7"
            >
              <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-primary transition-colors duration-300 group-hover:text-sprout">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-heading text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-none tracking-[-0.03em] text-night transition-colors duration-300 group-hover:text-white">
                {c}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* Inclusion statement */}
        <motion.div
          {...reveal(0.1)}
          className="mt-8 grid overflow-hidden rounded-[28px_28px_28px_10px] bg-night text-white lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        >
          <ParallaxImage
            src={IMG.together}
            alt="Community members from different backgrounds together"
            speed={25}
            className="min-h-[260px] w-full"
          />
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <Eyebrow>Inclusion for Everyone</Eyebrow>
            <p className="mt-5 font-heading text-[clamp(1.15rem,2vw,1.55rem)] font-semibold leading-[1.5] text-white">
              TOYMU works with Indigenous and Bengali communities, respecting
              their cultural identities and encouraging meaningful participation
              in community development.
            </p>
            <p className="mt-5 text-[14px] leading-relaxed text-white/70 sm:text-[15px]">
              TOYMU is committed to ensuring that development opportunities are
              accessible to people regardless of their ethnicity, gender,
              religion, disability, socio-economic background or cultural
              identity. By promoting mutual respect, equality and social
              inclusion, we work towards stronger and more peaceful communities.
            </p>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

/* ─── 07. Our Impact ─────────────────────────────────────── */

function ImpactSection() {
  return (
    <Section id="impact" labelledBy="impact-heading" className="scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Our Impact"
          lineOne="Three Decades of"
          lineTwo="Meaningful Change"
          description="Since its establishment in 1994, TOYMU has contributed to the social, economic and environmental development of communities across the Chittagong Hill Tracts. Through long-term programmes, community engagement and partnerships, the organization has supported education, sustainable livelihoods, environmental conservation, women's empowerment, health and nutrition, and the protection of human rights."
          id="impact-heading"
          animationKey="impact"
        />

        {/* Big numbers over a full photo */}
        <div className="relative isolate mt-12 overflow-hidden rounded-[32px_32px_32px_12px] bg-night text-white sm:mt-16">
          <ParallaxImage
            src={IMG.landscape}
            alt=""
            speed={50}
            sizes="100vw"
            className="absolute inset-0 -z-10 h-full w-full opacity-45"
          />
          <dl className="grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((s, i) => (
              <motion.div
                key={s.label}
                {...reveal(0.1 + i * 0.08)}
                className="bg-night/55 p-7 backdrop-blur-sm sm:p-9"
              >
                <dd className="font-heading text-[clamp(2.4rem,4.6vw,3.8rem)] font-bold leading-none tracking-tight">
                  <Counter to={s.to} suffix={s.suffix} />
                </dd>
                <dt className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-sprout">
                  {s.label}
                </dt>
                <p className="mt-1.5 text-[12px] leading-snug text-white/65">
                  {s.sub}
                </p>
              </motion.div>
            ))}
          </dl>
        </div>

        {/* Selected achievements */}
        <div className="mt-20 sm:mt-24">
          <motion.div {...reveal(0)} className="max-w-[640px]">
            <Eyebrow tone="primary">Selected Project Achievements</Eyebrow>
            <p className="mt-3 text-[13px] leading-relaxed text-body/70">
              Figures shown are the reported coverage of each initiative.
            </p>
          </motion.div>

          <ul
            role="list"
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ACHIEVEMENTS.map((a, i) => (
              <motion.li
                key={a.name}
                {...reveal(0.05 + (i % 3) * 0.07)}
                className="rounded-[22px_22px_22px_8px] border border-night/10 bg-white p-6 transition-colors duration-300 hover:border-primary/40 sm:p-7"
              >
                <span className="block font-heading text-[clamp(2rem,3.4vw,2.8rem)] font-bold leading-none tracking-[-0.03em] text-night">
                  <Counter to={a.to} />
                </span>
                <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {a.unit}
                </span>
                <p className="mt-4 border-t border-night/10 pt-4 text-[14px] leading-snug text-body/85">
                  {a.name}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Measuring impact */}
        <motion.div
          {...reveal(0.1)}
          className="mt-14 grid items-center gap-8 rounded-[28px_28px_28px_10px] bg-mist p-6 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 lg:p-10"
        >
          <ParallaxImage
            src={IMG.hands}
            alt="Field team gathering community feedback"
            speed={20}
            className="aspect-[4/3] w-full rounded-[22px_22px_22px_8px]"
          />
          <div>
            <Eyebrow tone="primary">Our Commitment to Measuring Impact</Eyebrow>
            <p className="mt-5 text-[15px] leading-[1.85] text-body/90 sm:text-base">
              TOYMU maintains a Monitoring, Reporting and Evaluation system to
              assess programme performance, track progress, identify
              implementation challenges and improve development outcomes.
            </p>
            <p className="mt-4 text-[15px] leading-[1.85] text-body/90 sm:text-base">
              Through regular field visits, community feedback, data collection,
              research and programme evaluations, the organization promotes
              evidence-based decision-making, transparency and accountability to
              communities, donors and stakeholders.
            </p>
            <a
              href="/projects"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night"
            >
              Explore Our Projects
              <FiArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

/* ─── 08. Featured Projects — editorial rows ─────────────── */

function ProjectsSection() {
  return (
    <section
      id="featured-projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 bg-night py-20 text-white sm:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Initiatives"
          lineOne="Turning Commitment"
          lineTwo="Into Action"
          description="Explore our development projects that address community needs, strengthen livelihoods, protect natural resources and create opportunities for sustainable growth."
          theme="sprout"
          id="projects-heading"
          animationKey="projects"
        />

        <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
          {PROJECTS.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={p.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <motion.div
                  {...reveal(0.1)}
                  className={flip ? "lg:order-2" : ""}
                >
                  <ParallaxImage
                    src={p.img}
                    alt=""
                    speed={30}
                    className="aspect-[5/4] w-full rounded-[32px_32px_32px_10px]"
                  />
                </motion.div>

                <motion.div
                  {...reveal(0.2)}
                  className={flip ? "lg:order-1" : ""}
                >
                  <span className="font-heading text-[clamp(3rem,7vw,5rem)] font-bold leading-none tracking-[-0.04em] text-sprout/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="-mt-2 font-heading text-[clamp(1.3rem,2.4vw,1.9rem)] font-bold leading-[1.2] tracking-[-0.015em] [text-wrap:balance]">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
                    {p.body}
                  </p>

                  <dl className="mt-6 border-t border-white/15">
                    {p.info.map(([k, v]) => (
                      <div
                        key={k}
                        className="grid grid-cols-[130px_1fr] gap-4 border-b border-white/15 py-3 text-[13px] sm:grid-cols-[160px_1fr] sm:text-sm"
                      >
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sprout">
                          {k}
                        </dt>
                        <dd className="text-white/85">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href="/projects"
                    className="group mt-7 inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-sprout hover:bg-sprout hover:text-night"
                  >
                    View Project
                    <FiArrowUpRight
                      aria-hidden
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </motion.div>
              </article>
            );
          })}
        </div>

        <motion.div {...reveal(0.1)} className="mt-16 text-center sm:mt-24">
          <a
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-sprout px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:bg-white"
          >
            View All Projects
            <FiArrowRight
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}

/* ─── 09. Call to Action ─────────────────────────────────── */

function WorkCTA() {
  return (
    <section
      id="work-cta"
      aria-labelledby="work-cta-heading"
      className="relative isolate scroll-mt-24 overflow-hidden text-white"
    >
      <ParallaxImage
        src={IMG.mountain}
        alt="Misty ridges of the Chittagong Hill Tracts"
        speed={60}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/65 to-night/30" />

      <Container className="py-28 sm:py-36 lg:py-44">
        <motion.div {...reveal(0)} className="max-w-[720px]">
          <Eyebrow>Make a Difference</Eyebrow>
          <h2
            id="work-cta-heading"
            className="mt-5 font-heading text-[clamp(2.1rem,5.5vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]"
          >
            Building Stronger Communities Together
          </h2>
          <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.8] text-white/80 sm:text-base">
            Sustainable development requires collective effort. Join TOYMU in
            creating opportunities, empowering marginalized communities,
            protecting the environment and building a more equitable and
            resilient future.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-sprout px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:bg-white"
            >
              Partner With Us
              <FiArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
