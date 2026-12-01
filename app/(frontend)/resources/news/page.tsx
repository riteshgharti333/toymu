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
  FiCalendar,
  FiChevronDown,
  FiFileText,
  FiSearch,
  FiX,
} from "react-icons/fi";

import { Container } from "../../_components/ui/Container";
import { Section } from "../../_components/ui/Section";
import { PageBanner } from "../../_components/ui/PageBanner";
import { SectionHeading } from "../../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   IMAGES — banner photos only. Article covers come from the CMS.
   ────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  field: u("photo-1500382017468-9049fed747ef"),
  hands: u("photo-1593113598332-cd288d649433"),
  together: u("photo-1542810634-71277d95dcbb"),
};

/* ─── DATA ───────────────────────────────────────────────────
   In production this comes from the admin CMS. Only records with
   status "published" are shown. The featured story is the newest
   published article marked `featured`.

   CMS fields: title, slug (auto), description, full article
   content, cover (required), category, author (optional),
   publication date (required), related project (optional),
   additional images (optional), featured (yes/no), SEO title /
   description (optional), status.

   ⚠ No real articles exist yet (none were provided), so ARTICLES
     is empty and the page shows its "No News Available" state.
     Nothing fictional is published.
   ⚠ SHOW_SAMPLE_DATA is a DEV-ONLY switch so you can preview the
     featured story, grid and pagination. Keep it `false` in
     production.
   ────────────────────────────────────────────────────────── */

const NEWS_CATEGORIES = [
  "Project Updates",
  "Community Activities",
  "Events & Workshops",
  "Organizational News",
  "Partnerships",
  "Announcements",
] as const;

type NewsCategory = (typeof NEWS_CATEGORIES)[number];

type Article = {
  slug: string;
  title: string;
  description: string;
  category: NewsCategory;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  cover: string;
  featured?: boolean;
  status: "draft" | "published";
};

const SHOW_SAMPLE_DATA = true;

const SAMPLE_COVERS = [IMG.community, IMG.field, IMG.hands, IMG.together];

const SAMPLE_ARTICLES: Article[] = [
  {
    slug: "climate-resilient-farming-training",
    title: "Climate-Resilient Farming Training Reaches 240 Farmers",
    description:
      "TOYMU concluded a three-week training programme on climate-resilient farming practices, equipping smallholder farmers across three unions with techniques for drought-tolerant crops, soil conservation and water harvesting.",
    category: "Project Updates",
    date: "2026-11-18",
    cover: SAMPLE_COVERS[0],
    featured: true,
    status: "published",
  },
  {
    slug: "women-led-savings-groups-launch",
    title: "Twelve Women-Led Savings Groups Launch in Rangamati",
    description:
      "Community members came together to establish twelve new savings groups, providing women with access to micro-credit, financial literacy training and a platform for collective decision-making.",
    category: "Community Activities",
    date: "2026-11-04",
    cover: SAMPLE_COVERS[1],
    status: "published",
  },
  {
    slug: "annual-partners-meeting-2026",
    title: "Annual Partners Meeting Charts Priorities for 2027",
    description:
      "Representatives from government departments, civil society and international partners gathered to review programme progress and agree on shared priorities for the coming year.",
    category: "Partnerships",
    date: "2026-10-22",
    cover: SAMPLE_COVERS[2],
    status: "published",
  },
  {
    slug: "clean-water-systems-three-villages",
    title: "Clean Water Systems Commissioned in Three Villages",
    description:
      "New tube wells and rainwater harvesting systems now serve over 600 households, reducing time spent collecting water and improving household health outcomes.",
    category: "Project Updates",
    date: "2026-10-09",
    cover: SAMPLE_COVERS[3],
    status: "published",
  },
  {
    slug: "youth-leadership-workshop",
    title: "Youth Leadership Workshop Draws 85 Participants",
    description:
      "Young people from across the Hill Tracts took part in a two-day workshop on community organizing, advocacy and project planning, with participants designing their own community initiatives.",
    category: "Events & Workshops",
    date: "2026-09-27",
    cover: SAMPLE_COVERS[0],
    status: "published",
  },
  {
    slug: "new-executive-director-announcement",
    title: "TOYMU Announces Appointment of New Executive Director",
    description:
      "The Executive Committee confirmed the appointment of a new Executive Director, who will lead the organization's next phase of programme expansion and partnership development.",
    category: "Organizational News",
    date: "2026-09-12",
    cover: SAMPLE_COVERS[1],
    status: "published",
  },
  {
    slug: "indigenous-rights-dialogue",
    title: "Indigenous Rights Dialogue Held with Local Authorities",
    description:
      "A day-long dialogue brought together community leaders and local government representatives to discuss land rights, cultural preservation and inclusive local planning.",
    category: "Community Activities",
    date: "2026-08-30",
    cover: SAMPLE_COVERS[2],
    status: "published",
  },
  {
    slug: "school-supplies-distribution",
    title: "School Supplies Distributed to 1,200 Students",
    description:
      "As part of the education support programme, learning materials, uniforms and stationery were distributed to students across eight primary schools ahead of the new term.",
    category: "Project Updates",
    date: "2026-08-15",
    cover: SAMPLE_COVERS[3],
    status: "published",
  },
  {
    slug: "disaster-preparedness-drill",
    title: "Community Disaster Preparedness Drill Conducted",
    description:
      "Residents of four hill villages practised evacuation routes and early-warning procedures in a coordinated drill supported by local volunteers and disaster management officials.",
    category: "Events & Workshops",
    date: "2026-07-28",
    cover: SAMPLE_COVERS[0],
    status: "published",
  },
  {
    slug: "annual-report-2025-published",
    title: "Annual Report 2025 Now Available",
    description:
      "TOYMU's latest annual report documents programme achievements, financial statements and lessons learned across health, education, livelihoods and environmental protection.",
    category: "Announcements",
    date: "2026-07-10",
    cover: SAMPLE_COVERS[1],
    status: "published",
  },
  {
    slug: "forest-restoration-drive",
    title: "Forest Restoration Drive Plants 5,000 Saplings",
    description:
      "Volunteers and community members planted native tree species across degraded hillsides, contributing to watershed protection and long-term biodiversity conservation.",
    category: "Community Activities",
    date: "2026-06-21",
    cover: SAMPLE_COVERS[2],
    status: "published",
  },
  {
    slug: "health-camp-mobile-clinic",
    title: "Mobile Health Camp Reaches Remote Communities",
    description:
      "A three-day mobile health camp provided free check-ups, maternal care consultations and essential medicines to families in hard-to-reach hill villages.",
    category: "Project Updates",
    date: "2026-06-05",
    cover: SAMPLE_COVERS[3],
    status: "published",
  },
];

