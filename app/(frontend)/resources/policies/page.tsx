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
  FiArrowRight,
  FiDollarSign,
  FiDownload,
  FiEye,
  FiGlobe,
  FiLayers,
  FiSearch,
  FiShield,
  FiUserCheck,
  FiUsers,
  FiX,
} from "react-icons/fi";
import type { IconType } from "react-icons";

import { Container } from "../../_components/ui/Container";
import { Section } from "../../_components/ui/Section";
import { PageBanner } from "../../_components/ui/PageBanner";
import { SectionHeading } from "../../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  landscape: u("photo-1464822759023-fed622ff2c3b", 2000),
  mountain: u("photo-1506905925346-21bda4d32df4", 2000),
  education: u("photo-1497486751825-1233686d5d80"),
  together: u("photo-1542810634-71277d95dcbb"),
  hands: u("photo-1593113598332-cd288d649433"),
  volunteers: u("photo-1559027615-cd4628902d4a"),
};

type Category =
  | "Governance & Administration"
  | "Human Resources"
  | "Financial Management & Ethics"
  | "Protection & Safeguarding"
  | "Gender Equality"
  | "Environment";

type Policy = {
  order: number;
  title: string;
  category: Category;
  description: string;
  status: "draft" | "published";
  pdf?: string;
  effective?: string;
  updated?: string;
};

const CATEGORIES: { name: Category; icon: IconType }[] = [
  { name: "Governance & Administration", icon: FiLayers },
  { name: "Human Resources", icon: FiUsers },
  { name: "Financial Management & Ethics", icon: FiDollarSign },
  { name: "Protection & Safeguarding", icon: FiShield },
  { name: "Gender Equality", icon: FiUserCheck },
  { name: "Environment", icon: FiGlobe },
];

const POLICIES: Policy[] = [
  {
    order: 1,
    title: "Organizational Constitution",
    category: "Governance & Administration",
    description:
      "Defines TOYMU's vision, mission, objectives and governance structure, providing the foundation for organizational management and decision-making.",
    status: "published",
  },
  {
    order: 2,
    title: "Administrative Policy",
    category: "Governance & Administration",
    description:
      "Provides guidelines for office administration, procurement and asset management to support effective organizational operations.",
    status: "published",
  },
  {
    order: 3,
    title: "Human Resource Policy",
    category: "Human Resources",
    description:
      "Regulates staff recruitment, management, professional development and employee benefits.",
    status: "published",
  },
  {
    order: 4,
    title: "Gender Policy",
    category: "Gender Equality",
    description:
      "Promotes gender equality, women's empowerment and equal opportunities within the organization and its development programmes.",
    status: "published",
  },
  {
    order: 5,
    title: "Child Protection Policy",
    category: "Protection & Safeguarding",
    description:
      "Establishes measures to protect children from abuse, exploitation and neglect.",
    status: "published",
  },
  {
    order: 6,
    title: "Financial Management Policy",
    category: "Financial Management & Ethics",
    description:
      "Ensures transparency and accountability in budgeting, accounting, financial reporting and auditing, in accordance with applicable statutory and donor requirements.",
    status: "published",
  },
  {
    order: 7,
    title: "Anti-Corruption Policy",
    category: "Financial Management & Ethics",
    description:
      "Establishes measures to prevent fraud, bribery and corruption within organizational operations.",
    status: "published",
  },
  {
    order: 8,
    title: "Human Trafficking Prevention Policy",
    category: "Protection & Safeguarding",
    description:
      "Promotes awareness, prevention and protection against human trafficking.",
    status: "published",
  },
  {
    order: 9,
    title: "Conflict of Interest Policy",
    category: "Financial Management & Ethics",
    description:
      "Ensures that personal interests do not improperly influence organizational decisions and responsibilities.",
    status: "published",
  },
  {
    order: 10,
    title: "Service Rules and Guidelines",
    category: "Human Resources",
    description:
      "Defines staff responsibilities, professional conduct and employment conditions within the organization.",
    status: "published",
  },
  {
    order: 11,
    title: "Combating Trafficking in Persons Policy",
    category: "Protection & Safeguarding",
    description:
      "Provides measures to prevent trafficking in persons and protect vulnerable individuals and communities.",
    status: "published",
  },
  {
    order: 12,
    title: "Safeguarding Policy",
    category: "Protection & Safeguarding",
    description:
      "Protects staff, volunteers and programme participants from abuse, exploitation, harassment and harm.",
    status: "published",
  },
  {
    order: 13,
    title: "Environmental Safeguarding Policy",
    category: "Environment",
    description:
      "Promotes environmental sustainability and biodiversity conservation while preventing environmental harm through responsible programme implementation.",
    status: "published",
  },
  {
    order: 14,
    title: "Prevention of Sexual Exploitation and Abuse (PSEA) Policy",
    category: "Protection & Safeguarding",
    description:
      "Establishes zero tolerance for sexual exploitation and abuse and provides for safe reporting and response mechanisms.",
    status: "published",
  },
];

