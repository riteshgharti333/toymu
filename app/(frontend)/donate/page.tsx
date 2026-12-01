"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FiArrowRight,
  FiCheckCircle,
  FiCopy,
  FiCreditCard,
  FiInfo,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSmartphone,
} from "react-icons/fi";

import { Container } from "@/app/(frontend)/_components/ui/Container";
import { PageBanner } from "@/app/(frontend)/_components/ui/PageBanner";
import { SectionHeading } from "@/app/(frontend)/_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  hands: u("photo-1593113598332-cd288d649433"),
  community: u("photo-1523240795612-9a054b0db644"),
};

/*
  PLACEHOLDER DATA — replace every value below with TOYMU's real
  bank and mobile-banking details before publishing.

  The QR code image must be generated from the real account
  (most Bangladeshi banks and bKash/Nagad apps produce a QR
  under "Receive money" / "My QR"). Save it to
  /public/images/donate-qr.png and update the path.
*/
const BANK = {
  accountName: "TOYMU",
  accountNumber: "0123456789012",
  bankName: "Sonali Bank Limited",
  branch: "Bandarban Branch",
  routingNumber: "200560123",
  swift: "BSONBDDHXXX",
  accountType: "Current Account",
};

const MOBILE = [
  {
    name: "bKash",
    number: "01700-000000",
    type: "Merchant",
  },
  {
    name: "Nagad",
    number: "01800-000000",
    type: "Merchant",
  },
  {
    name: "Rocket",
    number: "01900-000000",
    type: "Personal",
  },
];

const STEPS = [
  {
    title: "Choose a method",
    body: "Use bank transfer, mobile banking or scan the QR code below.",
  },
  {
    title: "Send your donation",
    body: "Complete the transfer using the account details provided.",
  },
  {
    title: "Share your receipt",
    body: "Email a screenshot or transaction ID to toymungo@yahoo.com so we can acknowledge your gift.",
  },
  {
    title: "Receive confirmation",
    body: "Our team will confirm receipt and, where requested, issue a donation acknowledgement.",
  },
];

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function DonatePage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Donate" }]}
        lineOne="Your Gift,"
        lineTwo="Their Future"
        description="Support TOYMU's work with Indigenous and marginalized communities across the Chittagong Hill Tracts. Every contribution helps fund education, healthcare, climate resilience and community-led development."
        image={IMG.hands}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          {
            label: "How to Donate",
            href: "#how-to-donate",
            variant: "primary",
          },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
        animationKey="donate-hero"
      />
      <IntroSection />
      <BankSection />
      <MobileSection />
      <StepsSection />
    </>
  );
}

