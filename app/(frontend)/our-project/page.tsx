"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiChevronDown,
  FiMapPin,
  FiSearch,
  FiX,
} from "react-icons/fi";

import { Container } from "../_components/ui/Container";
import { Section } from "../_components/ui/Section";
import { PageBanner } from "../_components/ui/PageBanner";
import { SectionHeading } from "../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   IMAGES — replace with real TOYMU project photography
   ────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  kids: u("photo-1488521787991-ed7bbaae773c"),
  landscape: u("photo-1464822759023-fed622ff2c3b", 2000),
  vision: u("photo-1470071459604-3b5ec3a7fe05"),
  forest: u("photo-1441974231531-c6227db76b6e"),
  mountain: u("photo-1506905925346-21bda4d32df4", 2000),
  field: u("photo-1500382017468-9049fed747ef"),
  nature: u("photo-1469571486292-0ba58a3f068b"),
  education: u("photo-1497486751825-1233686d5d80"),
  together: u("photo-1542810634-71277d95dcbb"),
  hands: u("photo-1593113598332-cd288d649433"),
};

/* ─── DATA ───────────────────────────────────────────────────
   In production this array comes from the admin CMS / database.
   Every statistic and filter option below is derived from it —
   nothing is hard-coded.

   ⚠ Sector tags are PROVISIONAL (derived from project names).
   ⚠ "completed" for historical projects is provisional: TOYMU must
     confirm formal completion status before publishing.
   ⚠ Two source figures carried an asterisk (79,114 and 150); the
     meaning must be confirmed before publishing.
   ────────────────────────────────────────────────────────── */

type Status = "ongoing" | "completed";

type Project = {
  slug: string;
  acronym?: string;
  title: string;
  status: Status;
  /** Start year — used only for sorting. null = unknown (ongoing sorts as newest). */
  start: number | null;
  period: string;
  donor: string;
  locations?: string[]; // filterable upazilas
  locationText?: string;
  beneficiaries: string;
  sectors: string[];
  short?: string;
  communities?: string;
  activities?: string[];
  img?: string;
};

const S = {
  climate: "Climate Change & Resilience",
  indigenous: "Indigenous Peoples' Rights",
  env: "Environmental Protection & Biodiversity",
  livelihood: "Poverty Reduction & Sustainable Livelihoods",
  education: "Education & Youth Empowerment",
  gender: "Gender Equality & Women's Empowerment",
  health: "Health, Nutrition & WASH",
  child: "Child & Adolescent Rights",
  governance: "Community Leadership & Good Governance",
  peace: "Peacebuilding & Social Inclusion",
};
const SECTOR_ORDER = Object.values(S);

const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const hist = (
  title: string,
  period: string,
  donor: string,
  beneficiaries: string,
  sectors: string[],
): Project => ({
  slug: slugify(title),
  title,
  status: "completed",
  start: parseInt(period.match(/\d{4}/)?.[0] ?? "0", 10),
  period,
  donor,
  beneficiaries,
  sectors,
});