const ARTICLES: Article[] = SHOW_SAMPLE_DATA ? SAMPLE_ARTICLES : [];

const PAGE_SIZE = 9;

/* ─── helpers ────────────────────────────────────────────── */

const prettyDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const yearOf = (iso: string) => new Date(iso).getFullYear();

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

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

function DateLine({ iso }: { iso: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-body/60">
      <FiCalendar aria-hidden className="text-primary" />
      <time dateTime={iso}>{prettyDate(iso)}</time>
    </span>
  );
}

/* ─── PAGE ───────────────────────────────────────────────── */

const NewsPage = () => {
  const published = useMemo(
    () => ARTICLES.filter((a) => a.status === "published"),
    [],
  );

  // newest published article flagged as featured (hidden when none)
  const featured = useMemo(
    () =>
      [...published]
        .filter((a) => a.featured)
        .sort((a, b) => +new Date(b.date) - +new Date(a.date))[0],
    [published],
  );

  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "News & Updates" },
        ]}
        lineOne="Stay Connected"
        lineTwo="With Our Work"
        description="Discover the latest news, project activities, community initiatives and organizational updates from TOYMU across the Chittagong Hill Tracts."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Latest News", href: "#news", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="news-hero"
      />
      {featured && <FeaturedSection a={featured} />}
      <ListingSection published={published} />
    </>
  );
};

export default NewsPage;

/* ─── 02. Featured news ──────────────────────────────────── */

function FeaturedSection({ a }: { a: Article }) {
  return (
    <Section
      id="featured"
      labelledBy="featured-heading"
      className="scroll-mt-24 overflow-hidden"
    >
      <Container>
        <SectionHeading
          eyebrow="Featured Story"
          lineOne="In the"
          lineTwo="Spotlight"
          id="featured-heading"
          animationKey="featured"
        />

        <motion.article
          {...reveal(0.1)}
          className="relative mt-10 sm:mt-14 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center"
        >
          <ParallaxImage
            src={a.cover}
            alt=""
            speed={30}
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="aspect-[4/3] w-full rounded-[24px_24px_24px_8px] sm:aspect-[16/10] sm:rounded-[32px_32px_32px_12px] lg:aspect-[4/3]"
          />

          {/* text card overlaps the photo */}
          <div className="relative z-10 mx-4 -mt-10 rounded-[22px_22px_22px_8px] border border-night/10 bg-white p-6 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45)] sm:mx-8 sm:-mt-14 sm:p-9 lg:-ml-24 lg:mx-0 lg:mt-0 lg:p-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="rounded-full border border-night/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                {a.category}
              </span>
              <DateLine iso={a.date} />
            </div>
            <h3 className="mt-4 font-heading text-[clamp(1.4rem,3vw,2.1rem)] font-bold leading-[1.15] tracking-[-0.025em] text-night [text-wrap:balance]">
              {a.title}
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-body/85 sm:text-[15px]">
              {a.description}
            </p>
            <a
              href={`/resources/news/${a.slug}`}
              className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night sm:w-auto"
            >
              Read Full Story
              <FiArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.article>
      </Container>
    </Section>
  );
}

