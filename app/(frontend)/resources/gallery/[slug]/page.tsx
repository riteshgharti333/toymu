"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiFolder,
  FiImage,
  FiX,
} from "react-icons/fi";

import { Container } from "../../../_components/ui/Container";
import { fadeUp, EASE } from "@/lib/motion";
import {
  coverOf,
  getAlbum,
  getPublishedAlbums,
  prettyDate,
  type Album,
  type Photo,
} from "@/lib/gallery";

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

/* ─── PAGE ───────────────────────────────────────────────── */

function GalleryAlbumContent() {
  const { slug } = useParams<{ slug: string }>();

  const album = useMemo(() => getAlbum(slug), [slug]);
  if (!album) notFound();

  const related = getPublishedAlbums()
    .filter((a) => a.slug !== album.slug)
    .map((a) => ({ a, score: a.category === album.category ? 2 : 0 }))
    .sort(
      (x, y) => y.score - x.score || +new Date(y.a.date) - +new Date(x.a.date),
    )
    .slice(0, 3)
    .map((x) => x.a);

  return (
    <>
      <AlbumHeader a={album} />
      <PhotosSection a={album} />
      {related.length > 0 && <RelatedSection items={related} />}
    </>
  );
}

/* ─── Header ─────────────────────────────────────────────── */

function AlbumHeader({ a }: { a: Album }) {
  const n = a.photos.length;

  return (
    <section className="relative isolate -mt-[84px] bg-night pb-14 pt-[128px] text-white sm:pb-20 sm:pt-[156px] lg:pb-24">
      <Container>
        <motion.nav
          {...reveal(0)}
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55"
        >
          <a href="/" className="transition-colors hover:text-sprout">
            Home
          </a>
          <span aria-hidden className="h-px w-4 bg-white/30" />
          <a href="/resources" className="transition-colors hover:text-sprout">
            Resources
          </a>
          <span aria-hidden className="h-px w-4 bg-white/30" />
          <a
            href="/resources/gallery"
            className="transition-colors hover:text-sprout"
          >
            Gallery
          </a>
          <span aria-hidden className="h-px w-4 bg-white/30" />
          <span className="max-w-[46ch] truncate text-sprout">{a.title}</span>
        </motion.nav>

        <motion.span
          {...reveal(0.05)}
          className="inline-flex rounded-full bg-sprout px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-night"
        >
          {a.category}
        </motion.span>

        <motion.h1
          {...reveal(0.12)}
          className="mt-5 max-w-[22ch] font-heading text-[clamp(1.9rem,5.2vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.035em] [text-wrap:balance] sm:max-w-[26ch]"
        >
          {a.title}
        </motion.h1>

        <motion.ul
          {...reveal(0.2)}
          role="list"
          className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/75"
        >
          <li className="inline-flex items-center gap-2">
            <FiCalendar aria-hidden className="text-sprout" />
            <time dateTime={a.date}>{prettyDate(a.date)}</time>
          </li>
          <li className="inline-flex items-center gap-2">
            <FiImage aria-hidden className="text-sprout" />
            {n} {n === 1 ? "photo" : "photos"}
          </li>
        </motion.ul>

        <motion.p
          {...reveal(0.28)}
          className="mt-6 max-w-[58ch] text-[15px] leading-[1.8] text-white/75 sm:text-base"
        >
          {a.description}
        </motion.p>
      </Container>
    </section>
  );
}

/* ─── Photos grid + lightbox ─────────────────────────────── */

