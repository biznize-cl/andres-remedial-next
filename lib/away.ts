/**
 * Away notice — date logic.
 *
 * Kept separate from `content.ts` so that file stays pure, owner-editable
 * content (the dates and copy live there; only the comparison lives here).
 *
 * Runs identically on the server and in the browser, which matters: the server
 * answer is baked into statically prerendered pages at build time, and the
 * client re-checks it after hydration so the notice can expire without a
 * redeploy. See `components/AwayNotice.tsx`.
 */

import { awayNotice } from "@/lib/content";

/** The clinic is in Mornington, Victoria. */
const CLINIC_TZ = "Australia/Melbourne";

/**
 * Today's date in the clinic's timezone, as "YYYY-MM-DD".
 *
 * The "en-CA" locale formats dates ISO-style, and ISO dates sort correctly as
 * plain strings, so the comparison below needs no date library at all.
 *
 * The timezone matters: a visitor in London late on 22 September is already on
 * the 23rd in Mornington, and should see Andres as back.
 */
function clinicToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CLINIC_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * True while the break is on: from the first day away, up to but not including
 * the first day back.
 */
export function isAway(now?: Date): boolean {
  const today = clinicToday(now);
  return today >= awayNotice.from && today < awayNotice.until;
}
