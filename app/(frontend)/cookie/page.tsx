"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGlobe, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import { Container } from "../_components/ui/Container";
import { PageBanner } from "../_components/ui/PageBanner";
import { fadeUp, EASE } from "@/lib/motion";

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
};

const LAST_UPDATED = "";

const CONTACT = {
  name: "TOYMU — Head Office",
  address:
    "Utpola Bhaban, 1st Floor, Sadar Hospital Road, New Gulshan, Bandarban Municipal, Bandarban-4600, Bangladesh",
  phone: "+880 361 62897",
  email: "toymungo@yahoo.com",
  website: "www.toymu.org",
  websiteHref: "https://www.toymu.org",
};

type Block =
  | { type: "p"; text: string }
  | { type: "list"; heading?: string; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "contact" };

type PolicySection = { id: string; title: string; blocks: Block[] };

const SECTIONS: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      {
        type: "p",
        text: "This Cookie Policy explains how TOYMU uses cookies and similar technologies on its official website.",
      },
      {
        type: "p",
        text: "We are committed to respecting your privacy and providing transparent information about the technologies used to support website functionality and improve the browsing experience.",
      },
    ],
  },
  {
    id: "what-are-cookies",
    title: "What Are Cookies?",
    blocks: [
      {
        type: "p",
        text: "Cookies are small text files stored on your computer, mobile phone or other device when you visit a website.",
      },
      {
        type: "p",
        text: "They help websites remember user preferences, maintain functionality, support security and understand how visitors interact with website content.",
      },
      {
        type: "p",
        text: "Cookies may remain on your device for the duration of your browsing session or for a specified period.",
      },
    ],
  },
  {
    id: "how-we-use-cookies",
    title: "How We Use Cookies",
    blocks: [
      {
        type: "p",
        text: "TOYMU may use cookies and similar technologies for the following purposes:",
      },
      {
        type: "list",
        items: [
          "Supporting essential website functionality.",
          "Maintaining website security.",
          "Remembering language and cookie preferences.",
          "Understanding website usage and visitor interactions.",
          "Improving website performance and accessibility.",
          "Supporting integrated third-party services.",
        ],
      },
    ],
  },
  {
    id: "types-of-cookies",
    title: "Types of Cookies",
    blocks: [
      { type: "p", text: "4.1 Essential Cookies" },
      {
        type: "p",
        text: "Essential cookies support the basic functionality and security of the website. They may be used to maintain secure administrative sessions and remember cookie consent preferences.",
      },
      {
        type: "p",
        text: "Where necessary, these cookies cannot be disabled through the website's cookie preference settings.",
      },
      { type: "p", text: "4.2 Functional Cookies" },
      {
        type: "p",
        text: "Functional cookies help remember visitor preferences, such as the selected website language, to provide a more consistent browsing experience.",
      },
      { type: "p", text: "4.3 Analytics Cookies" },
      {
        type: "p",
        text: "Where analytics services are enabled, analytics cookies may help TOYMU understand how visitors interact with the website, including pages visited, browsing duration and general usage patterns.",
      },
      {
        type: "p",
        text: "This information helps improve website content, functionality and performance.",
      },
      {
        type: "p",
        text: "Non-essential analytics cookies will only be enabled with visitor consent where required.",
      },
      { type: "p", text: "4.4 Third-Party Cookies" },
      {
        type: "p",
        text: "Certain third-party services integrated into the website, such as embedded maps or analytics tools, may use their own cookies or similar technologies.",
      },
      {
        type: "p",
        text: "These services are subject to their respective privacy and cookie policies.",
      },
    ],
  },
  {
    id: "cookie-duration",
    title: "Cookie Duration",
    blocks: [
      {
        type: "p",
        text: "Cookies may be classified into two categories based on how long they remain on your device.",
      },
      {
        type: "table",
        head: ["Cookie type", "Description"],
        rows: [
          [
            "Session Cookies",
            "Temporary cookies that generally expire when your browsing session ends.",
          ],
          [
            "Persistent Cookies",
            "Cookies that remain on your device for a specified period or until manually deleted.",
          ],
        ],
      },
    ],
  },
  {
    id: "managing-your-cookie-preferences",
    title: "Managing Your Cookie Preferences",
    blocks: [
      {
        type: "p",
        text: "Visitors can manage their cookie preferences through the website's cookie settings, where available.",
      },
      {
        type: "p",
        text: "You may also configure your browser to block, restrict or delete cookies.",
      },
      {
        type: "p",
        text: "Please note that disabling certain essential cookies may affect the availability or functionality of some website features.",
      },
      {
        type: "p",
        text: "Where consent is required, you may withdraw or modify your consent at any time.",
      },
    ],
  },
  {
    id: "third-party-websites",
    title: "Third-Party Websites",
    blocks: [
      {
        type: "p",
        text: "TOYMU's website may contain links to development partners, donors, government institutions and other external organizations.",
      },
      {
        type: "p",
        text: "External websites may use their own cookies and tracking technologies. TOYMU does not control the cookie practices of these websites.",
      },
      {
        type: "p",
        text: "Visitors are encouraged to review the respective cookie and privacy policies of external websites.",
      },
    ],
  },
  {
    id: "privacy-and-personal-information",
    title: "Privacy and Personal Information",
    blocks: [
      {
        type: "p",
        text: "For more information about how TOYMU collects, uses and protects personal information, please refer to our Privacy Policy.",
      },
    ],
  },
  {
    id: "changes-to-this-cookie-policy",
    title: "Changes to This Cookie Policy",
    blocks: [
      {
        type: "p",
        text: "TOYMU may update this Cookie Policy periodically to reflect changes in website functionality, third-party services, cookie usage or applicable legal requirements.",
      },
      {
        type: "p",
        text: "The latest version will be published on this page with the updated revision date.",
      },
    ],
  },
  {
    id: "contact-information",
    title: "Contact Information",
    blocks: [
      {
        type: "p",
        text: "If you have any questions regarding this Cookie Policy or the use of cookies on our website, please contact us.",
      },
      { type: "contact" },
    ],
  },
];

const prettyDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]}
        lineOne="Transparent Cookies,"
        lineTwo="Better Experience"
        description="Learn how TOYMU uses cookies and similar technologies to support website functionality, improve your browsing experience and manage your preferences."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Read the Policy", href: "#policy", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="cookie-hero"
      />
      <CookieSectionBlock />
    </>
  );
}

function CookieSectionBlock() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="policy"
      aria-label="Cookie Policy"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label="Cookie Policy sections"
            className="min-w-0 lg:sticky lg:top-24"
          >
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              On This Page
            </p>
            <ol
              role="list"
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {SECTIONS.map((s, i) => {
                const on = active === s.id;
                return (
                  <li key={s.id} className="shrink-0 snap-start lg:shrink">
                    <a
                      href={`#${s.id}`}
                      aria-current={on ? "location" : undefined}
                      className={`flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-full border px-4 py-2.5 text-[12px] font-semibold transition-colors lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-l-2 lg:px-4 lg:py-2.5 lg:text-[13px] ${
                        on
                          ? "border-night bg-night text-white lg:border-primary lg:bg-transparent lg:text-primary"
                          : "border-night/15 bg-white text-night hover:border-primary/50 lg:border-night/10 lg:bg-transparent lg:text-body/80 lg:hover:border-night/40 lg:hover:text-night"
                      }`}
                    >
                      <span className="tabular-nums opacity-60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{s.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="min-w-0 max-w-[760px]">
            <motion.div
              {...reveal(0)}
              className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-night/10 pb-6"
            >
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                <span aria-hidden className="h-2 w-2 rotate-45 bg-primary" />
                Cookie Policy
              </p>
              {LAST_UPDATED && (
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-body/60">
                  Last updated:{" "}
                  <time dateTime={LAST_UPDATED}>
                    {prettyDate(LAST_UPDATED)}
                  </time>
                </p>
              )}
            </motion.div>

            <div className="space-y-12 sm:space-y-14">
              {SECTIONS.map((s, i) => (
                <CookieBlock key={s.id} s={s} n={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CookieBlock({ s, n }: { s: PolicySection; n: number }) {
  return (
    <section
      id={s.id}
      aria-labelledby={`${s.id}-heading`}
      className="scroll-mt-28"
    >
      <h2
        id={`${s.id}-heading`}
        className="flex items-baseline gap-4 font-heading text-[clamp(1.4rem,3vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-night [text-wrap:balance]"
      >
        <span className="shrink-0 text-primary/40 tabular-nums">
          {String(n).padStart(2, "0")}
        </span>
        {s.title}
      </h2>

      <div className="mt-5 space-y-5 text-[16px] leading-[1.9] text-body/90 sm:text-[17px]">
        {s.blocks.map((b, i) => {
          if (b.type === "p") return <p key={i}>{b.text}</p>;

          if (b.type === "list")
            return (
              <div key={i}>
                {b.heading && (
                  <h3 className="mb-3 font-heading text-lg font-bold leading-snug text-night">
                    {b.heading}
                  </h3>
                )}
                <ul role="list" className="space-y-3">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-4">
                      <span
                        aria-hidden
                        className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary"
                      />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

          if (b.type === "table")
            return (
              <div
                key={i}
                className="overflow-hidden rounded-[20px_20px_20px_6px] border border-night/10"
              >
                <table className="w-full text-left text-[14px] sm:text-[15px]">
                  <thead className="bg-mist text-[10px] uppercase tracking-[0.14em] text-primary">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} className="px-5 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-body/90">
                    {b.rows.map((row, j) => (
                      <tr
                        key={j}
                        className="border-t border-night/10 align-top"
                      >
                        {row.map((cell, k) => (
                          <td
                            key={k}
                            className={`px-5 py-4 ${
                              k === 0 ? "font-semibold text-night" : ""
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          return <ContactCard key={i} />;
        })}
      </div>
    </section>
  );
}

function ContactCard() {
  const rows = [
    { icon: FiMapPin, label: "Address", value: CONTACT.address },
    {
      icon: FiPhone,
      label: "Phone",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`,
    },
    {
      icon: FiMail,
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: FiGlobe,
      label: "Website",
      value: CONTACT.website,
      href: CONTACT.websiteHref,
      external: true,
    },
  ];

  return (
    <div className="!mt-8 rounded-[24px_24px_24px_8px] bg-night p-6 text-white sm:p-8">
      <p className="font-heading text-xl font-bold leading-snug sm:text-2xl">
        {CONTACT.name}
      </p>
      <dl className="mt-6 space-y-5">
        {rows.map(({ icon: Icon, label, value, href, external }) => (
          <div key={label} className="flex gap-4">
            <span
              aria-hidden
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-lg text-sprout"
            >
              <Icon />
            </span>
            <div className="min-w-0">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sprout">
                {label}
              </dt>
              <dd className="mt-1 break-words text-[15px] leading-relaxed text-white/85">
                {href ? (
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-sprout hover:decoration-sprout"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