const PROJECTS: Project[] = [
  /* ── Ongoing ─────────────────────────────────────────── */
  {
    slug: "crliwm-cht",
    acronym: "CRLIWM-CHT",
    title:
      "Climate Resilient Livelihoods Improvement and Watershed Management in CHT",
    status: "ongoing",
    start: null,
    period: "As per project contract",
    donor: "Asian Development Bank (ADB) and Government of Bangladesh",
    locations: ["Thanchi", "Bandarban Sadar"],
    locationText: "Tindu Union, Thanchi; Tongkapati Union, Bandarban Sadar",
    beneficiaries: "25,000",
    sectors: [S.climate, S.env],
    short:
      "Strengthening community resilience through sustainable agriculture, watershed management, forest conservation and community capacity building.",
    communities: "Marma, Tripura, Mro, Khyang and Khumi",
    activities: [
      "Community mobilization",
      "Watershed management",
      "Capacity building",
      "Forest conservation",
      "Sustainable agriculture",
      "Water resource management",
    ],
    img: IMG.forest,
  },
  {
    slug: "hi-cas",
    acronym: "HI-CAS",
    title:
      "Integrated Climate Adaptation Solutions for the Hindu Kush Himalaya Region",
    status: "ongoing",
    start: 2025,
    period: "1 November 2025 – 31 December 2028",
    donor: "Arannayak Foundation, Bangladesh",
    locations: ["Bandarban Sadar"],
    locationText: "Gesimani Para, Faruq Para and Lami Para, Bandarban Sadar",
    beneficiaries: "1,500",
    sectors: [S.climate, S.livelihood],
    short:
      "Supporting climate-resilient communities through springshed restoration, solar irrigation, agro-biodiversity and sustainable livelihood opportunities.",
    communities: "Bawm and Marma",
    activities: [
      "Springshed restoration",
      "Solar irrigation",
      "Agro-biodiversity",
      "Climate-resilient livelihoods",
      "Community capacity building",
      "Climate finance",
    ],
    img: IMG.mountain,
  },
  {
    slug: "toydang-hostel",
    title: "Toydang Hostel",
    status: "ongoing",
    start: 1999,
    period: "1999 – Ongoing",
    donor: "TOYMU's Own Fund",
    locations: ["Alikadam"],
    locationText: "Alikadam, Bandarban",
    beneficiaries: "50 students",
    sectors: [S.education],
    short:
      "Providing residential, educational, nutritional and basic healthcare support to disadvantaged students in Alikadam, Bandarban.",
    communities: "Mro, Tripura, Marma and Tanchangya",
    activities: [
      "Residential facilities",
      "Food and nutritional support",
      "Educational materials",
      "Basic healthcare",
      "Awareness support for disadvantaged students",
    ],
    img: IMG.education,
  },

  /* ── Historical (completed — to be confirmed) ────────── */
  hist(
    "Sustainable Agriculture and Production Linked to Improved Nutrition Status, Resilience and Gender Equity (SAPLING)",
    "2017–2020",
    "USAID, HKI, CRS & Caritas",
    "6,222",
    [S.livelihood, S.health],
  ),
  hist(
    "Recovery Assistance for Flood-Affected Poor Households",
    "2019–2020",
    "UK Aid/DFID, UNOPS & Caritas",
    "79,114",
    [S.climate],
  ),
  hist(
    "Humanitarian Response to Flood-Affected People",
    "Jul–Sep 2019",
    "UK Aid, Start Fund & Caritas",
    "2,100 households",
    [S.climate],
  ),
  hist(
    "CHT Rural Development Project (CHTDRP-II) – Community Mobilization",
    "2013–2019",
    "ADB & Ministry of CHT Affairs",
    "45,862",
    [S.governance],
  ),
  hist(
    "Supporting Empowerment of Adolescents (SEA)",
    "2010–2017",
    "UNICEF & Ministry of Women and Children Affairs",
    "1,500",
    [S.child],
  ),
  hist(
    "Combat Protein Deficiency through Pigeon Keeping",
    "2013–2015",
    "SHIREE–DFID",
    "500",
    [S.health],
  ),
  hist(
    "Skill Training for Employment Creation (STEC)",
    "2012–2016",
    "HOPE'87 Austria",
    "200",
    [S.livelihood],
  ),
  hist(
    "Socio-economic Development Activities in Bandarban",
    "2009–2010",
    "GoB, DANIDA, HYSAWA & MoCHTA",
    "3,000",
    [S.livelihood],
  ),
  hist(
    "Strengthening Civic Engagement in Elections and Political Processes",
    "2013–2015",
    "DFID, SIDA, Royal Danish Embassy & SDC",
    "5,000",
    [S.governance],
  ),
  hist(
    "Community Empowerment Project",
    "2004–2009",
    "UNDP–CHTDF",
    "147 villages/PDCs",
    [S.governance],
  ),
  hist(
    "Support to Basic Education in CHT",
    "2008–2013",
    "UNDP, BHDC, Save the Children & SIL International",
    "1,864 students",
    [S.education],
  ),
  hist("School Feeding Programme", "2012–2015", "WFP", "350 students", [
    S.education,
    S.health,
  ]),
  hist(
    "Strengthening Ethnic Minority People in Good Governance",
    "2010–2014",
    "EC/IPDS",
    "1,100",
    [S.indigenous, S.governance],
  ),
  hist(
    "CHT Rural Development Programme (Phase I)",
    "2004–2007",
    "GoB & ADB",
    "700",
    [S.livelihood],
  ),
  hist(
    "Vulnerable Group Development (VGD)",
    "2003–2007",
    "Department of Women Affairs, GoB",
    "800",
    [S.gender],
  ),
  hist("Road Maintenance Project (RMP)", "2006–2008", "WFP", "1,250", [
    S.livelihood,
  ]),
  hist(
    "Water, Sanitation and Hygiene Promotion",
    "2003–2004",
    "German Embassy",
    "1,330",
    [S.health],
  ),
  hist(
    "Community-Managed Water and Sanitation Project (CMWSP)",
    "2006–2007",
    "NGO Forum Bangladesh",
    "1,095",
    [S.health],
  ),
  hist(
    "Integrated Poverty Alleviation Project (IPAP)",
    "2000–2008",
    "Manitese, Italy",
    "870",
    [S.livelihood],
  ),
  hist(
    "Community-Based Child Development Project",
    "2006–2007",
    "Sonne International, Austria",
    "450",
    [S.child],
  ),
  hist(
    "Ashram Development Project for Tribal Students",
    "1997–2005",
    "Xavierian Society",
    "50",
    [S.education],
  ),
  hist(
    "Protection and Promotion of Indigenous Peoples' Rights (PPIPR)",
    "2004–2007",
    "DANIDA, GG & HRPSU",
    "1,131",
    [S.indigenous],
  ),
  hist(
    "Education Training for Self-Employment Project (ETSEP)",
    "2006–2009",
    "European Commission & HOPE'87",
    "3,000",
    [S.education, S.livelihood],
  ),
  hist(
    "Non-Formal Education Project",
    "1997–2005",
    "Xavierian Society & CVM, Italy",
    "1,750",
    [S.education],
  ),
  hist(
    "Promotion and Strengthening of Local Governance",
    "2007–2009",
    "DANIDA, GG & HRPSU",
    "2,000",
    [S.governance],
  ),
  hist(
    "Cash Cropping for Jhumia People",
    "2003–2004",
    "GG, HRPSU & DANIDA",
    "26",
    [S.livelihood],
  ),
  hist(
    "Community Institutional Capacity Building",
    "2004–2005",
    "ICIMOD",
    "Not specified",
    [S.governance],
  ),
  hist(
    "Nutrition Survey on Flood-Affected Communities in CHT",
    "2008",
    "Helen Keller International",
    "150",
    [S.health],
  ),
  hist(
    "CHT Children Opportunities for Learning Enhanced (CHOLEN)",
    "2001–2002",
    "CARE Bangladesh",
    "250",
    [S.education, S.child],
  ),
  hist("Rainbow Computer Home", "1997–2003", "HOPE'87 Austria", "300", [
    S.education,
  ]),
  hist(
    "Small Rural Credit Project",
    "2001–2002",
    "HOPE'87 Austria",
    "60 households",
    [S.livelihood],
  ),
];

