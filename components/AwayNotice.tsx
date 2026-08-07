"use client";

import { useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import { awayNotice, site } from "@/lib/content";
import { isAway } from "@/lib/away";

/**
 * Away notice — the two surfaces that tell visitors Andres is on leave:
 * a slim strip in the header, and a card above the booking calendar.
 *
 * WHY THIS IS A CLIENT COMPONENT
 * ------------------------------
 * /about and /services fetch nothing, so Next.js prerenders them at build
 * time. A server-only date check would bake "away" into that HTML and the
 * notice would never come down without a redeploy.
 *
 * useSyncExternalStore is built for exactly this split: it renders the server
 * snapshot (the build-time answer) during hydration so the markup matches,
 * then swaps to the client snapshot (the visitor's real clock) straight after.
 * The notice therefore expires on the day, on every route, with no redeploy.
 */

/** The dates are fixed for the session, so there is nothing to subscribe to. */
const subscribe = () => () => {};

function useIsAway(initiallyAway: boolean): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isAway(),
    () => initiallyAway,
  );
}

/** Small asterisk mark, echoing the contour/botanical feel of the brand. */
function Asterisk() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * AwayBanner — the site-wide strip. Rendered inside the fixed header so it
 * needs no layout adjustments anywhere else.
 *
 * Colours: the header is transparent over the dark hero and solid limestone
 * once scrolled, so the strip carries its own opaque background to stay
 * legible in both states. bg-honey + text-ink measures 4.75:1 (WCAG AA).
 * Do not swap text-ink for text-brand-dark: it looks similar but only
 * reaches 4.02:1 and fails.
 */
export function AwayBanner({
  initiallyAway,
  bookHref,
}: {
  initiallyAway: boolean;
  /** Path-aware booking anchor ("#book" on home, "/#book" elsewhere). */
  bookHref: string;
}) {
  const away = useIsAway(initiallyAway);
  if (!away) return null;

  return (
    <a
      href={bookHref}
      className="block bg-honey text-ink transition-colors hover:bg-[#7fa88c]"
    >
      <Container className="flex h-10 items-center justify-center gap-2.5 text-center">
        <Asterisk />
        <span className="truncate text-[0.8rem] font-medium sm:hidden">
          {awayNotice.bannerShort}
        </span>
        <span className="hidden text-sm font-medium sm:inline">
          {awayNotice.bannerLong}
        </span>
      </Container>
    </a>
  );
}

/**
 * AwayCard — sits directly above the booking calendar, where an unexplained
 * empty diary would otherwise read as a broken site.
 */
export function AwayCard({ initiallyAway }: { initiallyAway: boolean }) {
  const away = useIsAway(initiallyAway);
  if (!away) return null;

  return (
    <div className="mb-6 rounded-[var(--radius-xl2)] border border-honey/40 bg-honey/10 p-7 sm:p-8">
      <p className="eyebrow flex items-center gap-2 text-honey-dark">
        <Asterisk />
        Currently away
      </p>
      <p className="mt-4 font-display text-2xl text-ink sm:text-[1.75rem]">
        {awayNotice.heading}
      </p>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        {awayNotice.body}
      </p>
      <a
        href={`mailto:${site.email}`}
        className="mt-4 inline-block font-medium text-honey-dark underline-offset-4 hover:underline"
      >
        {site.email}
      </a>
    </div>
  );
}