const IMPLEMENTATION = [
  {
    title: "Orientation & Awareness",
    body: "Familiarizing staff, volunteers and relevant stakeholders with organizational policies and responsibilities.",
  },
  {
    title: "Policy Implementation",
    body: "Applying organizational policies and guidelines across administrative and programme activities.",
  },
  {
    title: "Monitoring & Compliance",
    body: "Monitoring adherence to established policies and identifying areas requiring improvement.",
  },
  {
    title: "Periodic Review",
    body: "Reviewing organizational policies to maintain their relevance and effectiveness.",
  },
];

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

function Counter({ to, duration = 1.8 }: { to: number; duration?: number }) {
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

  return <span ref={ref}>{val}</span>;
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

const PoliciesPage = () => {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Policies & Guidelines" },
        ]}
        lineOne="Committed to Transparency"
        lineTwo="and Accountability"
        description="TOYMU's organizational policies and guidelines provide a framework for ethical conduct, effective management, safeguarding and accountable implementation of development programmes."
        image={IMG.hands}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Explore Policies", href: "#policies", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="policies-hero"
      />
      <OverviewSection />
      <PoliciesSection />
      <ImplementationSection />
      <InquirySection />
    </>
  );
};

export default PoliciesPage;

function OverviewSection() {
  const published = useMemo(
    () => POLICIES.filter((p) => p.status === "published"),
    [],
  );
  const categoryCount = useMemo(
    () => new Set(published.map((p) => p.category)).size,
    [published],
  );

  return (
    <Section
      id="overview"
      labelledBy="overview-heading"
      className="scroll-mt-24 overflow-hidden"
    >
      <Container>
        <div className="grid items-center gap-12 sm:gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          <motion.div
            {...reveal(0.1)}
            className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-none"
          >
            <ParallaxImage
              src={IMG.community}
              alt="TOYMU staff and community members working together"
              speed={30}
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[32px]"
            />
            <div className="absolute -bottom-5 left-1/2 flex w-[92%] -translate-x-1/2 divide-x divide-night/10 overflow-hidden rounded-[20px_20px_20px_6px] border border-night/10 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.45)] sm:-bottom-6 sm:w-[88%]">
              <div className="flex-1 p-4 sm:p-5">
                <span className="block font-heading text-2xl font-bold leading-none text-night sm:text-3xl">
                  <Counter to={published.length} />
                </span>
                <span className="mt-2 block text-[9px] font-semibold uppercase leading-tight tracking-[0.14em] text-primary sm:text-[10px] sm:tracking-[0.16em]">
                  Policies &amp; Guidelines
                </span>
              </div>
              <div className="flex-1 p-4 sm:p-5">
                <span className="block font-heading text-2xl font-bold leading-none text-night sm:text-3xl">
                  <Counter to={categoryCount} />
                </span>
                <span className="mt-2 block text-[9px] font-semibold uppercase leading-tight tracking-[0.14em] text-primary sm:text-[10px] sm:tracking-[0.16em]">
                  Categories
                </span>
              </div>
            </div>
          </motion.div>

          <div className="pt-8 lg:pt-0">
            <SectionHeading
              eyebrow="Our Governance Framework"
              lineOne="Ensuring Responsible and"
              lineTwo="Accountable Operations"
              id="overview-heading"
              animationKey="policies-overview"
            />
            <motion.div {...reveal(0.2)} className="mt-8 space-y-4">
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                TOYMU has developed and adopted various organizational policies
                and guidelines to ensure transparency, accountability, ethical
                conduct, effective management and quality programme
                implementation.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                These policies guide organizational governance, staff
                management, financial administration, safeguarding and gender
                equality. They establish standards for responsible
                decision-making, professional conduct and the protection of
                staff, volunteers and programme participants.
              </p>
              <p className="text-[15px] leading-[1.85] text-body/90 sm:text-base">
                Through these policies, TOYMU promotes consistency in its
                organizational operations and accountability to its communities,
                development partners and other stakeholders.
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function PoliciesSection() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<"all" | Category>("all");

  const published = useMemo(
    () =>
      POLICIES.filter((p) => p.status === "published").sort(
        (a, b) => a.order - b.order,
      ),
    [],
  );

  const counts = useMemo(() => {
    const m = new Map<Category, number>();
    published.forEach((p) => m.set(p.category, (m.get(p.category) ?? 0) + 1));
    return m;
  }, [published]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return published.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!term) return true;
      return [p.title, p.description, p.category]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [published, q, category]);

  const dirty = q !== "" || category !== "all";
  const clear = () => {
    setQ("");
    setCategory("all");
  };

  return (
    <section
      id="policies"
      aria-labelledby="policies-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-mist py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Organizational Policies"
          lineOne="Our Policies"
          lineTwo="and Guidelines"
          description="Explore the policies and guidelines that govern TOYMU's organizational management, administrative practices, financial operations and development activities."
          id="policies-heading"
          animationKey="policies"
        />

        <div className="mt-10 grid items-start gap-6 sm:mt-12 lg:mt-16 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
          <aside className="min-w-0 lg:sticky lg:top-24">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              Categories
            </p>
            <div
              role="group"
              aria-label="Policy categories"
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-3 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
            >
              {[
                {
                  name: "all" as const,
                  label: "All Categories",
                  icon: FiLayers,
                  n: published.length,
                },
                ...CATEGORIES.map((c) => ({
                  name: c.name,
                  label: c.name,
                  icon: c.icon,
                  n: counts.get(c.name) ?? 0,
                })),
              ].map((c) => {
                const on = category === c.name;
                const Icon = c.icon;
                return (
                  <button
                    key={c.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setCategory(c.name)}
                    className={`group flex shrink-0 snap-start items-center gap-2.5 rounded-full border px-4 py-2.5 text-left text-[12px] font-semibold transition-colors sm:gap-3 sm:py-3 sm:text-[13px] lg:rounded-[16px_16px_16px_5px] lg:py-3.5 ${
                      on
                        ? "border-night bg-night text-white"
                        : "border-night/10 bg-white text-night hover:border-primary/50"
                    }`}
                  >
                    <Icon
                      aria-hidden
                      className={`shrink-0 text-[15px] sm:text-base ${
                        on ? "text-sprout" : "text-primary"
                      }`}
                    />
                    <span className="whitespace-nowrap leading-snug lg:flex-1 lg:whitespace-normal">
                      {c.label}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                        on ? "bg-white/15 text-sprout" : "bg-mist text-primary"
                      }`}
                    >
                      {c.n}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="relative">
              <FiSearch
                aria-hidden
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-night/50 sm:left-5"
              />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search policies and guidelines..."
                aria-label="Search policies and guidelines"
                className="w-full rounded-full border border-night/15 bg-white py-3.5 pl-11 pr-4 text-[14px] text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary sm:py-4 sm:pl-12 sm:pr-5 sm:text-[15px]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p
                aria-live="polite"
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary sm:text-[12px]"
              >
                Showing {results.length} of {published.length} policies
              </p>
              {dirty && (
                <button
                  type="button"
                  onClick={clear}
                  className="inline-flex items-center gap-2 rounded-full border border-night/20 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-night transition-colors hover:border-night hover:bg-night hover:text-white sm:px-4 sm:py-2 sm:text-[11px]"
                >
                  <FiX aria-hidden />
                  Clear Filters
                </button>
              )}
            </div>

            <div className="mt-5 sm:mt-6">
              <AnimatePresence mode="wait">
                {results.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="rounded-[24px_24px_24px_8px] border border-dashed border-night/20 bg-white px-5 py-12 text-center sm:rounded-[28px_28px_28px_10px] sm:px-6 sm:py-16"
                  >
                    <h3 className="font-heading text-xl font-bold text-night sm:text-2xl">
                      No Policies Found
                    </h3>
                    <p className="mx-auto mt-3 max-w-[46ch] text-[14px] leading-relaxed text-body/80 sm:text-[15px]">
                      No policies match your search criteria. Try a different
                      keyword or select another category.
                    </p>
                    <button
                      type="button"
                      onClick={clear}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night sm:mt-7 sm:px-7 sm:py-3.5 sm:text-[13px]"
                    >
                      Clear Filters
                    </button>
                  </motion.div>
                ) : (
                  <motion.ol
                    key={`${category}-${q}`}
                    role="list"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white sm:rounded-[28px_28px_28px_10px]"
                  >
                    {results.map((p, i) => (
                      <PolicyRow key={p.order} p={p} first={i === 0} />
                    ))}
                  </motion.ol>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PolicyRow({ p, first }: { p: Policy; first: boolean }) {
  const Icon = CATEGORIES.find((c) => c.name === p.category)?.icon ?? FiLayers;

  return (
    <li
      className={`group p-5 transition-colors duration-300 hover:bg-mist sm:p-8 ${
        first ? "" : "border-t border-night/10"
      }`}
    >
      <div className="flex gap-3 sm:gap-6 lg:gap-8">
        <span className="shrink-0 font-heading text-[clamp(1.4rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.04em] text-primary/20 transition-colors duration-300 group-hover:text-primary">
          {String(p.order).padStart(2, "0")}
        </span>

        <div className="min-w-0 flex-1">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-night/10 px-2.5 py-1 text-[9px] font-semibold uppercase leading-tight tracking-[0.12em] text-primary sm:gap-2 sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
            <Icon aria-hidden className="shrink-0" />
            <span className="min-w-0 truncate">{p.category}</span>
          </span>
          <h3 className="mt-2.5 break-words font-heading text-base font-bold leading-snug text-night sm:mt-3 sm:text-xl">
            {p.title}
          </h3>
          <p className="mt-2 break-words text-[13px] leading-relaxed text-body/85 sm:text-[14px]">
            {p.description}
          </p>
          {(p.effective || p.updated) && (
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-body/60 sm:text-[11px]">
              {p.effective && <span>Effective {p.effective}</span>}
              {p.updated && <span>Updated {p.updated}</span>}
            </p>
          )}

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {p.pdf ? (
              <>
                <a
                  href={p.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-night px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-primary sm:px-5 sm:text-[11px]"
                >
                  <FiEye aria-hidden />
                  View Document
                </a>
                <a
                  href={p.pdf}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-night/20 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night sm:px-5 sm:text-[11px]"
                >
                  <FiDownload aria-hidden />
                  Download PDF
                </a>
              </>
            ) : (
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-night/20 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-primary hover:text-primary sm:px-5 sm:text-[11px]"
              >
                Request Document
                <FiArrowRight aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function ImplementationSection() {
  return (
    <section
      id="implementation"
      aria-labelledby="implementation-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-night py-16 text-white sm:py-20 lg:py-28"
    >
      <ParallaxImage
        src={IMG.landscape}
        alt=""
        speed={50}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full opacity-25"
      />
      <Container>
        <SectionHeading
          eyebrow="Policy Implementation"
          lineOne="Putting Our Policies"
          lineTwo="Into Practice"
          description="TOYMU ensures that staff, volunteers and relevant stakeholders are aware of and comply with its organizational policies through orientation, implementation, monitoring and periodic review. These processes support effective policy implementation, responsible organizational management and quality delivery of development programmes."
          theme="sprout"
          id="implementation-heading"
          animationKey="implementation"
        />

        <ol
          role="list"
          className="relative mt-12 grid gap-8 sm:mt-16 sm:gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-6"
        >
          <span
            aria-hidden
            className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-sprout/60 via-white/20 to-white/5 lg:block"
          />
          <span
            aria-hidden
            className="absolute bottom-0 left-[23px] top-0 w-px bg-gradient-to-b from-sprout/60 via-white/20 to-white/5 sm:left-[27px] lg:hidden"
          />

          {IMPLEMENTATION.map((s, i) => (
            <motion.li
              key={s.title}
              {...reveal(0.1 + i * 0.1)}
              className="relative pl-[68px] sm:pl-[76px] lg:pl-0 lg:pt-[84px]"
            >
              <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-sprout bg-night font-heading text-base font-bold text-sprout sm:h-14 sm:w-14 sm:text-lg">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading text-lg font-bold leading-snug sm:text-xl">
                {s.title}
              </h3>
              <p className="mt-2 max-w-[34ch] text-[13px] leading-relaxed text-white/75 sm:mt-3 sm:text-[14px]">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function InquirySection() {
  return (
    <Section
      id="policy-inquiries"
      labelledBy="inquiry-heading"
      className="scroll-mt-24"
    >
      <Container>
        <motion.div
          {...reveal(0)}
          className="grid overflow-hidden rounded-[24px_24px_24px_8px] bg-primary text-white sm:rounded-[32px_32px_32px_12px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        >
          <ParallaxImage
            src={IMG.volunteers}
            alt="TOYMU team members ready to help with policy inquiries"
            speed={25}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="min-h-[220px] w-full sm:min-h-[280px] lg:min-h-full"
          />
          <div className="p-6 sm:p-10 lg:p-16">
            <Eyebrow>Policy Inquiries</Eyebrow>
            <h2
              id="inquiry-heading"
              className="mt-4 font-heading text-[clamp(1.6rem,4vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:mt-5"
            >
              Need More Information?
            </h2>
            <p className="mt-4 max-w-[52ch] text-[14px] leading-[1.8] text-white/85 sm:mt-5 sm:text-base">
              For further information about TOYMU&apos;s organizational
              policies, guidelines or access to specific documents, please
              contact our office.
            </p>
            <a
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-sprout hover:text-night sm:mt-9 sm:px-7 sm:py-3.5 sm:text-[13px]"
            >
              Contact Us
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