const PAGE_SIZE = 9;

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

/* ─── SHARED BUILDING BLOCKS (same as About / Our Work) ──── */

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
  duration = 2,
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

function StatusChip({ status }: { status: Status }) {
  return status === "ongoing" ? (
    <span className="inline-flex items-center gap-2 rounded-full bg-sprout px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-night">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-night" />
      Ongoing
    </span>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-full border border-night/20 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-night/70">
      Completed
    </span>
  );
}

/* ─── PAGE ───────────────────────────────────────────────── */

const ProjectsPage = () => {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        lineOne="Transforming Communities Through"
        lineTwo="Meaningful Action"
        description="Explore TOYMU's ongoing and completed development projects dedicated to empowering communities, improving livelihoods, protecting natural resources and promoting sustainable development across the Chittagong Hill Tracts."
        image={IMG.field}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          {
            label: "Explore Projects",
            href: "#all-projects",
            variant: "primary",
          },
          { label: "Partner With Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="projects-hero"
      />
      <OverviewSection />
      <StatsBand />
      <ExploreSection />
    </>
  );
};

export default ProjectsPage;

/* ─── 02. Overview ───────────────────────────────────────── */

function OverviewSection() {
  return (
    <Section
      id="overview"
      labelledBy="overview-heading"
      className="scroll-mt-24 overflow-hidden"
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Our Development Initiatives"
              lineOne="Creating Opportunities,"
              lineTwo="Delivering Sustainable Change"
              id="overview-heading"
              animationKey="projects-overview"
            />
            <motion.div {...reveal(0.2)} className="mt-8 space-y-4">
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                Since 1994, TOYMU has implemented development projects
                addressing the social, economic and environmental challenges
                faced by communities across the Chittagong Hill Tracts.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                Our projects focus on sustainable livelihoods, climate
                resilience, education, health and nutrition, women&apos;s
                empowerment, environmental conservation, Indigenous
                Peoples&apos; rights and community development.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                Through partnerships with national and international development
                organizations, government institutions and local communities,
                TOYMU works to deliver inclusive, participatory and sustainable
                development initiatives that respond to the needs of
                marginalized populations.
              </p>
            </motion.div>
          </div>

          {/* photo pair */}
          <div className="relative mx-auto grid w-full max-w-[560px] grid-cols-12 gap-4">
            <motion.div
              {...reveal(0.15)}
              className="col-span-8 col-start-1 row-span-2"
            >
              <ParallaxImage
                src={IMG.community}
                alt="Community members taking part in a TOYMU project"
                speed={30}
                priority
                className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[28px]"
              />
            </motion.div>
            <motion.div
              {...reveal(0.3)}
              className="col-span-4 col-start-9 mt-16"
            >
              <ParallaxImage
                src={IMG.kids}
                alt="Children supported through a TOYMU project"
                speed={20}
                sizes="20vw"
                className="aspect-square w-full rounded-full"
              />
            </motion.div>
            <motion.div {...reveal(0.45)} className="col-span-4 col-start-9">
              <ParallaxImage
                src={IMG.hands}
                alt="Hands-on project field work"
                speed={20}
                sizes="20vw"
                className="aspect-[3/4] w-full rounded-[20px_20px_20px_6px]"
              />
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ─── 03. Project statistics — computed from data ────────── */

function StatsBand() {
  const stats = useMemo(() => {
    const ongoing = PROJECTS.filter((p) => p.status === "ongoing").length;
    return [
      { to: PROJECTS.length, suffix: "", label: "Total Projects" },
      { to: ongoing, suffix: "", label: "Ongoing Projects" },
      {
        to: PROJECTS.length - ongoing,
        suffix: "",
        label: "Completed Projects",
      },
      { to: 30, suffix: "+", label: "Years of Community Service" },
    ];
  }, []);

  return (
    <section
      aria-label="Our projects at a glance"
      className="relative isolate overflow-hidden bg-night text-white"
    >
      <ParallaxImage
        src={IMG.landscape}
        alt=""
        speed={50}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full opacity-40"
      />
      <Container className="py-20 sm:py-28">
        <motion.div {...reveal(0)}>
          <Eyebrow>Our Projects at a Glance</Eyebrow>
        </motion.div>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-[24px_24px_24px_8px] border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              {...reveal(0.1 + i * 0.08)}
              className="bg-night/60 p-7 backdrop-blur-sm sm:p-9"
            >
              <dd className="font-heading text-[clamp(2.6rem,5vw,4rem)] font-bold leading-none tracking-tight">
                <Counter to={s.to} suffix={s.suffix} />
              </dd>
              <dt className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-sprout">
                {s.label}
              </dt>
            </motion.div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ─── 04 + 06 + 07. Explore: search, filters, grid, pages ── */

type Filters = {
  q: string;
  status: "all" | Status;
  sector: string;
  location: string;
  sort: "latest" | "oldest";
};

const DEFAULT_FILTERS: Filters = {
  q: "",
  status: "all",
  sector: "all",
  location: "all",
  sort: "latest",
};

function SelectBox({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative block">
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-full border border-night/15 bg-white py-3 pl-5 pr-11 text-[14px] text-night outline-none transition-colors focus:border-primary"
      >
        {children}
      </select>
      <FiChevronDown
        aria-hidden
        className="pointer-events-none absolute bottom-[15px] right-4 text-night/50"
      />
    </label>
  );
}

function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) out.push("…");
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push("…");
  out.push(total);
  return out;
}

function ExploreSection() {
  const [f, setF] = useState<Filters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Support /projects?status=ongoing and /projects?status=completed
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("status");
    if (s === "ongoing" || s === "completed") {
      setF((prev) => ({ ...prev, status: s }));
    }
  }, []);

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => {
    setF((prev) => ({ ...prev, [k]: v }));
    setPage(1);
  };
  const clear = () => {
    setF(DEFAULT_FILTERS);
    setPage(1);
  };

  const sectors = useMemo(() => {
    const present = new Set(PROJECTS.flatMap((p) => p.sectors));
    return SECTOR_ORDER.filter((s) => present.has(s));
  }, []);
  const locations = useMemo(
    () =>
      Array.from(new Set(PROJECTS.flatMap((p) => p.locations ?? []))).sort(),
    [],
  );

  const results = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      if (f.status !== "all" && p.status !== f.status) return false;
      if (f.sector !== "all" && !p.sectors.includes(f.sector)) return false;
      if (f.location !== "all" && !(p.locations ?? []).includes(f.location))
        return false;
      if (q) {
        const hay = [p.title, p.acronym, p.donor, p.short, ...p.sectors]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    // Unknown start year (ongoing) is treated as the newest.
    const key = (p: Project) => p.start ?? 9999;
    return list.sort((a, b) =>
      f.sort === "latest" ? key(b) - key(a) : key(a) - key(b),
    );
  }, [f]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const from = results.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, results.length);
  const visible = results.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const dirty =
    f.q !== "" ||
    f.status !== "all" ||
    f.sector !== "all" ||
    f.location !== "all" ||
    f.sort !== "latest";

  // scroll back to the results when the page changes
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [safePage]);

  return (
    <Section
      id="all-projects"
      labelledBy="explore-heading"
      className="scroll-mt-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Search & Filters"
          lineOne="Explore"
          lineTwo="Our Projects"
          description="Discover our development initiatives by project status, working sector and geographical location."
          id="explore-heading"
          animationKey="explore"
        />

        {/* Filter panel */}
        <motion.div
          {...reveal(0.15)}
          className="mt-10 rounded-[28px_28px_28px_10px] border border-night/10 bg-mist p-5 sm:p-7"
        >
          <div className="relative">
            <FiSearch
              aria-hidden
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-night/50"
            />
            <input
              type="search"
              value={f.q}
              onChange={(e) => set("q", e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full rounded-full border border-night/15 bg-white py-4 pl-12 pr-5 text-[15px] text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary"
            />
          </div>

          {/* status segmented control */}
          <div
            role="group"
            aria-label="Project status"
            className="mt-5 inline-flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-night/10"
          >
            {(
              [
                ["all", "All Projects"],
                ["ongoing", "Ongoing"],
                ["completed", "Completed"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={f.status === val}
                onClick={() => set("status", val)}
                className={`rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  f.status === val
                    ? "bg-night text-white"
                    : "text-night/70 hover:text-night"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SelectBox
              label="Working Sector"
              value={f.sector}
              onChange={(v) => set("sector", v)}
            >
              <option value="all">All Sectors</option>
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </SelectBox>
            <SelectBox
              label="Location"
              value={f.location}
              onChange={(v) => set("location", v)}
            >
              <option value="all">All Locations</option>
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </SelectBox>
            <SelectBox
              label="Sort By"
              value={f.sort}
              onChange={(v) => set("sort", v as Filters["sort"])}
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
            </SelectBox>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary"
            >
              {results.length === 0
                ? "0 projects"
                : `Showing ${from}–${to} of ${results.length} projects`}
            </p>
            {dirty && (
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center gap-2 rounded-full border border-night/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-night transition-colors hover:border-night hover:bg-night hover:text-white"
              >
                <FiX aria-hidden />
                Clear Filters
              </button>
            )}
          </div>
        </motion.div>

        {/* Results */}
        <div ref={topRef} className="mt-10 scroll-mt-28">
          <AnimatePresence mode="wait">
            {visible.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="rounded-[28px_28px_28px_10px] border border-dashed border-night/20 px-6 py-20 text-center"
              >
                <h3 className="font-heading text-2xl font-bold text-night">
                  No Projects Found
                </h3>
                <p className="mx-auto mt-3 max-w-[48ch] text-[15px] leading-relaxed text-body/80">
                  No projects match your selected filters. Try changing your
                  search or clearing the filters to explore other projects.
                </p>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night"
                >
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              <motion.ul
                key={`${safePage}-${f.q}-${f.status}-${f.sector}-${f.location}-${f.sort}`}
                role="list"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {visible.map((p) => (
                  <ProjectCard key={p.slug} p={p} />
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Project pages"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage(safePage - 1)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-night/15 px-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-night/15"
            >
              <FiArrowLeft aria-hidden />
              Previous
            </button>

            {pageList(safePage, totalPages).map((n, i) =>
              n === "…" ? (
                <span
                  key={`gap-${i}`}
                  aria-hidden
                  className="px-1 text-night/40"
                >
                  …
                </span>
              ) : (
                <button
                  key={n}
                  type="button"
                  aria-current={n === safePage ? "page" : undefined}
                  onClick={() => setPage(n)}
                  className={`h-11 w-11 rounded-full text-[13px] font-semibold tabular-nums transition-colors ${
                    n === safePage
                      ? "bg-night text-white"
                      : "border border-night/15 text-night hover:border-night"
                  }`}
                >
                  {n}
                </button>
              ),
            )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage(safePage + 1)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-night/15 px-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-night/15"
            >
              Next
              <FiArrowRight aria-hidden />
            </button>
          </nav>
        )}
      </Container>
    </Section>
  );
}

/* ─── Project card (image for ongoing, typographic for older) ─ */

function ProjectCard({ p }: { p: Project }) {
  return (
    <li className="group">
      <a
        href={`/projects/${p.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white transition-colors duration-300 hover:border-primary/50"
      >
        {/* header: photo when available, otherwise a typographic period block */}
        {p.img ? (
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={p.img}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-between bg-night p-6 text-white">
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-sprout">
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-sprout" />
              {p.sectors[0]}
            </span>
            <span className="font-heading text-[clamp(1.8rem,3.2vw,2.5rem)] font-bold leading-none tracking-[-0.03em] text-white/90 transition-colors duration-300 group-hover:text-sprout">
              {p.period}
            </span>
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3">
            <StatusChip status={p.status} />
            {p.acronym && (
              <span className="text-[10px] font-bold tracking-[0.18em] text-primary">
                {p.acronym}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-heading text-[17px] font-bold leading-snug text-night [text-wrap:balance]">
            {p.title}
          </h3>

          <dl className="mt-4 space-y-2 border-t border-night/10 pt-4 text-[12.5px] leading-snug">
            <div className="flex gap-3">
              <dt className="w-[78px] shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Donor
              </dt>
              <dd className="text-body/85">{p.donor}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-[78px] shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Reach
              </dt>
              <dd className="text-body/85">{p.beneficiaries}</dd>
            </div>
            {p.img && (
              <div className="flex gap-3">
                <dt className="w-[78px] shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Where
                </dt>
                <dd className="flex items-start gap-1.5 text-body/85">
                  <FiMapPin
                    aria-hidden
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  {p.locationText}
                </dd>
              </div>
            )}
          </dl>

          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
            View Details
            <FiArrowUpRight
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </a>
    </li>
  );
}
