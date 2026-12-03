"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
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
import { IMG, PROJECTS, type Project, type ProjectStatus } from "../data/data";

const SECTOR_LIST = [
  "Climate Change & Resilience",
  "Indigenous Peoples' Rights",
  "Environmental Protection & Biodiversity",
  "Poverty Reduction & Sustainable Livelihoods",
  "Education & Youth Empowerment",
  "Gender Equality & Women's Empowerment",
  "Health, Nutrition & WASH",
  "Child & Adolescent Rights",
  "Community Leadership & Good Governance",
  "Peacebuilding & Social Inclusion",
];

const PAGE_SIZE = 9;

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = orig;
    };
  }, [locked]);
}

function formatCompact(n: number) {
  const abs = Math.abs(n);
  const fmt = (v: number, s: string) => `${Math.round(v * 10) / 10}${s}`;
  if (abs >= 1e9) return fmt(n / 1e9, "B");
  if (abs >= 1e6) return fmt(n / 1e6, "M");
  if (abs >= 1e3) return fmt(n / 1e3, "K");
  return String(Math.round(n));
}

function formatMoney(raw: string) {
  const symbol = raw.match(/^[^\d]+/)?.[0].trim() ?? "";
  const n = parseInt(raw.replace(/[^\d]/g, ""), 10);
  if (isNaN(n)) return { short: raw, full: raw };
  return { short: `${symbol}${formatCompact(n)}`, full: raw };
}

function splitReach(raw: string) {
  const m = raw.match(/^([\d,]+)\s*(.*)$/);
  if (!m) return { num: raw, unit: "" };
  return { num: m[1], unit: m[2] || "people" };
}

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
  prefix = "",
  duration = 2,
  compact = false,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  compact?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {compact ? formatCompact(val) : Math.round(val).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function StatusChip({ status }: { status: ProjectStatus }) {
  return status === "ongoing" ? (
    <span className="inline-flex items-center gap-2 rounded-full bg-sprout px-3 py-1.5 text-[12px] font-semibold text-night">
      <span aria-hidden className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-night/50 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-night" />
      </span>
      Ongoing
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-night backdrop-blur">
      Completed
    </span>
  );
}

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

type Stat = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  compact?: boolean;
};

