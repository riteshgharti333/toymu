"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import type { IconType } from "react-icons";

import { Container } from "../_components/ui/Container";
import { Section } from "../_components/ui/Section";
import { PageBanner } from "../_components/ui/PageBanner";
import { SectionHeading } from "../_components/ui/SectionHeading";
import { fadeUp, EASE } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   IMAGES — replace with real TOYMU photography
   ────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMG = {
  community: u("photo-1523240795612-9a054b0db644"),
  landscape: u("photo-1464822759023-fed622ff2c3b", 2000),
};

/* ─── CONTACT DETAILS ────────────────────────────────────────
   ⚠ No real contact details were provided. Fill in CONTACT
     below with the approved TOYMU information. Any field left
     as "" is hidden automatically (card, link and map).
   ⚠ SHOW_SAMPLE_DATA is a DEV-ONLY switch that fills obvious
     placeholders so you can preview the layout. Keep it `false`
     in production.
   ⚠ The form posts to CONTACT_ENDPOINT. Create that API route
     (or point it at your email / CMS service) before launch.
   ⚠ MAP_EMBED_URL: paste the "Embed a map" src URL from Google
     Maps. Leave "" to hide the map section.
   ────────────────────────────────────────────────────────── */

const SHOW_SAMPLE_DATA = true;

const CONTACT = SHOW_SAMPLE_DATA
  ? {
      address: "TOYMU Office, Bandarban, Chittagong Hill Tracts, Bangladesh",
      phone: "+880 1XXX-XXXXXX",
      email: "info@example.org",
      hours: "Sunday – Thursday, 9:00 AM – 5:00 PM",
    }
  : { address: "", phone: "", email: "", hours: "" };

const MAP_EMBED_URL = "";
const CONTACT_ENDPOINT = "/api/contact";

const TOPICS = [
  "General inquiry",
  "Partnerships",
  "Reports & publications",
  "Projects & programmes",
  "Media",
  "Other",
] as const;

const reveal = (delay = 0) => ({
  ...fadeUp,
  transition: { duration: 0.7, ease: EASE, delay },
});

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

/* ─── PAGE ───────────────────────────────────────────────── */

const ContactPage = () => {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        lineOne="Get in Touch"
        lineTwo="With TOYMU"
        description="Questions about our work, a partnership idea or a request for a report? Write to us and our team will respond."
        image={IMG.community}
        location="Chittagong Hill Tracts, Bangladesh"
        actions={[
          { label: "Send a Message", href: "#message", variant: "primary" },
          { label: "Our Projects", href: "/projects", variant: "ghost" },
        ]}
        animationKey="contact-hero"
      />
      <DetailsSection />
      <MessageSection />
      {MAP_EMBED_URL && <MapSection />}
    </>
  );
};

export default ContactPage;

/* ─── 02. Contact details ────────────────────────────────── */

