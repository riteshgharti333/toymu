"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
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
  FiCheck,
  FiClock,
  FiFacebook,
  FiLinkedin,
  FiLink,
  FiUser,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import { Container } from "../../../_components/ui/Container";
import { fadeUp, EASE } from "@/lib/motion";

const NEWS_CATEGORIES = [
  "Project Updates",
  "Community Activities",
  "Events & Workshops",
  "Organizational News",
  "Partnerships",
  "Announcements",
] as const;

type NewsCategory = (typeof NEWS_CATEGORIES)[number];

type Block =
  | { type: "p"; text: string }
  | { type: "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "image"; src: string; alt?: string; caption?: string };

type Article = {
  slug: string;
  title: string;
  description: string;
  category: NewsCategory;
  date: string;
  cover: string;
  content: Block[];
  author?: string;
  project?: string;
  gallery?: { src: string; caption?: string }[];
  status: "draft" | "published";
};

const SHOW_SAMPLE_DATA = true;

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const SAMPLE_IMGS = [
  u("photo-1523240795612-9a054b0db644"),
  u("photo-1500382017468-9049fed747ef"),
  u("photo-1593113598332-cd288d649433"),
  u("photo-1542810634-71277d95dcbb"),
  u("photo-1497486751825-1233686d5d80"),
  u("photo-1559027615-cd4628902d4a"),
];

const SAMPLE_ARTICLES: Article[] = [
  {
    slug: "climate-resilient-farming-training",
    title: "Climate-Resilient Farming Training Reaches 240 Farmers",
    description:
      "TOYMU concluded a three-week training programme on climate-resilient farming practices, equipping smallholder farmers across three unions with techniques for drought-tolerant crops, soil conservation and water harvesting.",
    category: "Project Updates",
    date: "2026-11-18",
    cover: SAMPLE_IMGS[0],
    author: "Dinendra Tripura",
    project: "climate-resilience",
    status: "published",
    content: [
      {
        type: "p",
        text: "Over 240 smallholder farmers from three unions across the Chittagong Hill Tracts completed a three-week training programme on climate-resilient farming, organized by TOYMU with support from local agricultural extension officers.",
      },
      {
        type: "p",
        text: "The programme was designed in response to increasingly unpredictable rainfall patterns and prolonged dry spells that have affected hill farming communities in recent years. Participants learned practical techniques they could apply immediately on their own land.",
      },
      { type: "h2", text: "What the training covered" },
      {
        type: "p",
        text: "Sessions combined classroom instruction with hands-on field demonstrations, ensuring that participants could see techniques applied in real conditions before returning to their own plots.",
      },
      {
        type: "ul",
        items: [
          "Drought-tolerant seed varieties suited to hillside cultivation",
          "Soil conservation through contour bunding and cover cropping",
          "Small-scale water harvesting and drip irrigation methods",
          "Integrated pest management without reliance on chemical pesticides",
          "Post-harvest storage techniques to reduce crop losses",
        ],
      },

      { type: "h2", text: "Following up in the field" },
      {
        type: "p",
        text: "Follow-up visits are planned over the next six months to support farmers as they apply the techniques and to document results. Lessons from this cohort will inform the design of the next training cycle.",
      },
    ],
    gallery: [
      {
        src: SAMPLE_IMGS[0],
        caption: "Farmers gathering for the opening session of the training.",
      },
      {
        src: SAMPLE_IMGS[1],
        caption: "A field demonstration on contour planting techniques.",
      },
      {
        src: SAMPLE_IMGS[2],
        caption:
          "Participants working together on a water harvesting exercise.",
      },
      {
        src: SAMPLE_IMGS[3],
        caption: "Group discussion on crop rotation and soil health.",
      },
      {
        src: SAMPLE_IMGS[4],
        caption: "Certificates presented at the close of the programme.",
      },
    ],
  },
  {
    slug: "women-led-savings-groups-launch",
    title: "Twelve Women-Led Savings Groups Launch in Rangamati",
    description:
      "Community members came together to establish twelve new savings groups, providing women with access to micro-credit, financial literacy training and a platform for collective decision-making.",
    category: "Community Activities",
    date: "2026-11-04",
    cover: SAMPLE_IMGS[1],
    author: "Field Team",
    status: "published",
    content: [
      {
        type: "p",
        text: "Twelve new women-led savings groups were formally launched in Rangamati district this month, bringing together more than 180 women from surrounding villages.",
      },
      {
        type: "p",
        text: "Each group operates independently, with members contributing small regular savings that can then be borrowed by members for income-generating activities, education costs or household emergencies.",
      },
      { type: "h2", text: "Building financial confidence" },
      {
        type: "p",
        text: "Before the launch, members took part in a five-day financial literacy workshop covering budgeting, record-keeping, interest calculation and group governance.",
      },
      {
        type: "image",
        src: SAMPLE_IMGS[2],
        caption:
          "Members of a newly formed savings group at their first meeting.",
      },
      {
        type: "p",
        text: "TOYMU will provide ongoing mentoring for the first year, after which groups are expected to operate fully independently. Several members have already begun planning small enterprises.",
      },
    ],
  },
  {
    slug: "annual-partners-meeting-2026",
    title: "Annual Partners Meeting Charts Priorities for 2027",
    description:
      "Representatives from government departments, civil society and international partners gathered to review programme progress and agree on shared priorities for the coming year.",
    category: "Partnerships",
    date: "2026-10-22",
    cover: SAMPLE_IMGS[2],
    status: "published",
    content: [
      {
        type: "p",
        text: "TOYMU's annual partners meeting brought together more than forty representatives from government departments, civil society organizations and international development partners.",
      },
      {
        type: "p",
        text: "The two-day meeting reviewed programme achievements over the past year and identified shared priorities for 2027, with particular attention to climate adaptation, education access and women's economic participation.",
      },
      { type: "h2", text: "Shared priorities for 2027" },
      {
        type: "ol",
        items: [
          "Scaling climate-resilient agriculture across additional unions",
          "Expanding girls' education support in remote hill villages",
          "Strengthening safeguarding systems across all programme areas",
          "Deepening coordination with local government institutions",
        ],
      },
      {
        type: "p",
        text: "Partners reaffirmed their commitment to participatory approaches and to ensuring that community voices shape programme design at every stage.",
      },
    ],
  },
  {
    slug: "clean-water-systems-three-villages",
    title: "Clean Water Systems Commissioned in Three Villages",
    description:
      "New tube wells and rainwater harvesting systems now serve over 600 households, reducing time spent collecting water and improving household health outcomes.",
    category: "Project Updates",
    date: "2026-10-09",
    cover: SAMPLE_IMGS[3],
    status: "published",
    content: [
      {
        type: "p",
        text: "Three villages in the Chittagong Hill Tracts now have reliable access to safe drinking water following the commissioning of new tube wells and rainwater harvesting systems.",
      },
      {
        type: "p",
        text: "The systems were designed with community input and are managed by locally elected water committees, ensuring long-term sustainability and local ownership.",
      },
      {
        type: "p",
        text: "Household surveys conducted before the intervention identified water collection as one of the most significant time burdens for women and girls in the area.",
      },
    ],
  },
  {
    slug: "youth-leadership-workshop",
    title: "Youth Leadership Workshop Draws 85 Participants",
    description:
      "Young people from across the Hill Tracts took part in a two-day workshop on community organizing, advocacy and project planning, with participants designing their own community initiatives.",
    category: "Events & Workshops",
    date: "2026-09-27",
    cover: SAMPLE_IMGS[4],
    author: "Programme Team",
    status: "published",
    content: [
      {
        type: "p",
        text: "Eighty-five young people from across the Chittagong Hill Tracts participated in a two-day youth leadership workshop focused on community organizing, advocacy and project planning.",
      },
      { type: "h2", text: "From ideas to action plans" },
      {
        type: "p",
        text: "Working in small teams, participants developed their own community initiative proposals, which were then presented to a panel of community leaders and TOYMU staff for feedback.",
      },
      {
        type: "image",
        src: SAMPLE_IMGS[5],
        caption: "Participants presenting their community project ideas.",
      },
      {
        type: "p",
        text: "Several of the proposals — including a village clean-up campaign and a peer tutoring programme — will receive small start-up support from TOYMU to help participants put their plans into practice.",
      },
    ],
  },
  {
    slug: "annual-report-2025-published",
    title: "Annual Report 2025 Now Available",
    description:
      "TOYMU's latest annual report documents programme achievements, financial statements and lessons learned across health, education, livelihoods and environmental protection.",
    category: "Announcements",
    date: "2026-07-10",
    cover: SAMPLE_IMGS[1],
    status: "published",
    content: [
      {
        type: "p",
        text: "TOYMU's Annual Report 2025 is now available, documenting the organization's programme achievements, financial position and lessons learned over the past year.",
      },
      {
        type: "p",
        text: "The report covers work across health, education, livelihoods, environmental protection, gender equality and community governance.",
      },
      {
        type: "ul",
        items: [
          "Programme highlights across all thematic areas",
          "Audited financial statements",
          "Community impact stories from the field",
          "Lessons learned and priorities for the year ahead",
        ],
      },
      {
        type: "p",
        text: "Printed copies are available on request. Please contact our office for more information.",
      },
    ],
  },
];

const ARTICLES: Article[] = SHOW_SAMPLE_DATA ? SAMPLE_ARTICLES : [];

const prettyDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const blockText = (b: Block): string => {
  if ("items" in b) return b.items.join(" ");
  if (b.type === "image") return b.caption ?? "";
  return b.text;
};

const readingMinutes = (blocks: Block[]) => {
  const words = blocks
    .map(blockText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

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

function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6 text-[16px] leading-[1.9] text-body/90 sm:text-[17px]">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{b.text}</p>;
          case "h2":
            return (
              <h2
                key={i}
                className="!mt-12 font-heading text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-night"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                className="!mt-9 font-heading text-xl font-bold leading-snug text-night"
              >
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} role="list" className="space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-4">
                    <span
                      aria-hidden
                      className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary"
                    />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} role="list" className="space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-4">
                    <span className="mt-[0.15em] w-6 shrink-0 font-heading text-[13px] font-bold tabular-nums text-primary">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span>{it}</span>
                  </li>
                ))}
              </ol>
            );
          case "image":
            return (
              <figure key={i} className="!my-10 sm:-mx-6 lg:-mx-16">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px_22px_22px_8px] sm:aspect-[16/10] sm:rounded-[28px_28px_28px_10px]">
                  <Image
                    src={b.src}
                    alt={b.alt ?? b.caption ?? ""}
                    fill
                    sizes="(min-width: 1024px) 840px, 100vw"
                    className="object-cover"
                  />
                </div>
                {b.caption && (
                  <figcaption className="mt-3 px-1 text-[13px] leading-relaxed text-body/70">
                    {b.caption}
                  </figcaption>
                )}
              </figure>
            );
        }
      })}
    </div>
  );
}

