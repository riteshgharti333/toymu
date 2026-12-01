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
        text: "TOYMU respects your privacy and is committed to protecting the personal information you share with us.",
      },
      {
        type: "p",
        text: "This Privacy Policy explains how we collect, use, store and protect information when you visit our website, access our resources or communicate with us through our online services.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    blocks: [
      {
        type: "p",
        text: "We may collect the following information when you interact with our website.",
      },
      {
        type: "list",
        heading: "Personal information",
        items: [
          "Full name",
          "Email address",
          "Phone number",
          "Organization name, where applicable",
          "Messages and inquiries submitted through our website",
        ],
      },
      {
        type: "list",
        heading: "Technical information",
        items: [
          "IP address",
          "Browser and device information",
          "Website pages visited",
          "Date and time of access",
          "Cookies and similar technologies, where applicable",
        ],
      },
      {
        type: "p",
        text: "The information collected depends on the website features you use and the technical services enabled.",
      },
    ],
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    blocks: [
      {
        type: "p",
        text: "TOYMU may use collected information for the following purposes:",
      },
      {
        type: "list",
        items: [
          "Responding to inquiries and messages.",
          "Communicating with individuals, organizations and potential development partners.",
          "Operating, maintaining and improving the website.",
          "Understanding website usage and performance.",
          "Maintaining website security and preventing unauthorized access.",
          "Complying with applicable legal and regulatory obligations.",
        ],
      },
    ],
  },
  {
    id: "information-sharing",
    title: "Information Sharing and Disclosure",
    blocks: [
      {
        type: "p",
        text: "TOYMU does not sell or rent personal information to third parties.",
      },
      {
        type: "p",
        text: "Information may be shared with authorized service providers where necessary to operate the website, respond to inquiries or comply with applicable legal requirements.",
      },
      {
        type: "p",
        text: "Access to personal information should be limited to individuals and service providers who require it for legitimate organizational or operational purposes.",
      },
    ],
  },
  {
    id: "cookies-and-analytics",
    title: "Cookies and Website Analytics",
    blocks: [
      {
        type: "p",
        text: "Our website may use cookies and similar technologies to support essential functionality, remember user preferences and understand website usage.",
      },
      {
        type: "p",
        text: "Where analytics services are enabled, they may collect technical and usage information to help improve website performance and accessibility.",
      },
      {
        type: "p",
        text: "Visitors can manage or disable cookies through their browser settings. Disabling certain cookies may affect website functionality.",
      },
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Services and External Links",
    blocks: [
      {
        type: "p",
        text: "Our website may use third-party services for website hosting, data storage, email communication, analytics and embedded maps.",
      },
      {
        type: "p",
        text: "The website may also contain links to development partners, donors, government institutions and other external organizations.",
      },
      {
        type: "p",
        text: "TOYMU is not responsible for the privacy practices or content of external websites. Visitors are encouraged to review the privacy policies of those websites before sharing personal information.",
      },
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    blocks: [
      {
        type: "p",
        text: "TOYMU takes reasonable technical and organizational measures to protect personal information against unauthorized access, disclosure, alteration, misuse and loss.",
      },
      {
        type: "p",
        text: "However, no method of electronic transmission or storage can guarantee absolute security.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    blocks: [
      {
        type: "p",
        text: "Personal information is retained only for as long as reasonably necessary to fulfil the purposes for which it was collected, support legitimate organizational operations or comply with applicable legal obligations.",
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    blocks: [
      {
        type: "p",
        text: "TOYMU recognizes the importance of protecting children and respecting their privacy.",
      },
      {
        type: "p",
        text: "The website is not intended to knowingly collect personal information directly from children without appropriate authorization or consent.",
      },
      {
        type: "p",
        text: "Photographs, stories and information involving children should be published in accordance with TOYMU’s Child Protection and Safeguarding Policies, with appropriate permissions and safeguards.",
      },
    ],
  },
  {
    id: "your-privacy-rights",
    title: "Your Privacy Rights",
    blocks: [
      {
        type: "p",
        text: "Subject to applicable laws, individuals may request access to their personal information, correction of inaccurate information or deletion of information where appropriate.",
      },
      {
        type: "p",
        text: "Privacy-related requests may be submitted using the contact information provided below.",
      },
    ],
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to This Privacy Policy",
    blocks: [
      {
        type: "p",
        text: "TOYMU may update this Privacy Policy periodically to reflect changes in website functionality, organizational practices or applicable legal requirements.",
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
        text: "If you have any questions, concerns or requests regarding this Privacy Policy or the handling of your personal information, please contact us.",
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        lineOne="Your Privacy,"
        lineTwo="Our Responsibility"
        description="Learn how TOYMU collects, uses, manages and protects personal information when you visit and interact with our website."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Read the Policy", href: "#policy", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="privacy-hero"
      />
      <PolicySectionBlock />
    </>
  );
}

function PolicySectionBlock() {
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
      aria-label="Privacy Policy"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <nav
            aria-label="Privacy Policy sections"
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
                Privacy Policy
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
                <PolicyBlock key={s.id} s={s} n={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PolicyBlock({ s, n }: { s: PolicySection; n: number }) {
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