function IntroSection() {
  return (
    <section className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-[820px] text-center">
          <motion.p
            {...reveal(0)}
            className="flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary"
          >
            <span aria-hidden className="h-2 w-2 rotate-45 bg-primary" />
            Why Give
          </motion.p>
          <motion.h2
            {...reveal(0.1)}
            className="mt-6 font-heading text-[clamp(1.9rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-night [text-wrap:balance]"
          >
            Every contribution goes directly to community-led work.
          </motion.h2>
          <motion.p
            {...reveal(0.2)}
            className="mx-auto mt-5 max-w-[56ch] text-[15px] leading-[1.85] text-body/85 sm:text-base"
          >
            TOYMU does not process online payments on this website. Donations
            are made by direct bank transfer, mobile banking or by scanning our
            official QR code. Use the details below to send your gift securely.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}

function BankSection() {
  const rows = [
    ["Account Name", BANK.accountName],
    ["Account Number", BANK.accountNumber],
    ["Bank", BANK.bankName],
    ["Branch", BANK.branch],
    ["Routing Number", BANK.routingNumber],
    ["SWIFT Code", BANK.swift],
    ["Account Type", BANK.accountType],
  ];

  return (
    <section
      id="how-to-donate"
      aria-labelledby="bank-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <motion.div {...reveal(0)}>
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              <span aria-hidden className="h-2 w-2 rotate-45 bg-primary" />
              Bank Transfer
            </p>
            <h2
              id="bank-heading"
              className="mt-5 font-heading text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-night [text-wrap:balance]"
            >
              Send a donation directly to our bank account.
            </h2>
            <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.85] text-body/85">
              Use the account details below for local or international bank
              transfers. For large or institutional gifts, please contact our
              office so we can coordinate with you.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-[16px_16px_16px_5px] border border-night/10 bg-mist p-4 text-[13px] leading-relaxed text-body/80">
              <FiInfo aria-hidden className="mt-0.5 shrink-0 text-primary" />
              <p>
                Bank details shown here are placeholders. Confirm them with
                TOYMU before making a transfer.
              </p>
            </div>
          </motion.div>

          <motion.div {...reveal(0.15)}>
            <div className="overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 bg-white">
              <div className="flex items-center gap-3 border-b border-night/10 bg-mist px-6 py-4">
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white"
                >
                  <FiCreditCard />
                </span>
                <p className="font-heading text-sm font-bold text-night">
                  {BANK.bankName}
                </p>
              </div>
              <dl className="divide-y divide-night/10">
                {rows.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                      {k}
                    </dt>
                    <dd className="break-all font-mono text-[14px] text-night sm:text-[15px]">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function MobileSection() {
  return (
    <section
      aria-labelledby="mobile-heading"
      className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Mobile Banking & QR"
          lineOne="Scan to Give"
          lineTwo="from Your Phone"
          description="Use bKash, Nagad or Rocket to send a donation, or scan the QR code with your mobile banking app. No card details are entered on this website."
          id="mobile-heading"
          animationKey="donate-mobile"
        />

        <div className="mt-12 grid items-start gap-6 sm:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
          <motion.div {...reveal(0.1)}>
            <ul role="list" className="space-y-3">
              {MOBILE.map((m) => (
                <li
                  key={m.name}
                  className="flex items-center gap-4 rounded-[20px_20px_20px_6px] border border-night/10 bg-white p-5"
                >
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-lg text-primary"
                  >
                    <FiSmartphone />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-base font-bold text-night">
                      {m.name}
                    </p>
                    <p className="mt-0.5 text-[13px] text-body/75">
                      {m.type} number
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-[14px] text-night">
                    {m.number}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] leading-relaxed text-body/70">
              After sending, please email your transaction ID to{" "}
              <a
                href="mailto:toymungo@yahoo.com"
                className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              >
                toymungo@yahoo.com
              </a>{" "}
              so we can acknowledge your donation.
            </p>
          </motion.div>

          <motion.div {...reveal(0.2)}>
            <div className="rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-6 sm:p-8">
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                <span aria-hidden className="h-2 w-2 rotate-45 bg-primary" />
                Scan to Donate
              </p>
              <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                <div className="relative aspect-square w-full max-w-[240px] shrink-0 overflow-hidden rounded-[16px_16px_16px_5px] border border-night/10 bg-mist">
                  <Image
                    src="https://qr-code.hexdocs.pm/docs/qrcode.svg"
                    alt="QR code for TOYMU donations"
                    fill
                    sizes="240px"
                    className="object-contain p-3"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-lg font-bold text-night">
                    TOYMU Official QR
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-body/80">
                    Open your bank or mobile banking app, choose{" "}
                    <span className="font-semibold text-night">
                      &quot;Scan QR&quot;
                    </span>{" "}
                    or{" "}
                    <span className="font-semibold text-night">
                      &quot;Send Money&quot;
                    </span>{" "}
                    and point your camera at the code. Confirm the recipient
                    name shows <span className="font-semibold">TOYMU</span>{" "}
                    before you approve.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function StepsSection() {
  return (
    <section
      aria-labelledby="steps-heading"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="How to Donate"
          lineOne="Four Simple"
          lineTwo="Steps"
          description="Donations are handled manually by our team. Follow the steps below so we can acknowledge your contribution quickly."
          id="steps-heading"
          animationKey="donate-steps"
        />

        <ol
          role="list"
          className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              {...reveal(0.1 + i * 0.08)}
              className="rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-6"
            >
              <span
                aria-hidden
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-white"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-base font-bold leading-snug text-night">
                {s.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-body/80">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