function DetailsSection() {
  const items = [
    CONTACT.address && {
      icon: FiMapPin,
      label: "Visit Us",
      value: CONTACT.address,
      href: undefined as string | undefined,
    },
    CONTACT.phone && {
      icon: FiPhone,
      label: "Call Us",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`,
    },
    CONTACT.email && {
      icon: FiMail,
      label: "Email Us",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    CONTACT.hours && {
      icon: FiClock,
      label: "Office Hours",
      value: CONTACT.hours,
      href: undefined as string | undefined,
    },
  ].filter(Boolean) as {
    icon: IconType;
    label: string;
    value: string;
    href?: string;
  }[];

  if (items.length === 0) return null;

  return (
    <Section id="details" labelledBy="details-heading" className="scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Contact Details"
          lineOne="Reach Our"
          lineTwo="Office"
          description="Choose the way that suits you best. We are happy to hear from communities, partners, donors and anyone interested in our work."
          id="details-heading"
          animationKey="contact-details"
        />

        <ul
          role="list"
          className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map(({ icon: Icon, label, value, href }, i) => {
            const body = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-night/15 text-xl text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <Icon aria-hidden />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-night">
                  {label}
                </h3>
                <p className="mt-2 break-words text-[14px] leading-relaxed text-body/85">
                  {value}
                </p>
              </>
            );
            const cls =
              "group flex h-full flex-col rounded-[22px_22px_22px_8px] border border-night/10 bg-white p-6 transition-colors duration-300 hover:border-primary/50 sm:p-7";
            return (
              <motion.li key={label} {...reveal(0.05 + i * 0.07)}>
                {href ? (
                  <a href={href} className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

/* ─── 03. Message form + side panel ──────────────────────── */

type Values = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  company: string; // honeypot — real people never fill this
};

const EMPTY: Values = {
  name: "",
  email: "",
  phone: "",
  topic: TOPICS[0],
  message: "",
  company: "",
};

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = "Please enter a valid email address, like name@example.com.";
  if (!v.message.trim()) e.message = "Please write your message.";
  else if (v.message.trim().length < 10)
    e.message = "Please write at least 10 characters.";
  return e;
};

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary"
      >
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-start gap-1.5 text-[13px] leading-snug text-red-700"
        >
          <FiAlertCircle aria-hidden className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (invalid: boolean) =>
  `min-h-12 w-full rounded-full border bg-mist py-3 px-5 text-base text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary sm:text-[15px] ${
    invalid ? "border-red-600" : "border-night/15"
  }`;

function MessageSection() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (k in errors) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const errs = validate(v);
    setErrors(errs);
    const first = (["name", "email", "message"] as const).find((k) => errs[k]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    // honeypot filled → pretend success, send nothing
    if (v.company) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          email: v.email.trim(),
          phone: v.phone.trim(),
          topic: v.topic,
          message: v.message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setV(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="message"
      aria-labelledby="message-heading"
      className="relative scroll-mt-24 bg-mist py-14 sm:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="Send a Message"
          lineOne="Tell Us How"
          lineTwo="We Can Help"
          description="Fill in the form and we will send your message to the right person on our team."
          id="message-heading"
          animationKey="contact-message"
        />

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
          {/* form card */}
          <motion.div
            {...reveal(0.05)}
            className="rounded-[24px_24px_24px_8px] border border-night/10 bg-white p-5 sm:rounded-[32px_32px_32px_12px] sm:p-9"
          >
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  role="status"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="py-10 text-center sm:py-16"
                >
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sprout text-2xl text-night">
                    <FiCheck aria-hidden />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-night">
                    Message Sent
                  </h3>
                  <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-body/80">
                    Thank you for contacting TOYMU. We have received your
                    message and will reply by email.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-night/20 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-night transition-colors hover:border-night hover:bg-night hover:text-white"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <div className="sm:col-span-1">
                    <Field
                      id="contact-name"
                      label="Full name"
                      required
                      error={errors.name}
                    >
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={v.name}
                        onChange={(e) => set("name", e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        placeholder="Your name"
                        className={inputCls(!!errors.name)}
                      />
                    </Field>
                  </div>

                  <div className="sm:col-span-1">
                    <Field
                      id="contact-email"
                      label="Email address"
                      required
                      error={errors.email}
                    >
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={v.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        placeholder="name@example.com"
                        className={inputCls(!!errors.email)}
                      />
                    </Field>
                  </div>

                  <div className="sm:col-span-1">
                    <Field id="contact-phone" label="Phone (optional)">
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={v.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="+880"
                        className={inputCls(false)}
                      />
                    </Field>
                  </div>

                  <div className="sm:col-span-1">
                    <Field id="contact-topic" label="Topic">
                      <div className="relative">
                        <select
                          id="contact-topic"
                          value={v.topic}
                          onChange={(e) => set("topic", e.target.value)}
                          className={`${inputCls(false)} appearance-none pr-11`}
                        >
                          {TOPICS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <FiChevronDown
                          aria-hidden
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-night/50"
                        />
                      </div>
                    </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <Field
                      id="contact-message"
                      label="Your message"
                      required
                      error={errors.message}
                    >
                      <textarea
                        id="contact-message"
                        rows={6}
                        value={v.message}
                        onChange={(e) => set("message", e.target.value)}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        placeholder="How can we help?"
                        className={`w-full resize-y rounded-[22px_22px_22px_8px] border bg-mist px-5 py-4 text-base leading-relaxed text-night outline-none transition-colors placeholder:text-night/40 focus:border-primary sm:text-[15px] ${
                          errors.message ? "border-red-600" : "border-night/15"
                        }`}
                      />
                    </Field>
                  </div>

                  {/* honeypot: hidden from people and assistive tech */}
                  <div
                    aria-hidden
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  >
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={v.company}
                      onChange={(e) => set("company", e.target.value)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    {status === "error" && (
                      <p
                        role="alert"
                        className="mb-4 flex items-start gap-2 rounded-[16px_16px_16px_5px] border border-red-200 bg-red-50 p-4 text-[14px] leading-snug text-red-800"
                      >
                        <FiAlertCircle
                          aria-hidden
                          className="mt-0.5 shrink-0"
                        />
                        We could not send your message. Please try again, or
                        contact us directly by phone or email.
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-night disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {status === "sending" ? "Sending…" : "Send Message"}
                      <FiSend
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* side panel */}
          <motion.aside
            {...reveal(0.15)}
            aria-label="More ways to explore TOYMU"
            className="relative isolate overflow-hidden rounded-[24px_24px_24px_8px] bg-night p-6 text-white sm:rounded-[32px_32px_32px_12px] sm:p-9 lg:p-10"
          >
            <ParallaxImage
              src={IMG.landscape}
              alt=""
              speed={30}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="absolute inset-0 -z-10 h-full w-full opacity-30"
            />
            <Eyebrow>Before You Write</Eyebrow>
            <h3 className="mt-5 font-heading text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.025em] [text-wrap:balance]">
              Your answer may already be here
            </h3>
            <p className="mt-4 text-[15px] leading-[1.8] text-white/80">
              Explore our work, recent stories and photo albums while you wait
              for our reply.
            </p>

            <ul role="list" className="mt-8 border-t border-white/15">
              {[
                { label: "Our Projects", href: "/projects" },
                { label: "News & Updates", href: "/resources/news" },
                { label: "Photo Gallery", href: "/resources/gallery" },
              ].map((l) => (
                <li key={l.href} className="border-b border-white/15">
                  <a
                    href={l.href}
                    className="group flex min-h-14 items-center justify-between gap-4 py-4 font-heading text-lg font-bold transition-colors hover:text-sprout"
                  >
                    {l.label}
                    <FiArrowRight
                      aria-hidden
                      className="text-xl text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-sprout"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}

/* ─── 04. Map (only when MAP_EMBED_URL is set) ───────────── */

function MapSection() {
  return (
    <Section id="map" labelledBy="map-heading" className="scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Find Us"
          lineOne="Our"
          lineTwo="Location"
          id="map-heading"
          animationKey="contact-map"
        />
        <motion.div
          {...reveal(0.1)}
          className="mt-10 overflow-hidden rounded-[24px_24px_24px_8px] border border-night/10 sm:mt-14 sm:rounded-[32px_32px_32px_12px]"
        >
          <iframe
            src={MAP_EMBED_URL}
            title="Map showing the TOYMU office location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block aspect-[4/3] w-full sm:aspect-[16/7]"
          />
        </motion.div>
      </Container>
    </Section>
  );
}
