"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

import { Container } from "../_components/ui/Container";
import { Section } from "../_components/ui/Section";
import { PageBanner } from "../_components/ui/PageBanner";
import { SectionHeading } from "../_components/ui/SectionHeading";
import CountUp from "../_components/ui/CountUp";
import { fadeUp, EASE } from "@/lib/motion";

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  landscape: u("photo-1464822759023-fed622ff2c3b", 2000),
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

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

const txt = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

function ParallaxImage({
  src,
  alt,
  children,
  className = "",
  speed = 40,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  priority?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [-speed, -speed] : [-speed, speed],
  );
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
      {children}
    </div>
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
    </>
  );
};

export default WorkPage;

function ApproachSection() {
  return (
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
          <div className="sticky top-16 z-10 bg-night pb-3 pt-2 lg:top-24 lg:order-2 lg:bg-transparent lg:p-0">
            <div className="overflow-hidden rounded-[28px_28px_28px_10px] border border-white/15 bg-white/[0.04]">
              <div className="relative h-[210px] sm:h-[300px] lg:h-[400px]">
                <Image
                  src={current.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-opacity duration-700"
                />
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

const AREAS_DATA = {
  image: {
    src: IMG.mountain,
    alt: "Hills of Bandarban District in the Chittagong Hill Tracts",
  },
  badge: "Headquarters — Bandarban District",
  paragraphs: [
    "TOYMU operates in the Chittagong Hill Tracts of southeastern Bangladesh, with its headquarters in Bandarban District. The region is home to diverse Indigenous and Bengali communities, each with unique cultural identities, traditions and development needs.",
    "Through its regional offices and community-based programmes, TOYMU works to address development challenges faced by marginalized communities, particularly those living in remote and underserved areas.",
  ],
  districts: [
    {
      name: "Bandarban",
      upazilas: [
        "Alikadam",
        "Lama",
        "Thanchi",
        "Rowangchori",
        "Bandarban Sadar",
      ],
    },
    {
      name: "Sample District",
      upazilas: ["Sample Upazila A", "Sample Upazila B"],
    },
  ],
  offices: [
    {
      name: "Bandarban Sadar",
      location: "New Gulshan, Bandarban",
      headquarters: true,
    },
    { name: "Alikadam", location: "Pan Bazar, Sadar Union, Alikadam" },
    { name: "Thanchi", location: "Mariam Para, Sadar Union, Thanchi" },
    { name: "Ruma", location: "Vill: Thana Para, Sadar Union, Ruma" },
    { name: "Rowangchori", location: "Rowangchori Bazar" },
    { name: "Sample Office A", location: "Sample Bazar, Sadar Union" },
    {
      name: "Sample Office B",
      location: "Vill: Sample Para, Ward No. 3, Sadar Union, Sample Upazila B",
    },
  ],
};

function AreasSection() {
  const upazilaCount = AREAS_DATA.districts.reduce(
    (sum, d) => sum + d.upazilas.length,
    0,
  );
  const stats = [
    { value: AREAS_DATA.districts.length, label: "District" },
    { value: upazilaCount, label: "Programme upazilas" },
    { value: AREAS_DATA.offices.length, label: "Area offices" },
  ];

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

        <motion.dl
          {...reveal(0.1)}
          className="mt-10 grid divide-x divide-white/15 overflow-hidden rounded-tl-[44px] rounded-br-[44px] rounded-tr-[12px] rounded-bl-[12px] bg-night text-white sm:mt-14 sm:grid-cols-3"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse gap-1.5 px-4 py-5 text-center sm:px-8 sm:py-7 sm:text-left"
            >
              <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70 sm:text-xs">
                {s.label}
              </dt>
              <dd className="m-0">
                <CountUp
                  to={s.value}
                  className="font-heading text-4xl font-bold leading-none tracking-tight text-sprout tabular-nums sm:text-5xl"
                />
              </dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          {...reveal(0.15)}
          className="mt-8 grid overflow-hidden rounded-[28px_28px_28px_10px] border border-night/10 bg-white lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
        >
          <ParallaxImage
            src={AREAS_DATA.image.src}
            alt={AREAS_DATA.image.alt}
            speed={25}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-[260px] w-full sm:h-[320px] lg:h-full lg:min-h-[380px]"
          >
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/60 to-transparent" />
            <span className="absolute bottom-4 left-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full bg-night px-4 py-2 text-[10px] font-semibold uppercase leading-snug tracking-[0.16em] text-white">
              <FiMapPin aria-hidden className="shrink-0 text-sprout" />
              {AREAS_DATA.badge}
            </span>
          </ParallaxImage>

          <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-10">
            <Eyebrow tone="primary">Our Presence</Eyebrow>
            <div className="mt-5 space-y-4">
              {AREAS_DATA.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.85] text-body/90 sm:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-8">
          <motion.div {...reveal(0.1)} className="mb-5">
            <Eyebrow tone="primary">
              Current Programme Operational Areas
            </Eyebrow>
          </motion.div>

          <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS_DATA.districts.map((district, di) => (
              <motion.li
                key={district.name}
                {...reveal(0.1 + di * 0.05)}
                className="flex flex-col overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white"
              >
                <div className="flex items-center justify-between gap-4 border-b border-night/10 bg-night px-5 py-3.5">
                  <h3 className="flex items-center gap-2.5 font-heading text-base font-bold text-white">
                    <span
                      aria-hidden
                      className="h-2 w-2 shrink-0 rounded-[50%_0] bg-sprout"
                    />
                    {district.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">
                    {district.upazilas.length}{" "}
                    {district.upazilas.length === 1 ? "upazila" : "upazilas"}
                  </span>
                </div>

                <ul className="flex flex-1 flex-wrap content-start gap-2 p-5">
                  {district.upazilas.map((u, i) => (
                    <li
                      key={u}
                      className={`border border-night/10 bg-mist px-3 py-1.5 text-[13px] font-semibold text-night ${
                        i % 2
                          ? "rounded-[6px_16px_6px_16px]"
                          : "rounded-[16px_6px_16px_6px]"
                      }`}
                    >
                      {u}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <motion.div {...reveal(0.1)} className="mb-5">
            <Eyebrow tone="primary">Branch &amp; Regional Offices</Eyebrow>
          </motion.div>

          <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS_DATA.offices.map((o, i) => (
              <motion.li
                key={`${o.name}-${o.location}`}
                {...reveal(0.04 + (i % 3) * 0.05)}
                className="flex items-start gap-4 rounded-[20px_20px_20px_6px] border border-night/10 bg-white p-5 transition-colors duration-300 hover:border-primary/40"
              >
                <span
                  aria-hidden
                  className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-[50%_0] text-sm ${
                    o.headquarters
                      ? "bg-primary text-white"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <FiMapPin />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-night">
                    {o.name}
                    {o.headquarters && (
                      <span className="rounded-full bg-sprout px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-night">
                        HQ
                      </span>
                    )}
                  </p>
                  {o.location && (
                    <p className="mt-1 break-words text-[13px] leading-snug text-body/80">
                      {o.location}
                    </p>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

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

const COMMUNITIES_DATA: { label: string; communities: string[] }[] = [
  {
    label: "Bandarban",
    communities: [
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
    ],
  },
];

function CommunitiesSection() {
  const total = new Set(
    COMMUNITIES_DATA.flatMap((g) => g.communities.map((c) => c.toLowerCase())),
  ).size;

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

        <motion.div {...reveal(0.1)} className="mt-12 sm:mt-16">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-night/10 pb-6 sm:pb-8">
            <div className="min-w-0">
              <h3 className="font-heading text-2xl font-bold leading-tight tracking-[-0.02em] text-night sm:text-3xl">
                Community Coverage
              </h3>
              <p className="mt-2 max-w-[56ch] text-[14px] leading-relaxed text-body/85 sm:text-[15px]">
                Communities reached by TOYMU&rsquo;s programmes over the last
                five years.
              </p>
            </div>

            <p className="flex items-baseline gap-3">
              <CountUp
                to={total}
                className="font-heading text-5xl font-bold leading-none tracking-tight text-primary tabular-nums sm:text-6xl"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-body/70">
                {total === 1 ? "community" : "communities"}
              </span>
            </p>
          </div>

          <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
            {COMMUNITIES_DATA.map((group, gi) => (
              <div key={group.label || `group-${gi}`}>
                {group.label && (
                  <p className="mb-5 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                    <span
                      aria-hidden
                      className="h-2 w-2 shrink-0 rounded-[50%_0] bg-primary"
                    />
                    {group.label}
                  </p>
                )}

                <ul
                  role="list"
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
                >
                  {group.communities.map((c, i) => (
                    <motion.li
                      key={c}
                      {...reveal(0.04 + (i % 5) * 0.05)}
                      className="group relative flex min-h-[130px] flex-col justify-between overflow-hidden rounded-[20px_20px_20px_6px] border border-night/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-night hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)] sm:min-h-[150px] sm:p-6"
                    >
                      <span className="font-heading text-[11px] font-bold tabular-nums tracking-[0.2em] text-primary transition-colors duration-300 group-hover:text-sprout">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <span className="mt-auto block break-words font-heading text-[clamp(1.1rem,1.8vw,1.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-night transition-colors duration-300 group-hover:text-primary">
                        {c}
                      </span>

                      <span
                        aria-hidden
                        className="absolute inset-x-5 bottom-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                      />
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...reveal(0.1)}
          className="mt-10 grid overflow-hidden rounded-[28px_28px_28px_10px] bg-night text-white sm:mt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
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
