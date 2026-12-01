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
  FiFolder,
  FiImage,
  FiSearch,
  FiX,
} from "react-icons/fi";

import { Container } from "../../_components/ui/Container";
import { Section } from "../../_components/ui/Section";
import { PageBanner } from "../../_components/ui/PageBanner";
import { SectionHeading } from "../../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";
import {
  GALLERY_CATEGORIES,
  coverOf,
  getPublishedAlbums,
  prettyDate,
  yearOf,
  type Album,
  type GalleryCategory,
} from "@/lib/gallery";

/* ──────────────────────────────────────────────────────────
   IMAGES — replace with real TOYMU photography
   ────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  volunteers: u("photo-1559027615-cd4628902d4a"),
};

const PAGE_SIZE = 9;

/* ─── helpers ────────────────────────────────────────────── */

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

function DateLine({ iso }: { iso: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-body/60">
      <FiCalendar aria-hidden className="text-primary" />
      <time dateTime={iso}>{prettyDate(iso)}</time>
    </span>
  );
}

/* ─── PAGE ───────────────────────────────────────────────── */

const GalleryPage = () => {
  const published = useMemo(() => getPublishedAlbums(), []);

  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Gallery" },
        ]}
        lineOne="Moments From"
        lineTwo="Our Communities"
        description="Browse photo albums from TOYMU's projects, training sessions, community events and field visits across the Chittagong Hill Tracts."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Browse Albums", href: "#albums", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="gallery-hero"
      />
      <AlbumsSection published={published} />
      <InquirySection />
    </>
  );
};

export default GalleryPage;

/* ─── Albums: search, filters, folder grid, pagination ───── */

function AlbumsSection({ published }: { published: Album[] }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<"all" | GalleryCategory>("all");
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
    const t = (a: Album) => new Date(a.date).getTime();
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
      id="albums"
      aria-labelledby="albums-heading"
      className="relative scroll-mt-24 bg-mist py-14 sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Photo Albums"
          lineOne="Explore Our"
          lineTwo="Albums"
          description="Each folder holds photographs from a project, event or field activity. Open a folder to view every photo."
          id="albums-heading"
          animationKey="albums"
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
                placeholder="Search albums..."
                aria-label="Search albums"
                className="min-h-12 w-full rounded-full border border-night/15 bg-mist py-3.5 pl-12 pr-5 text-base text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary sm:text-[15px]"
              />
            </div>

            {/* category chips: swipeable on phones, wrapping from tablet up */}
            <div
              role="group"
              aria-label="Category"
              className="-mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {(["all", ...GALLERY_CATEGORIES] as const).map((c) => {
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
                title="No Albums Available"
                body="Photo albums will be published here as they become available."
              />
            ) : visible.length === 0 ? (
              <EmptyState
                key="nomatch"
                title="No Albums Found"
                body="No albums match your search criteria. Try changing your search or selected filters."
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
                  Showing {from}–{to} of {results.length} albums
                </p>
                <ul
                  role="list"
                  className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {visible.map((a) => (
                    <li key={a.slug}>
                      <FolderCard a={a} />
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
            aria-label="Album pages"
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
        <FiFolder aria-hidden />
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

/* ─── Folder card: stacked sheets behind a cover photo ───── */

function FolderCard({ a }: { a: Album }) {
  const n = a.photos.length;

  return (
    <a
      href={`/resources/gallery/${a.slug}`}
      aria-label={`Open album ${a.title}, ${n} ${n === 1 ? "photo" : "photos"}`}
      className="group relative block h-full w-full pt-3 text-left"
    >
      {/* sheets peeking out behind the folder */}
      <span
        aria-hidden
        className="absolute inset-x-6 top-0 h-6 rounded-t-[16px] bg-night/10 transition-transform duration-300 group-hover:-translate-y-1"
      />
      <span
        aria-hidden
        className="absolute inset-x-3 top-1.5 h-6 rounded-t-[18px] bg-night/20 transition-transform duration-300 group-hover:-translate-y-0.5"
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white transition-colors duration-300 group-hover:border-primary/50">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={coverOf(a)}
            alt=""
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-night px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
            {a.category}
          </span>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-sprout px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-night">
            <FiImage aria-hidden />
            {n} {n === 1 ? "Photo" : "Photos"}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <DateLine iso={a.date} />
          <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-night [text-wrap:balance]">
            {a.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-body/85">
            {a.description}
          </p>
          <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
            <FiFolder aria-hidden />
            Open Album
            <FiArrowRight
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </a>
  );
}

/* ─── Contact ────────────────────────────────────────────── */

function InquirySection() {
  return (
    <Section
      id="gallery-inquiries"
      labelledBy="inquiry-heading"
      className="scroll-mt-24"
    >
      <Container>
        <motion.div
          {...reveal(0)}
          className="grid overflow-hidden rounded-[24px_24px_24px_10px] bg-primary text-white sm:rounded-[32px_32px_32px_12px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
        >
          <div className="p-6 sm:p-12 lg:p-16">
            <Eyebrow>Photo Requests</Eyebrow>
            <h2
              id="inquiry-heading"
              className="mt-5 font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] [text-wrap:balance]"
            >
              Looking for a Specific Photo?
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.8] text-white/85 sm:text-base">
              To request high-resolution photographs or ask about using TOYMU
              images, please contact our office.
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
