import { site } from "@/lib/content";
import { isAway } from "@/lib/away";
import { Button } from "@/components/ui/Button";
import { AwayCard } from "@/components/AwayNotice";

/**
 * BookingEmbed — the single integration point for online bookings.
 *
 * Set NEXT_PUBLIC_BOOKING_URL (Cliniko / Halaxy / Calendly embed URL) and this
 * renders the live calendar. Until then it shows a tidy "call to book"
 * fallback, so the page is fully functional with zero configuration.
 *
 * Keeping all booking logic here means connecting a real provider is a
 * one-line environment change — no markup edits anywhere else.
 */
export function BookingEmbed() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

  if (bookingUrl) {
    return (
      <>
        {/*
          Sits above the calendar so a blocked-out diary reads as "he's away"
          rather than "this site is broken". Renders nothing when he's here.
          Covers the home page and /services in one place, since both render
          this component.
        */}
        <AwayCard initiallyAway={isAway()} />
        <div className="overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-cream shadow-sm">
          <iframe
            src={bookingUrl}
            title={`Book an appointment with ${site.businessName}`}
            className="h-[760px] w-full"
            loading="lazy"
          />
        </div>
      </>
    );
  }

  // Fallback — no booking provider connected yet.
  return (
    <div className="rounded-[var(--radius-xl2)] border border-line bg-cream p-8 text-center shadow-sm sm:p-12">
      <p className="eyebrow text-honey-dark">Bookings</p>
      <p className="mt-4 font-display text-2xl text-ink sm:text-3xl">
        Call or message to book your session.
      </p>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">
        The online calendar isn&rsquo;t loading right now. The quickest way to
        lock in a time is a call or text, and you&rsquo;ll usually get a
        same-day reply.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href={site.phoneHref} variant="primary">
          Call {site.phone}
        </Button>
        <Button
          href={`mailto:${site.email}`}
          variant="outline"
          className="text-ink"
        >
          Email the clinic
        </Button>
      </div>
      {/*
        Reached only when NEXT_PUBLIC_BOOKING_URL is unset. It is set in
        production (Acuity), so this is a safety net, not the intended state —
        which is why the copy no longer promises booking is "on its way".
      */}
    </div>
  );
}