function NewsArticleContent() {
  const { slug } = useParams<{ slug: string }>();

  const published = useMemo(
    () => ARTICLES.filter((a) => a.status === "published"),
    [],
  );
  const article = published.find((a) => a.slug === slug);

  if (!article) notFound();

  const related = published
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      a,
      score:
        (a.category === article.category ? 2 : 0) +
        (article.project && a.project === article.project ? 1 : 0),
    }))
    .sort(
      (x, y) => y.score - x.score || +new Date(y.a.date) - +new Date(x.a.date),
    )
    .slice(0, 3)
    .map((x) => x.a);

  return (
    <>
      <ArticleHeader a={article} />
      <ArticleSection a={article} />

      {related.length > 0 && <RelatedSection items={related} />}
    </>
  );
}

function ArticleHeader({ a }: { a: Article }) {
  const minutes = readingMinutes(a.content);

  return (
    <>
      <section className="relative isolate -mt-[84px] bg-night pb-36 pt-[128px] text-white sm:pb-48 sm:pt-[156px] lg:pb-56">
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
            <a
              href="/resources"
              className="transition-colors hover:text-sprout"
            >
              Resources
            </a>
            <span aria-hidden className="h-px w-4 bg-white/30" />
            <a
              href="/resources/news"
              className="transition-colors hover:text-sprout"
            >
              News &amp; Updates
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
            {a.author && (
              <li className="inline-flex items-center gap-2">
                <FiUser aria-hidden className="text-sprout" />
                {a.author}
              </li>
            )}
            <li className="inline-flex items-center gap-2">
              <FiClock aria-hidden className="text-sprout" />
              {minutes} min
            </li>
          </motion.ul>
        </Container>
      </section>

      <Container className="relative z-10 -mt-28 sm:-mt-40 lg:-mt-48">
        <motion.div {...reveal(0.1)}>
          <ParallaxImage
            src={a.cover}
            alt=""
            speed={30}
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="aspect-[4/3] w-full rounded-[24px_24px_24px_8px] shadow-[0_40px_90px_-40px_rgba(15,23,42,0.6)] sm:aspect-[16/9] sm:rounded-[32px_32px_32px_12px]"
          />
        </motion.div>
      </Container>
    </>
  );
}

