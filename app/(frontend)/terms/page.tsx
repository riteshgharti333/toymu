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
  | { type: "contact" };

type PolicySection = { id: string; title: string; blocks: Block[] };

const SECTIONS: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction",
    blocks: [
      {
        type: "p",
        text: "Welcome to the official website of TOYMU, a non-government voluntary development organization working towards sustainable and inclusive development in the Chittagong Hill Tracts of Bangladesh.",
      },
      {
        type: "p",
        text: "By accessing and using this website, you agree to these Terms of Use. If you do not agree with these terms, please discontinue using the website.",
      },
    ],
  },
  {
    id: "purpose-of-the-website",
    title: "Purpose of the Website",
    blocks: [
      {
        type: "p",
        text: "This website is intended to provide information about TOYMU's organizational activities, development programmes, projects, policies, reports, publications, news and community initiatives.",
      },
      {
        type: "p",
        text: "The information provided is primarily intended for informational, educational and awareness purposes.",
      },
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    blocks: [
      {
        type: "p",
        text: "Visitors are expected to use this website responsibly and lawfully.",
      },
      { type: "p", text: "Users must not:" },
      {
        type: "list",
        items: [
          "Use the website for unlawful, fraudulent or harmful activities.",
          "Attempt to gain unauthorized access to website systems or administrative areas.",
          "Submit false, misleading, offensive or malicious information through contact forms.",
          "Distribute malicious software or interfere with website functionality.",
          "Misrepresent their association with TOYMU.",
          "Misuse information, photographs or materials published on the website.",
        ],
      },
    ],
  },
  {
    id: "intellectual-property-rights",
    title: "Intellectual Property Rights",
    blocks: [
      {
        type: "p",
        text: "Unless otherwise stated, website content, including text, photographs, logos, graphics, reports and publications, belongs to TOYMU or its respective copyright holders.",
      },
      {
        type: "p",
        text: "Materials may be accessed for personal, educational and informational purposes, subject to any applicable restrictions.",
      },
      {
        type: "p",
        text: "Unauthorized reproduction, modification, commercial distribution or misuse of copyrighted materials is prohibited without appropriate permission, except where permitted by law.",
      },
    ],
  },
  {
    id: "reports-publications-and-resources",
    title: "Reports, Publications and Resources",
    blocks: [
      {
        type: "p",
        text: "Reports, policies, guidelines and other downloadable resources are provided for informational and reference purposes.",
      },
      {
        type: "p",
        text: "Users should acknowledge TOYMU and the respective copyright holders when referencing or reproducing materials, where such use is permitted.",
      },
      {
        type: "p",
        text: "Documents may be updated, replaced or removed to reflect organizational changes or revised information.",
      },
    ],
  },
  {
    id: "accuracy-of-information",
    title: "Accuracy of Information",
    blocks: [
      {
        type: "p",
        text: "TOYMU aims to ensure that information published on its website is accurate, relevant and up to date.",
      },
      {
        type: "p",
        text: "However, project information, statistics, reports and organizational details may change over time. TOYMU does not guarantee that all information will always be complete, current or free from errors.",
      },
      {
        type: "p",
        text: "Visitors are encouraged to contact TOYMU directly when official confirmation is required.",
      },
    ],
  },
  {
    id: "photographs-and-community-content",
    title: "Photographs and Community Content",
    blocks: [
      {
        type: "p",
        text: "Photographs, videos and stories published on this website document TOYMU's development activities, community engagement and organizational initiatives.",
      },
      {
        type: "p",
        text: "Visitors must respect the dignity, privacy and rights of individuals featured in these materials, particularly children and vulnerable communities.",
      },
      {
        type: "p",
        text: "Such materials must not be used in misleading, exploitative, discriminatory or unauthorized contexts.",
      },
    ],
  },
  {
    id: "external-links",
    title: "External Links",
    blocks: [
      {
        type: "p",
        text: "The website may contain links to development partners, donors, government institutions and other external organizations.",
      },
      {
        type: "p",
        text: "These links are provided for convenience and informational purposes. TOYMU does not control and is not responsible for the content, availability or practices of external websites.",
      },
    ],
  },
  {
    id: "privacy-and-personal-information",
    title: "Privacy and Personal Information",
    blocks: [
      {
        type: "p",
        text: "The collection and handling of personal information submitted through this website are governed by TOYMU's Privacy Policy.",
      },
      {
        type: "p",
        text: "For further information, please refer to our Privacy Policy.",
      },
    ],
  },
  {
    id: "website-availability",
    title: "Website Availability",
    blocks: [
      {
        type: "p",
        text: "TOYMU aims to maintain reliable access to its website. However, temporary interruptions may occur due to maintenance, technical issues, updates or circumstances beyond the organization's control.",
      },
      {
        type: "p",
        text: "TOYMU may modify, suspend or remove website content and functionality when necessary.",
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    blocks: [
      {
        type: "p",
        text: "To the extent permitted by applicable law, TOYMU shall not be responsible for losses or damages resulting from reliance on website information, temporary website unavailability or the use of external websites.",
      },
      {
        type: "p",
        text: "Nothing in these terms excludes liability where such exclusion is prohibited by applicable law.",
      },
    ],
  },
  {
    id: "changes-to-these-terms",
    title: "Changes to These Terms",
    blocks: [
      {
        type: "p",
        text: "TOYMU may revise these Terms of Use periodically to reflect changes in website functionality, organizational requirements or applicable laws.",
      },
      {
        type: "p",
        text: "The updated terms will be published on this page with the revised date.",
      },
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    blocks: [
      {
        type: "p",
        text: "These Terms of Use are governed by the applicable laws of Bangladesh.",
      },
    ],
  },
  {
    id: "contact-information",
    title: "Contact Information",
    blocks: [
      {
        type: "p",
        text: "For questions regarding these Terms of Use, website content or permission to use organizational materials, please contact TOYMU.",
      },
      { type: "contact" },
    ],
  },
];

// const prettyDate = (iso: string) =>
//   new Date(iso).toLocaleDateString("en-GB", {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone: "UTC",
//   });

const prettyDate = (iso: string) => {
  const months = [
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
  ];
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${months[m - 1]} ${y}`;
};

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function TermsOfUsePage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
        lineOne="Clear Terms,"
        lineTwo="Responsible Use"
        description="Please review the terms and conditions governing the access and use of TOYMU's website and its available resources."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Read the Terms", href: "#terms", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="terms-hero"
      />
      <TermsSectionBlock />
    </>
  );
}

function TermsSectionBlock() {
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
      id="terms"
      aria-label="Terms of Use"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label="Terms of Use sections"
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
                Terms of Use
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
                <TermsBlock key={s.id} s={s} n={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TermsBlock({ s, n }: { s: PolicySection; n: number }) {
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
