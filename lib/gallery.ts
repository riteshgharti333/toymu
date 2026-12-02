/* ──────────────────────────────────────────────────────────
   GALLERY DATA — shared by /gallery and /gallery/[slug]
   In production this comes from the admin CMS. Only "published"
   albums with at least one photo are shown.

   CMS fields: title, slug (auto), description, category, date
   (required), cover (optional — defaults to the first photo),
   photos (required, each with optional caption), status.

   ⚠ Sample albums use placeholder stock photography.
   ⚠ SHOW_SAMPLE_DATA is a DEV-ONLY switch. Keep it `false` in
     production.
   ────────────────────────────────────────────────────────── */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  field: u("photo-1500382017468-9049fed747ef"),
  hands: u("photo-1593113598332-cd288d649433"),
  together: u("photo-1542810634-71277d95dcbb"),
  education: u("photo-1497486751825-1233686d5d80"),
  volunteers: u("photo-1559027615-cd4628902d4a"),
  kids: u("photo-1488521787991-ed7bbaae773c"),
  forest: u("photo-1441974231531-c6227db76b6e"),
  mountain: u("photo-1506905925346-21bda4d32df4"),
  nature: u("photo-1469571486292-0ba58a3f068b"),
  landscape: u("photo-1464822759023-fed622ff2c3b"),
};

export const GALLERY_CATEGORIES = [
  "Project Activities",
  "Community Events",
  "Training & Workshops",
  "Field Visits",
  "Organizational",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export type Photo = { src: string; alt?: string; caption?: string };

export type Album = {
  slug: string;
  title: string;
  description: string;
  category: GalleryCategory;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  cover?: string;
  photos: Photo[];
  status: "draft" | "published";
};

const SHOW_SAMPLE_DATA = true;

const POOL = [
  IMG.community,
  IMG.field,
  IMG.hands,
  IMG.together,
  IMG.education,
  IMG.volunteers,
  IMG.kids,
  IMG.forest,
  IMG.mountain,
  IMG.nature,
  IMG.landscape,
];

/** builds `n` sample photos starting at an offset in the pool */
const sample = (start: number, n: number): Photo[] =>
  Array.from({ length: n }, (_, i) => ({
    src: POOL[(start + i) % POOL.length],
  }));

const SAMPLE_ALBUMS: Album[] = [
  {
    slug: "climate-resilient-farming-training",
    title: "Climate-Resilient Farming Training",
    description:
      "Field demonstrations and classroom sessions from the three-week training for smallholder farmers.",
    category: "Training & Workshops",
    date: "2026-11-18",
    photos: sample(1, 9),
    status: "published",
  },
  {
    slug: "women-led-savings-groups",
    title: "Women-Led Savings Groups Launch",
    description:
      "Members of twelve new savings groups at their first meetings in Rangamati.",
    category: "Community Events",
    date: "2026-11-04",
    photos: sample(3, 6),
    status: "published",
  },
  {
    slug: "annual-partners-meeting-2026",
    title: "Annual Partners Meeting 2026",
    description:
      "Representatives from government, civil society and development partners reviewing the year.",
    category: "Organizational",
    date: "2026-10-22",
    photos: sample(5, 5),
    status: "published",
  },
  {
    slug: "clean-water-systems",
    title: "Clean Water Systems Commissioned",
    description:
      "New tube wells and rainwater harvesting systems handed over to village water committees.",
    category: "Project Activities",
    date: "2026-10-09",
    photos: sample(7, 7),
    status: "published",
  },
  {
    slug: "youth-leadership-workshop",
    title: "Youth Leadership Workshop",
    description:
      "Two days of community organizing, advocacy and project planning with 85 young participants.",
    category: "Training & Workshops",
    date: "2026-09-27",
    photos: sample(0, 8),
    status: "published",
  },
  {
    slug: "hill-village-field-visit",
    title: "Hill Village Field Visit",
    description:
      "A monitoring visit to remote project villages in Bandarban and Thanchi.",
    category: "Field Visits",
    date: "2026-09-05",
    photos: sample(8, 6),
    status: "published",
  },
  {
    slug: "school-supplies-distribution",
    title: "School Supplies Distribution",
    description:
      "Learning materials, uniforms and stationery delivered to eight primary schools.",
    category: "Project Activities",
    date: "2026-08-15",
    photos: sample(4, 5),
    status: "published",
  },
  {
    slug: "forest-restoration-drive",
    title: "Forest Restoration Drive",
    description:
      "Volunteers planting native saplings across degraded hillsides.",
    category: "Community Events",
    date: "2026-06-21",
    photos: sample(7, 9),
    status: "published",
  },
  {
    slug: "mobile-health-camp",
    title: "Mobile Health Camp",
    description:
      "Free check-ups and maternal care consultations in hard-to-reach villages.",
    category: "Field Visits",
    date: "2025-12-12",
    photos: sample(2, 6),
    status: "published",
  },
  {
    slug: "staff-orientation-2025",
    title: "Staff Orientation 2025",
    description:
      "Orientation on organizational policies and safeguarding for new staff and volunteers.",
    category: "Organizational",
    date: "2025-03-08",
    photos: sample(6, 4),
    status: "published",
  },
];

export const ALBUMS: Album[] = SHOW_SAMPLE_DATA ? SAMPLE_ALBUMS : [];

// export const prettyDate = (iso: string) =>
//   new Date(iso).toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//     timeZone: "UTC",
//   });

// lib/dates.ts
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function prettyDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

// export function yearOf(iso: string): number | undefined {
//   const y = Number(iso.slice(0, 4));
//   return Number.isNaN(y) ? undefined : y;
// }

export const yearOf = (iso: string) => new Date(iso).getUTCFullYear();

export const coverOf = (a: Album) => a.cover ?? a.photos[0]?.src ?? POOL[0];

export const getPublishedAlbums = () =>
  ALBUMS.filter((a) => a.status === "published" && a.photos.length > 0);

export const getAlbum = (slug: string) =>
  getPublishedAlbums().find((a) => a.slug === slug);