function ArticleSection({ a }: { a: Article }) {
  return (
    <section
      id="article"
      aria-label={a.title}
      className="scroll-mt-24 py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mx-auto max-w-[720px]">
          <ArticleBody blocks={a.content} />
          <ShareBlock title={a.title} />
        </div>
      </Container>
    </section>
  );
}

function ShareBlock({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => setUrl(window.location.href), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  const enc = encodeURIComponent;
  const btn =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-night/20 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night hover:bg-night hover:text-white";

  return (
    <div id="share" className="mt-14 border-t border-night/10 pt-8 sm:mt-16">
      <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
        <span aria-hidden className="h-2 w-2 rotate-45 bg-primary" />
        Share This Story
      </p>
      <ul
        role="list"
        className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        <li>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} w-full`}
          >
            <FiFacebook aria-hidden />
            Facebook
          </a>
        </li>
        <li>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} w-full`}
          >
            <FiLinkedin aria-hidden />
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} w-full`}
          >
            <FaWhatsapp aria-hidden />
            WhatsApp
          </a>
        </li>
        <li>
          <button type="button" onClick={copy} className={`${btn} w-full`}>
            {copied ? <FiCheck aria-hidden /> : <FiLink aria-hidden />}
            Copy Link
          </button>
        </li>
      </ul>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

function RelatedSection({ items }: { items: Article[] }) {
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
            Related News &amp; Updates
          </motion.h2>
          <motion.p
            {...reveal(0.1)}
            className="mt-4 text-[15px] leading-[1.8] text-body/85 sm:text-base"
          >
            Explore more stories, activities and updates from TOYMU.
          </motion.p>
        </div>

        <ul
          role="list"
          className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((a, i) => (
            <motion.li key={a.slug} {...reveal(0.05 + i * 0.07)}>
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
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-body/60">
                    <FiCalendar aria-hidden className="text-primary" />
                    <time dateTime={a.date}>{prettyDate(a.date)}</time>
                  </span>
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
            </motion.li>
          ))}
        </ul>

        <motion.div {...reveal(0.1)} className="mt-10 text-center sm:mt-14">
          <a
            href="/resources/news"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night sm:w-auto"
          >
            View All News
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

export default function NewsArticlePage() {
  return (
    <Suspense
      fallback={<div className="min-h-[70vh] animate-pulse bg-mist/40" />}
    >
      <NewsArticleContent />
    </Suspense>
  );
}
