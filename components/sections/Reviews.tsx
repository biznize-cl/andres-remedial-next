import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { StarRating } from "@/components/StarRating";
import type { GoogleReviewsData } from "@/lib/google-reviews";
import { site } from "@/lib/content";

/**
 * Reviews — shows live Google reviews. The data is fetched once in
 * app/page.tsx and passed in, so this section and the hero's rating badge can
 * never show different numbers.
 *
 * When Google is unavailable (`google` is null) this renders a link to the
 * listing rather than substitute quotes. It previously fell back to three
 * invented testimonials, which meant a single failed API call would publish
 * fabricated reviews.
 */
export function Reviews({ google }: { google: GoogleReviewsData | null }) {
  const cards = (google?.reviews ?? []).map((r) => ({
    key: r.id,
    author: r.author,
    detail: r.relativeTime,
    text: r.text,
    rating: r.rating,
  }));

  const heading = "What my clients say.";

  // Only used when the live fetch failed and we have no googleMapsUri.
  const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${site.businessName} ${site.address.street} ${site.address.suburb}`,
  )}`;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionHeading
            eyebrow="Google reviews"
            heading={heading}
            align="center"
          />

          {google ? (
            // Aggregate rating line — and the Google attribution required when
            // displaying Places API content.
            <a
              href={google.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-line bg-cream px-5 py-2.5 text-sm text-ink transition-shadow hover:shadow-sm"
            >
              <span className="font-display text-xl text-ink">
                {google.rating.toFixed(1)}
              </span>
              <StarRating rating={google.rating} className="text-honey" />
              <span className="text-ink-soft">
                {google.total.toLocaleString()} Google reviews
              </span>
            </a>
          ) : null}
        </div>

        {/* Bento: the first review is a wide featured card, the rest fill in. */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal
              key={card.key}
              delay={i * 80}
              className={`flex h-full flex-col rounded-2xl border border-line bg-cream p-7 ${
                i === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <StarRating rating={card.rating} className="text-honey" />
              <blockquote
                className={`mt-4 flex-1 leading-relaxed text-ink ${
                  i === 0 ? "text-lg sm:text-xl" : "text-[1.02rem]"
                }`}
              >
                {card.text}
              </blockquote>
              <footer className="mt-6 border-t border-line pt-4">
                <p className="font-medium text-ink">{card.author}</p>
                <p className="text-sm text-ink-soft">{card.detail}</p>
              </footer>
            </Reveal>
          ))}
        </div>

        {google ? (
          <p className="mt-10 text-center text-sm text-ink-soft">
            Reviews from{" "}
            <a
              href={google.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-honey-dark underline-offset-2 hover:underline"
            >
              Google
            </a>
            . Showing a selection of my most recent.
          </p>
        ) : (
          // Google unreachable. Point people at the real listing rather than
          // showing substitute quotes.
          <p className="text-center text-ink-soft">
            <a
              href={searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-honey-dark underline-offset-2 hover:underline"
            >
              Read my reviews on Google
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}