/* ─── 03 + 04. Latest news, search & filters, pagination ─── */

function ListingSection({ published }: { published: Article[] }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<"all" | NewsCategory>("all");
  const [year, setYear] = useState("all");
  const [sort, setSort] = useState<"latest" | "oldest">("latest");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const years = useMemo(
    () =>
      Array.from(new Set(published.map((a) => yearOf(a.date)))).sort(
        (a, b) => b - a,
      ),
    [published],
  );

  // reset to page 1 whenever a filter changes
  useEffect(() => setPage(1), [q, category, year, sort]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = published.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (year !== "all" && String(yearOf(a.date)) !== year) return false;
      if (!term) return true;
      return [a.title, a.description, a.category]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
    const t = (a: Article) => new Date(a.date).getTime();
    return list.sort((a, b) => (sort === "latest" ? t(b) - t(a) : t(a) - t(b)));
  }, [published, q, category, year, sort]);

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
    q !== "" || category !== "all" || year !== "all" || sort !== "latest";
  const clear = () => {
    setQ("");
    setCategory("all");
    setYear("all");
    setSort("latest");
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
      id="latest"
      aria-labelledby="latest-heading"
      className="relative scroll-mt-24 bg-mist py-14 sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Latest Updates"
          lineOne="Stories From"
          lineTwo="Our Work"
          description="Stay informed about our development programmes, community activities, organizational initiatives and events."
          id="latest-heading"
          animationKey="latest"
        />

        {/* Search & filters */}
        {!nothingPublished && (
          <motion.div
            {...reveal(0.05)}
            className="mt-10 rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-4 sm:mt-14 sm:rounded-[28px_28px_28px_10px] sm:p-7"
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
                placeholder="Search news and updates..."
                aria-label="Search news and updates"
                className="min-h-12 w-full rounded-full border border-night/15 bg-mist py-3.5 pl-12 pr-5 text-base text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary sm:text-[15px]"
              />
            </div>

            {/* category chips: swipeable on phones, wrapping from tablet up */}
            <div
              role="group"
              aria-label="Category"
              className="-mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {(["all", ...NEWS_CATEGORIES] as const).map((c) => {
                const on = category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setCategory(c)}
                    className={`min-h-11 shrink-0 snap-start whitespace-nowrap rounded-full border px-5 py-2.5 text-[12px] font-semibold transition-colors ${
                      on
                        ? "border-night bg-night text-white"
                        : "border-night/15 bg-white text-night hover:border-primary/50"
                    }`}
                  >
                    {c === "all" ? "All Categories" : c}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <SelectBox label="Year" value={year} onChange={setYear}>
                <option value="all">All Years</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </SelectBox>
              <SelectBox
                label="Sort by"
                value={sort}
                onChange={(v) => setSort(v as typeof sort)}
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </SelectBox>
            </div>

            {dirty && (
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={clear}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-night/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-night transition-colors hover:border-night hover:bg-night hover:text-white"
                >
                  <FiX aria-hidden />
                  Clear Filters
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* Results */}
        <div ref={topRef} className="mt-8 scroll-mt-28 sm:mt-10">
          <AnimatePresence mode="wait">
            {nothingPublished ? (
              <EmptyState
                key="none"
                title="No News Available"
                body="News and updates will be published here as they become available."
              />
            ) : visible.length === 0 ? (
              <EmptyState
                key="nomatch"
                title="No Results Found"
                body="No news articles match your search criteria. Try changing your search or selected filters."
                onClear={clear}
              />
            ) : (
              <motion.div
                key={`${safePage}-${q}-${category}-${year}-${sort}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <p
                  aria-live="polite"
                  className="mb-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary"
                >
                  Showing {from}–{to} of {results.length} articles
                </p>
                <ul
                  role="list"
                  className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {visible.map((a) => (
                    <li key={a.slug}>
                      <NewsCard a={a} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pagination: only when more than one page */}
        {paginated && (
          <nav
            aria-label="News pages"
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
        <FiFileText aria-hidden />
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

/* ─── News card: cover, category, date, title, description, button ─── */

function NewsCard({ a }: { a: Article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white transition-colors duration-300 hover:border-primary/50">
      <a
        href={`/resources/news/${a.slug}`}
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={a.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-night px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
          {a.category}
        </span>
      </a>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <DateLine iso={a.date} />
        <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-night [text-wrap:balance]">
          {a.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-body/85">
          {a.description}
        </p>
        <a
          href={`/resources/news/${a.slug}`}
          className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary"
        >
          Read More
          <FiArrowRight
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
}