function StatsBand() {
  const { headline, secondary } = useMemo(() => {
    const num = (s: string) => parseInt(s.replace(/,/g, ""), 10);

    const totalRecords = PROJECTS.length;
    const uniqueNames = new Set(PROJECTS.map((p) => p.name)).size;
    const ongoing = PROJECTS.filter((p) => p.status === "ongoing").length;
    const completed = PROJECTS.filter((p) => p.status === "completed").length;
    const endedPeriods = PROJECTS.filter(
      (p) => p.status === "completed" && /\d{4}\s*[–-]\s*\d{4}/.test(p.period),
    ).length;

    const totalBeneficiaries = PROJECTS.reduce((sum, p) => {
      const m = p.beneficiaries?.match(/[\d,]+/);
      if (!m) return sum;
      const n = num(m[0]);
      return isNaN(n) ? sum : sum + n;
    }, 0);

    const households = PROJECTS.reduce((sum, p) => {
      if (!p.beneficiaries || !/household/i.test(p.beneficiaries)) return sum;
      const m = p.beneficiaries.match(/[\d,]+/);
      return m ? sum + num(m[0]) : sum;
    }, 0);

    const villages = PROJECTS.reduce((sum, p) => {
      const m = p.beneficiaries?.match(/([\d,]+)\s*(?:villages?|PDCs?)/i);
      return m ? sum + num(m[1]) : sum;
    }, 0);

    const currentCommunities = new Set(
      PROJECTS.filter((p) => p.status === "ongoing").flatMap(
        (p) => p.communities ?? [],
      ),
    ).size;

    const upazilas = new Set<string>();
    PROJECTS.forEach((p) => {
      p.coverageArea.split(/[,;]/).forEach((part) => {
        const t = part.trim();
        if (/^[A-Z][a-zA-Z ]+$/.test(t) && !/union|para|vill|bazar/i.test(t)) {
          upazilas.add(t);
        }
      });
    });

    const donors = new Set<string>();
    PROJECTS.forEach((p) => {
      p.donor.split(/[,;&]| and /i).forEach((d) => {
        const t = d.trim();
        if (t.length > 2) donors.add(t.toLowerCase());
      });
    });

    const bdtTotal = PROJECTS.reduce((sum, p) => {
      if (!p.contractValue?.startsWith("৳")) return sum;
      const m = p.contractValue.match(/[\d,]+/);
      return m ? sum + num(m[0]) : sum;
    }, 0);

    const headline: Stat[] = [
      {
        value: totalBeneficiaries,
        label: "Total reported beneficiaries",
        suffix: "+",
        compact: true,
      },
      { value: ongoing, label: "Current projects" },
      { value: completed, label: "Implemented projects" },
      {
        value: bdtTotal,
        label: "Contract value (BDT)",
        prefix: "৳",
        compact: true,
      },
    ];

    const secondary: Stat[] = [
      { value: totalRecords, label: "Total project records" },
      { value: uniqueNames, label: "Unique project names" },
      { value: endedPeriods, label: "Ended implementation periods" },
      { value: households, label: "Households supported", compact: true },
      { value: villages, label: "Villages and PDCs reached" },
      { value: currentCommunities, label: "Major communities (current)" },
      { value: upazilas.size, label: "Named upazilas covered" },
      { value: donors.size, label: "Donors and partners" },
    ];

    return { headline, secondary };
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
        className="absolute inset-0 -z-10 h-full w-full opacity-25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-br from-night via-night/95 to-night/80"
      />

      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Our Projects at a Glance"
          lineOne="Three Decades of"
          lineTwo="Community-Driven Development"
          description="A comprehensive view of TOYMU's project portfolio, spanning three decades of community-driven development across the Chittagong Hill Tracts."
          theme="sprout"
          id="stats-heading"
          animationKey="stats"
        />

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
          {headline.map((s, i) => (
            <motion.div
              key={s.label}
              {...reveal(0.05 + i * 0.07)}
              className="flex min-w-0 flex-col-reverse justify-end border-t-2 border-sprout pt-5"
            >
              <dt className="mt-3 text-[13px] leading-snug text-white/70 sm:text-[15px]">
                {s.label}
              </dt>
              <dd className="font-heading text-[clamp(2.1rem,5.2vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.03em] text-sprout tabular-nums">
                <Counter
                  to={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  compact={s.compact}
                  duration={2.2}
                />
              </dd>
            </motion.div>
          ))}
        </dl>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-10">
          {secondary.map((s, i) => (
            <motion.div
              key={s.label}
              {...reveal(0.05 + i * 0.04)}
              className="flex min-w-0 flex-col-reverse justify-end"
            >
              <dt className="mt-2 text-[13px] leading-snug text-white/60 sm:text-sm">
                {s.label}
              </dt>
              <dd className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-none tracking-tight text-white tabular-nums">
                <Counter
                  to={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  compact={s.compact}
                />
              </dd>
            </motion.div>
          ))}
        </dl>

        <p className="mt-12 max-w-[70ch] text-[12px] leading-relaxed text-white/45">
          Some projects report households or villages instead of individuals, so
          beneficiary figures reflect all recorded units. Contract values are
          shown only where documented.
        </p>
      </Container>
    </section>
  );
}

type Filters = {
  q: string;
  status: "all" | ProjectStatus;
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
  const [selected, setSelected] = useState<Project | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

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
    const present = new Set(PROJECTS.map((p) => p.sector));
    return SECTOR_LIST.filter((s) => present.has(s));
  }, []);

  const locations = useMemo(() => {
    const all: string[] = [];
    PROJECTS.forEach((p) => {
      p.coverageArea.split(/[,;]/).forEach((part) => {
        const t = part.trim();
        if (
          t &&
          t.length < 30 &&
          /^[A-Z]/.test(t) &&
          !/union|para|vill|bazar|upazila/i.test(t)
        ) {
          all.push(t);
        }
      });
    });
    return Array.from(new Set(all)).sort();
  }, []);

  const results = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      if (f.status !== "all" && p.status !== f.status) return false;
      if (f.sector !== "all" && p.sector !== f.sector) return false;
      if (f.location !== "all" && !p.coverageArea.includes(f.location))
        return false;
      if (q) {
        const hay = [
          p.name,
          p.donor,
          p.activities,
          p.coverageArea,
          p.sector,
          p.communities?.join(" "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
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
              placeholder="Search by name, donor, sector or activity..."
              aria-label="Search projects"
              className="w-full rounded-full border border-night/15 bg-white py-4 pl-12 pr-5 text-[15px] text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary"
            />
          </div>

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
                  <ProjectCard key={p.id} p={p} onOpen={() => setSelected(p)} />
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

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

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const reach = p.beneficiaries ? splitReach(p.beneficiaries) : null;
  const money = p.contractValue ? formatMoney(p.contractValue) : null;

  return (
    <li className="group">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View details: ${p.name}`}
        className="flex h-full w-full flex-col overflow-hidden rounded-[24px_24px_24px_8px] bg-white text-left ring-1 ring-night/10 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(6,43,26,0.35)] hover:ring-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:hover:translate-y-0"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-night">
          {p.image ? (
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-br from-night via-night to-primary/60"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-night/30"
          />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
            <StatusChip status={p.status} />
            {!p.image && p.start && (
              <span className="font-heading text-4xl font-bold leading-none tracking-tight text-white/25">
                {p.start}
              </span>
            )}
          </div>

          <p className="absolute inset-x-0 bottom-0 p-4 text-[13px] font-medium leading-snug text-white/90">
            {p.sector}
          </p>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[13px] font-medium text-primary">{p.period}</p>

          <h3 className="mt-2 line-clamp-3 font-heading text-[17px] font-bold leading-snug text-night [text-wrap:balance]">
            {p.name}
          </h3>

          <p className="mt-3 flex items-start gap-1.5 text-[13px] leading-snug text-body/80">
            <FiMapPin aria-hidden className="mt-0.5 shrink-0 text-primary" />
            <span className="line-clamp-2">{p.coverageArea}</span>
          </p>
          <p className="mt-1.5 line-clamp-1 text-[13px] text-body/60">
            Funded by {p.donor}
          </p>

          <div className="mt-auto pt-5">
            <div className="flex items-end justify-between gap-4 border-t border-night/10 pt-4">
              <div className="flex min-w-0 flex-wrap gap-x-7 gap-y-2">
                {reach && (
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold leading-none text-night tabular-nums">
                      {reach.num}
                    </p>
                    <p className="mt-1 text-[12px] text-body/60">
                      {reach.unit}
                    </p>
                  </div>
                )}
                {money && (
                  <div className="min-w-0">
                    <p className="font-heading text-xl font-bold leading-none text-night tabular-nums">
                      {money.short}
                    </p>
                    <p className="mt-1 text-[12px] text-body/60">
                      contract value
                    </p>
                  </div>
                )}
                {!reach && !money && (
                  <p className="text-[13px] font-semibold text-primary">
                    View details
                  </p>
                )}
              </div>

              <span
                aria-hidden
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mist text-night transition-colors duration-300 group-hover:bg-night group-hover:text-sprout"
              >
                <FiArrowUpRight />
              </span>
            </div>
          </div>
        </div>
      </button>
    </li>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const open = !!project;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const reach = project?.beneficiaries
    ? splitReach(project.beneficiaries)
    : null;
  const money = project?.contractValue
    ? formatMoney(project.contractValue)
    : null;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && project && (
        <motion.div
          key="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-night/75 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-modal-title-${project.id}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 48 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative flex max-h-[94dvh] w-full max-w-[880px] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:max-h-[88dvh] sm:rounded-[28px_28px_28px_10px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-night shadow-md transition-colors hover:bg-night hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sprout"
            >
              <FiX aria-hidden size={18} />
            </button>

            <div className="relative h-[170px] shrink-0 overflow-hidden bg-night sm:h-[230px]">
              {project.image ? (
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 880px) 880px, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-night via-night to-primary/60"
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/35 to-night/10"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 pr-16 sm:p-8 sm:pr-20">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusChip status={project.status} />
                  <span className="rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur">
                    {project.sector}
                  </span>
                </div>
                <h2
                  id={`project-modal-title-${project.id}`}
                  className="mt-3 font-heading text-[clamp(1.15rem,2.4vw,1.7rem)] font-bold leading-[1.2] tracking-[-0.02em] text-white [text-wrap:balance]"
                >
                  {project.name}
                </h2>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              <dl className="grid grid-cols-1 gap-px border-b border-night/10 bg-night/10 sm:grid-cols-3">
                <div className="bg-mist p-5 sm:p-6">
                  <dt className="text-[13px] text-body/65">Period</dt>
                  <dd className="mt-1.5 font-heading text-[17px] font-bold leading-snug text-night">
                    {project.period}
                  </dd>
                </div>
                <div className="bg-mist p-5 sm:p-6">
                  <dt className="text-[13px] text-body/65">Reach</dt>
                  <dd className="mt-1.5">
                    {reach ? (
                      <>
                        <span className="font-heading text-2xl font-bold leading-none text-night tabular-nums">
                          {reach.num}
                        </span>
                        <span className="ml-1.5 text-[13px] text-body/70">
                          {reach.unit}
                        </span>
                      </>
                    ) : (
                      <span className="text-[14px] text-body/60">
                        Not reported
                      </span>
                    )}
                  </dd>
                </div>
                <div className="bg-mist p-5 sm:p-6">
                  <dt className="text-[13px] text-body/65">Contract value</dt>
                  <dd className="mt-1.5">
                    {money ? (
                      <>
                        <span className="block font-heading text-2xl font-bold leading-none text-night tabular-nums">
                          {money.short}
                        </span>
                        <span className="mt-1.5 block text-[12px] text-body/55 tabular-nums">
                          {money.full}
                        </span>
                      </>
                    ) : (
                      <span className="text-[14px] text-body/60">
                        Not documented
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="divide-y divide-night/10 px-5 sm:px-8">
                <ModalRow label="Donor and partners">{project.donor}</ModalRow>
                <ModalRow label="Where we work">
                  <span className="flex items-start gap-1.5">
                    <FiMapPin
                      aria-hidden
                      className="mt-1 shrink-0 text-primary"
                    />
                    {project.coverageArea}
                  </span>
                </ModalRow>
                {project.communities && project.communities.length > 0 && (
                  <ModalRow label="Communities">
                    <ul className="flex flex-wrap gap-2">
                      {project.communities.map((c) => (
                        <li
                          key={c}
                          className="rounded-full bg-leaf px-3 py-1 text-[13px] font-medium text-night"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </ModalRow>
                )}
                <ModalRow label="Major activities">
                  {project.activities}
                </ModalRow>
              </div>
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-night/10 bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center rounded-full border border-night/20 px-6 text-[13px] font-semibold text-night transition-colors hover:bg-night hover:text-white"
              >
                Close
              </button>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[13px] font-semibold text-white transition-colors hover:bg-night"
              >
                Partner with us on projects like this
                <FiArrowUpRight aria-hidden />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ModalRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5 py-5 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6">
      <p className="text-[13px] font-semibold text-primary">{label}</p>
      <div className="text-[14.5px] leading-relaxed text-night/90">
        {children}
      </div>
    </div>
  );
}
