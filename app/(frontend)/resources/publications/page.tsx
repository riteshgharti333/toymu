"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBarChart2,
  FiBookOpen,
  FiBookmark,
  FiCalendar,
  FiCheckSquare,
  FiChevronDown,
  FiDownload,
  FiEye,
  FiFile,
  FiFileText,
  FiGlobe,
  FiSearch,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";
import type { IconType } from "react-icons";

import { Container } from "../../_components/ui/Container";
import { Section } from "../../_components/ui/Section";
import { PageBanner } from "../../_components/ui/PageBanner";
import { SectionHeading } from "../../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   IMAGES — replace with real TOYMU photography
   ────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  education: u("photo-1497486751825-1233686d5d80"),
  together: u("photo-1542810634-71277d95dcbb"),
  hands: u("photo-1593113598332-cd288d649433"),
  volunteers: u("photo-1559027615-cd4628902d4a"),
  field: u("photo-1500382017468-9049fed747ef"),
};

/* ─── DATA ───────────────────────────────────────────────────
   In production this comes from the admin CMS. Only "published"
   records are shown.

   CMS fields: title, description, category, file (required),
   cover (optional), date (optional), language, related project
   (optional), size + format (auto-calculated from the file),
   status (draft / published).

   ⚠ The Organization's Profile is the ONLY document available and
     must be published after client approval.
   ⚠ `file` below is a PLACEHOLDER path — upload the approved
     document and replace it before publishing.
   ⚠ Publication date and file size were not provided, so they are
     left out and the UI hides them.
   ────────────────────────────────────────────────────────── */

type Category =
  | "Organizational Documents"
  | "Progress Reports"
  | "Evaluation Reports"
  | "Research & Studies"
  | "Surveys & Assessments"
  | "Case Studies";

type Publication = {
  id: string;
  title: string;
  description: string;
  category: Category;
  language: "English" | "Bangla";
  file: string;
  status: "draft" | "published";
  cover?: string;
  /** ISO date (YYYY-MM-DD), optional */
  date?: string;
  /** Bytes, optional (auto-calculated by the CMS) */
  sizeBytes?: number;
};

const CATEGORIES: {
  name: Category;
  icon: IconType;
  description: string;
}[] = [
  {
    name: "Organizational Documents",
    icon: FiFileText,
    description:
      "Documents providing information about TOYMU's history, objectives, governance and development activities.",
  },
  {
    name: "Progress Reports",
    icon: FiTrendingUp,
    description:
      "Reports documenting project activities, implementation progress, outputs and achievements.",
  },
  {
    name: "Evaluation Reports",
    icon: FiCheckSquare,
    description:
      "Internal and external evaluations assessing programme relevance, effectiveness, efficiency, impact and sustainability.",
  },
  {
    name: "Research & Studies",
    icon: FiBookOpen,
    description:
      "Thematic research and specific studies supporting evidence-based programme decisions.",
  },
  {
    name: "Surveys & Assessments",
    icon: FiBarChart2,
    description:
      "Baseline surveys, endline surveys and community needs assessments.",
  },
  {
    name: "Case Studies",
    icon: FiBookmark,
    description:
      "Documentation of community experiences, project interventions and development outcomes.",
  },
];

const PUBLICATIONS: Publication[] = [
  {
    id: "toymu-organization-profile",
    title: "TOYMU Organization's Profile",
    description:
      "A comprehensive overview of TOYMU's organizational background, vision, mission, objectives, core values, governance structure, operational areas, policies, community coverage and development projects.",
    category: "Organizational Documents",
    language: "English",
    file: "/documents/toymu-organization-profile.pdf", // TODO: replace with the approved file
    status: "published",
  },
];

const PAGE_SIZE = 9;

/* ─── helpers ────────────────────────────────────────────── */

const fileFormat = (file: string) =>
  (file.split("?")[0].split(".").pop() ?? "").toUpperCase();