function PhotosSection({ a }: { a: Album }) {
  const [active, setActive] = useState<number | null>(null);
  const n = a.photos.length;

  return (
    <section
      id="photos"
      aria-label={`${a.title} photos`}
      className="scroll-mt-24 py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <ul
          role="list"
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {a.photos.map((p, i) => (
            <motion.li
              key={`${p.src}-${i}`}
              {...reveal(Math.min(i, 5) * 0.05)}
              className={i === 0 ? "col-span-2 lg:row-span-2" : "col-span-1"}
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-haspopup="dialog"
                aria-label={`View photo ${i + 1} of ${n}${
                  p.caption ? `: ${p.caption}` : ""
                }`}
                className={`group relative block w-full overflow-hidden rounded-[22px_22px_22px_8px] ${
                  i === 0
                    ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={p.src}
                  alt={p.alt ?? p.caption ?? `${a.title}, photo ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes={
                    i === 0
                      ? "(min-width: 1024px) 66vw, 100vw"
                      : "(min-width: 1024px) 33vw, 50vw"
                  }
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
              </button>
            </motion.li>
          ))}
        </ul>

        <div className="mt-10 sm:mt-14">
          <a
            href="/resources/gallery"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-night/20 px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night hover:bg-night hover:text-white sm:w-auto"
          >
            <FiArrowLeft
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Gallery
          </a>
        </div>
      </Container>

      <AnimatePresence>
        {active !== null && (
          <Lightbox
            photos={a.photos}
            index={active}
            title={a.title}
            onClose={() => setActive(null)}
            onChange={setActive}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function Lightbox({
  photos,
  index,
  title,
  onClose,
  onChange,
}: {
  photos: Photo[];
  index: number;
  title: string;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const n = photos.length;
  const p = photos[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  // lock page scroll + move focus into the dialog
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // keyboard: Esc closes, arrows navigate
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onChange((index + 1) % n);
      else if (e.key === "ArrowLeft") onChange((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onChange, onClose]);

  const nav =
    "inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-night/60 text-xl text-white backdrop-blur-sm transition-colors hover:border-sprout hover:text-sprout";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, photo ${index + 1} of ${n}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="fixed inset-0 z-[100] flex flex-col bg-night/95"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <p
          aria-live="polite"
          className="text-[12px] font-semibold uppercase tracking-[0.14em] text-sprout"
        >
          {index + 1} / {n}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className={nav}
        >
          <FiX aria-hidden />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <Image
          key={`${p.src}-${index}`}
          src={p.src}
          alt={p.alt ?? p.caption ?? `${title}, photo ${index + 1}`}
          fill
          sizes="100vw"
          className="object-contain"
        />
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChange((index - 1 + n) % n)}
              aria-label="Previous photo"
              className={`${nav} absolute left-3 top-1/2 -translate-y-1/2 sm:left-6`}
            >
              <FiArrowLeft aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => onChange((index + 1) % n)}
              aria-label="Next photo"
              className={`${nav} absolute right-3 top-1/2 -translate-y-1/2 sm:right-6`}
            >
              <FiArrowRight aria-hidden />
            </button>
          </>
        )}
      </div>

      <div className="min-h-[64px] px-4 py-4 text-center sm:px-8">
        {p.caption && (
          <p className="mx-auto max-w-[70ch] text-[14px] leading-relaxed text-white/80">
            {p.caption}
          </p>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Related albums ─────────────────────────────────────── */

function RelatedSection({ items }: { items: Album[] }) {
  return (
    <section
      id="related"
      aria-labelledby="related-heading"
      className="scroll-mt-24 bg-mist py-14 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="max-w-[640px]">
          <motion.h2
            {...reveal(0)}
            id="related-heading"
            className="font-heading text-[clamp(1.9rem,4.5vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-night [text-wrap:balance]"
          >
            More Albums
          </motion.h2>
          <motion.p
            {...reveal(0.1)}
            className="mt-4 text-[15px] leading-[1.8] text-body/85 sm:text-base"
          >
            Explore more photographs from TOYMU&apos;s work.
          </motion.p>
        </div>

        <ul
          role="list"
          className="mt-10 grid gap-x-5 gap-y-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((a, i) => {
            const n = a.photos.length;
            return (
              <motion.li key={a.slug} {...reveal(0.05 + i * 0.07)}>
                <a
                  href={`/resources/gallery/${a.slug}`}
                  aria-label={`Open album ${a.title}, ${n} ${
                    n === 1 ? "photo" : "photos"
                  }`}
                  className="group relative block h-full pt-3"
                >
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
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-body/60">
                        <FiCalendar aria-hidden className="text-primary" />
                        <time dateTime={a.date}>{prettyDate(a.date)}</time>
                      </span>
                      <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-night [text-wrap:balance]">
                        {a.title}
                      </h3>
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
              </motion.li>
            );
          })}
        </ul>

        <motion.div {...reveal(0.1)} className="mt-10 text-center sm:mt-14">
          <a
            href="/resources/gallery"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night sm:w-auto"
          >
            View All Albums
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

export default function GalleryAlbumPage() {
  return (
    <Suspense
      fallback={<div className="min-h-[70vh] animate-pulse bg-mist/40" />}
    >
      <GalleryAlbumContent />
    </Suspense>
  );
}
