// lib/dates.ts
import { cacheLife } from "next/cache";

/** Deterministic "today" for prerender. Cached for the max window. */
export async function getTodayISO(): Promise<string> {
  "use cache";
  cacheLife("max");
  //   return new Date().toISOString().slice(0, 10); // "2026-12-02"
  return "2026-12-02"; // "2026-12-02"
}

/** Deterministic current year for copyright footers, etc. */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  //   return new Date().getFullYear();
  return 2026;
}

/** Format a fixed ISO date string. Pure — safe on server or client. */
// export function prettyDate(
//   iso: string,
//   locale = "en-GB",
//   timeZone = "UTC",
// ): string {
//   return new Date(iso).toLocaleDateString(locale, {
//     day: "numeric",
//     month: "long",
//     year: "numeric",
//     timeZone,
//   });
// }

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

export function yearOf(iso: string): number | undefined {
  const y = Number(iso.slice(0, 4));
  return Number.isNaN(y) ? undefined : y;
}