const fileSize = (bytes?: number) => {
  if (!bytes) return undefined;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const prettyDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : undefined;

const yearOf = (iso?: string) =>
  iso ? new Date(iso).getFullYear() : undefined;

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

/* ─── SHARED BUILDING BLOCKS (same as other pages) ───────── */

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
  const reduce = useReducedMotion();
  const s = reduce ? 0 : speed;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-s, s]);
  const positioned = /\b(absolute|fixed|sticky)\b/.test(className);

  return (
    <div
      ref={ref}
      className={`${positioned ? "" : "relative"} overflow-hidden ${className}`}
    >
      <motion.div
        style={{ y, top: -s, bottom: -s }}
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
      {/* text-base (16px) on phones prevents iOS Safari zoom on focus */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-12 w-full appearance-none rounded-full border border-night/15 bg-white py-3 pl-5 pr-11 text-base text-night outline-none transition-colors focus:border-primary sm:text-[14px]"
      >
        {children}
      </select>
      <FiChevronDown
        aria-hidden
        className="pointer-events-none absolute bottom-[17px] right-4 text-night/50"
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

/* ─── PAGE ───────────────────────────────────────────────── */

type CategoryFilter = "all" | Category;

const PublicationsPage = () => {
  // lifted so the category tiles can drive the listing filter
  const [category, setCategory] = useState<CategoryFilter>("all");

  const pickCategory = (c: CategoryFilter) => {
    setCategory(c);
    requestAnimationFrame(() =>
      document
        .getElementById("publications")
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Reports & Publications" },
        ]}
        lineOne="Sharing Knowledge,"
        lineTwo="Promoting Transparency"
        description="Explore TOYMU's reports, research, studies and publications documenting its development programmes, community initiatives and organizational progress across the Chittagong Hill Tracts."
        image={IMG.education}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          {
            label: "Browse Reports",
            href: "#publications",
            variant: "primary",
          },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="publications-hero"
      />
      <OverviewSection />
      <CategoriesSection active={category} onPick={pickCategory} />
      <ListingSection category={category} setCategory={setCategory} />
      <InquirySection />
    </>
  );
};

export default PublicationsPage;

/* ─── 02. Overview ───────────────────────────────────────── */

function OverviewSection() {
  const paragraphs = [
    "TOYMU recognizes the importance of monitoring, reporting, evaluation and research in ensuring effective and accountable implementation of its development programmes.",
    "Through regular field visits, data collection, progress reviews, assessments and evaluations, TOYMU documents programme performance, identifies implementation challenges and assesses progress towards project objectives.",
    "The organization emphasizes participatory monitoring, community feedback, data quality and evidence-based decision-making to improve programme effectiveness and strengthen accountability to communities, donors and other stakeholders.",
  ];

  return (
    <Section
      id="overview"
      labelledBy="overview-heading"
      className="scroll-mt-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <SectionHeading
            eyebrow="Knowledge & Documentation"
            lineOne="Documenting Progress,"
            lineTwo="Strengthening Accountability"
            id="overview-heading"
            animationKey="publications-overview"
          />

          <ul role="list" className="border-t border-night/10">
            {paragraphs.map((p, i) => (
              <motion.li
                key={i}
                {...reveal(0.08 + i * 0.08)}
                className="flex gap-4 border-b border-night/10 py-6 sm:gap-6 sm:py-8"
              >
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-primary"
                />
                <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                  {p}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div {...reveal(0.1)} className="mt-12 sm:mt-16">
          <ParallaxImage
            src={IMG.field}
            alt=""
            speed={30}
            sizes="100vw"
            className="aspect-[16/11] w-full rounded-[24px_24px_24px_8px] sm:aspect-[21/9] sm:rounded-[32px_32px_32px_12px]"
          />
        </motion.div>
      </Container>
    </Section>
  );
}

/* ─── 03. Categories (tiles also act as a quick filter) ──── */

function CategoriesSection({
  active,
  onPick,
}: {
  active: CategoryFilter;
  onPick: (c: CategoryFilter) => void;
}) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="relative scroll-mt-24 bg-night py-14 text-white sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Resource Library"
          lineOne="Explore Our Reports"
          lineTwo="& Publications"
          description="Browse available organizational documents, project reports, evaluation findings, research studies and other approved publications."
          theme="sprout"
          id="categories-heading"
          animationKey="categories"
        />

        <ul
          role="list"
          className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {CATEGORIES.map((c, i) => {
            const on = active === c.name;
            const Icon = c.icon;
            return (
              <motion.li key={c.name} {...reveal(0.05 + (i % 3) * 0.07)}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onPick(on ? "all" : c.name)}
                  className={`group flex h-full w-full flex-col rounded-[22px_22px_22px_8px] border p-5 text-left transition-colors duration-300 sm:p-7 ${
                    on
                      ? "border-sprout bg-white/[0.08]"
                      : "border-white/15 bg-white/[0.03] hover:border-sprout/50 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border text-xl transition-colors duration-300 ${
                        on
                          ? "border-sprout bg-sprout text-night"
                          : "border-white/25 text-sprout group-hover:border-sprout"
                      }`}
                    >
                      <Icon aria-hidden />
                    </span>
                    <FiArrowRight
                      aria-hidden
                      className="text-xl text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-sprout"
                    />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold leading-snug sm:text-xl">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                    {c.description}
                  </p>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ─── 04 + 05 + 06. Search & filters, listing, pagination ── */

function ListingSection({
  category,
  setCategory,
}: {
  category: CategoryFilter;
  setCategory: (c: CategoryFilter) => void;
}) {
  const [q, setQ] = useState("");
  const [year, setYear] = useState("all");
  const [sort, setSort] = useState<"latest" | "oldest">("latest");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const published = useMemo(
    () => PUBLICATIONS.filter((p) => p.status === "published"),
    [],
  );

  const years = useMemo(
    () =>
      Array.from(
        new Set(
          published.map((p) => yearOf(p.date)).filter(Boolean) as number[],
        ),
      ).sort((a, b) => b - a),
    [published],
  );

  // reset to page 1 whenever any filter changes (including the tiles above)
  useEffect(() => setPage(1), [q, year, sort, category]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = published.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (year !== "all" && String(yearOf(p.date)) !== year) return false;
      if (!term) return true;
      return [p.title, p.description, p.category]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
    // undated documents sort last
    const t = (p: Publication) => (p.date ? new Date(p.date).getTime() : 0);
    return list.sort((a, b) => (sort === "latest" ? t(b) - t(a) : t(a) - t(b)));
  }, [published, q, year, sort, category]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const from = results.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(safePage * PAGE_SIZE, results.length);
  const visible = results.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const paginated = results.length > PAGE_SIZE;

  const dirty =
    q !== "" || year !== "all" || sort !== "latest" || category !== "all";
  const clear = () => {
    setQ("");
    setYear("all");
    setSort("latest");
    setCategory("all");
  };

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    // only when the user changes page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safePage]);

  const nothingPublished = published.length === 0;

  return (
    <section
      id="publications"
      aria-label="Reports and publications"
      className="relative scroll-mt-24 bg-mist py-14 sm:py-20 lg:py-28"
    >
      <Container>
        {/* Search & filters */}
        {!nothingPublished && (
          <motion.div
            {...reveal(0.05)}
            className="rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-4 sm:rounded-[28px_28px_28px_10px] sm:p-7"
          >
            <div className="relative">
              <FiSearch
                aria-hidden
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-night/50"
              />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search reports and publications..."
                aria-label="Search reports and publications"
                className="min-h-12 w-full rounded-full border border-night/15 bg-mist py-3.5 pl-12 pr-5 text-base text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary sm:text-[15px]"
              />
            </div>

            <div
              className={`mt-4 grid gap-4 sm:grid-cols-2 ${
                years.length > 0 ? "lg:grid-cols-3" : ""
              }`}
            >
              <SelectBox
                label="Category"
                value={category}
                onChange={(v) => setCategory(v as CategoryFilter)}
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </SelectBox>

              {/* only appears once publications have dates */}
              {years.length > 0 && (
                <SelectBox
                  label="Publication year"
                  value={year}
                  onChange={setYear}
                >
                  <option value="all">All Years</option>
                  {years.map((y) => (
                    <option key={y} value={String(y)}>
                      {y}
                    </option>
                  ))}
                </SelectBox>
              )}

              <SelectBox
                label="Sort by"
                value={sort}
                onChange={(v) => setSort(v as typeof sort)}
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </SelectBox>
            </div>

            {(paginated || dirty) && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {paginated ? (
                  <p
                    aria-live="polite"
                    className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary"
                  >
                    Showing {from}–{to} of {results.length} publications
                  </p>
                ) : (
                  <span />
                )}
                {dirty && (
                  <button
                    type="button"
                    onClick={clear}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-night/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-night transition-colors hover:border-night hover:bg-night hover:text-white"
                  >
                    <FiX aria-hidden />
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}

        {/* Results */}
        <div
          ref={topRef}
          className={`scroll-mt-28 ${nothingPublished ? "" : "mt-8 sm:mt-10"}`}
        >
          <AnimatePresence mode="wait">
            {nothingPublished ? (
              <EmptyState
                key="none"
                title="No Publications Available"
                body="Reports and publications will be made available here as they are published by TOYMU."
              />
            ) : visible.length === 0 ? (
              <EmptyState
                key="nomatch"
                title="No Publications Found"
                body="No publications match your search criteria. Try changing your keyword or selected filters."
                onClear={clear}
              />
            ) : results.length === 1 ? (
              <motion.div
                key={`one-${visible[0].id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <FeaturedPublication p={visible[0]} />
              </motion.div>
            ) : (
              <motion.ul
                key={`${safePage}-${q}-${year}-${sort}-${category}`}
                role="list"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {visible.map((p) => (
                  <li key={p.id}>
                    <PublicationCard p={p} />
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination: only when more than one page */}
        {paginated && (
          <nav
            aria-label="Publication pages"
            className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:mt-12"
          >
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage(safePage - 1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-night/15 bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-night/15 sm:px-5"
            >
              <FiArrowLeft aria-hidden />
              <span className="hidden sm:inline">Previous</span>
              <span className="sr-only sm:hidden">Previous</span>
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
                      : "border border-night/15 bg-white text-night hover:border-night"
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
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-night/15 bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-night/15 sm:px-5"
            >
              <span className="hidden sm:inline">Next</span>
              <span className="sr-only sm:hidden">Next</span>
              <FiArrowRight aria-hidden />
            </button>
          </nav>
        )}
      </Container>
    </section>
  );
}

function EmptyState({
  title,
  body,
  onClear,
}: {
  title: string;
  body: string;
  onClear?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="rounded-[24px_24px_24px_8px] border border-dashed border-night/20 bg-white px-5 py-14 text-center sm:px-6 sm:py-20"
    >
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mist text-2xl text-primary">
        <FiFile aria-hidden />
      </span>
      <h3 className="mt-5 font-heading text-2xl font-bold text-night">
        {title}
      </h3>
      <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-body/80">
        {body}
      </p>
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night"
        >
          Clear Filters
        </button>
      )}
    </motion.div>
  );
}

/* ─── Publication cover (image, or a typographic "book") ─── */

function Cover({ p, className = "" }: { p: Publication; className?: string }) {
  const Icon =
    CATEGORIES.find((c) => c.name === p.category)?.icon ?? FiFileText;

  if (p.cover) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={p.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={`relative flex overflow-hidden bg-night text-white ${className}`}
    >
      {/* spine */}
      <span className="w-3 shrink-0 bg-primary sm:w-4" />
      <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-7">
        <Icon className="text-2xl text-sprout" />
        <span className="max-w-[16ch] font-heading text-[clamp(1.1rem,2.2vw,1.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white/90">
          {p.title}
        </span>
        <Icon className="absolute -bottom-6 -right-4 text-[120px] text-white/[0.07] transition-transform duration-500 group-hover:scale-110 sm:text-[150px]" />
      </div>
    </div>
  );
}

function MetaChips({ p }: { p: Publication }) {
  const items = [
    prettyDate(p.date) && {
      icon: FiCalendar,
      text: prettyDate(p.date) as string,
    },
    { icon: FiGlobe, text: p.language },
    fileFormat(p.file) && { icon: FiFile, text: fileFormat(p.file) },
    fileSize(p.sizeBytes) && {
      icon: FiFile,
      text: fileSize(p.sizeBytes) as string,
    },
  ].filter(Boolean) as { icon: IconType; text: string }[];

  return (
    <ul role="list" className="flex flex-wrap gap-2">
      {items.map(({ icon: Icon, text }, i) => (
        <li
          key={`${text}-${i}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-[11px] font-semibold text-night/80"
        >
          <Icon aria-hidden className="text-primary" />
          {text}
        </li>
      ))}
    </ul>
  );
}

function Actions({ p }: { p: Publication }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      <a
        href={p.file}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-night px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-primary"
      >
        <FiEye aria-hidden />
        View Document
      </a>
      <a
        href={p.file}
        download
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-night/20 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night"
      >
        <FiDownload aria-hidden />
        Download Document
      </a>
    </div>
  );
}

function PublicationCard({ p }: { p: Publication }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white transition-colors duration-300 hover:border-primary/50">
      <Cover p={p} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {p.category}
        </span>
        <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-night [text-wrap:balance]">
          {p.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-body/85">
          {p.description}
        </p>
        <div className="mt-4">
          <MetaChips p={p} />
        </div>
        <div className="mt-auto pt-5">
          <Actions p={p} />
        </div>
      </div>
    </article>
  );
}

/* Used when exactly one publication is showing, so the layout never looks empty */
function FeaturedPublication({ p }: { p: Publication }) {
  return (
    <article className="group grid overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white sm:rounded-[32px_32px_32px_12px] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
      <Cover
        p={p}
        className="min-h-[240px] sm:min-h-[320px] lg:min-h-[400px]"
      />
      <div className="p-6 sm:p-10 lg:p-12">
        <span className="inline-flex rounded-full border border-night/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {p.category}
        </span>
        <h3 className="mt-4 font-heading text-[clamp(1.5rem,3.4vw,2.4rem)] font-bold leading-[1.1] tracking-[-0.025em] text-night [text-wrap:balance]">
          {p.title}
        </h3>
        <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.8] text-body/90 sm:text-base">
          {p.description}
        </p>
        <div className="mt-6">
          <MetaChips p={p} />
        </div>
        <div className="mt-7">
          <Actions p={p} />
        </div>
      </div>
    </article>
  );
}

/* ─── 07. Contact ────────────────────────────────────────── */

function InquirySection() {
  return (
    <Section
      id="resource-inquiries"
      labelledBy="inquiry-heading"
      className="scroll-mt-24"
    >
      <Container>
        <motion.div
          {...reveal(0)}
          className="grid overflow-hidden rounded-[24px_24px_24px_10px] bg-primary text-white sm:rounded-[32px_32px_32px_12px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
        >
          <div className="p-6 sm:p-12 lg:p-16">
            <Eyebrow>Resource Inquiries</Eyebrow>
            <h2
              id="inquiry-heading"
              className="mt-5 font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] [text-wrap:balance]"
            >
              Looking for a Specific Report?
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.8] text-white/85 sm:text-base">
              For further information about TOYMU&apos;s reports, research,
              studies or organizational publications, please contact our office.
            </p>
            <a
              href="/contact"
              className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-sprout hover:text-night sm:mt-9 sm:w-auto"
            >
              Contact Us
              <FiArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
          <ParallaxImage
            src={IMG.volunteers}
            alt=""
            speed={25}
            className="min-h-[240px] w-full sm:min-h-[300px] lg:min-h-full"
          />
        </motion.div>
      </Container>
    </Section>
  );
}
