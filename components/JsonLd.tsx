import { site, services, faqGroups, about, bio, machineHours } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";

/**
 * STRUCTURED DATA.
 *
 * `BusinessJsonLd` renders sitewide from the root layout and is the anchor
 * node: everything else references it by @id rather than restating the
 * business. `FaqJsonLd`, `PersonJsonLd` and `BreadcrumbJsonLd` are opt-in per
 * page, because schema should only describe what that page actually shows.
 *
 * This is what lets Google show the clinic as a rich local result (name,
 * address, hours, rating, map pin, price).
 */

/** Stable @id for the business, so other nodes can point at it. */
const BUSINESS_ID = `${site.url}/#business`;

/**
 * Escape "<" so a stray "</script>" in any content value can't break out of
 * the inline script tag. Keeps the output valid JSON either way.
 */
function Script({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

/**
 * Real photographs, not the branded OG card. Google wants actual images of the
 * business here and rejects SVG outright (which is what this used to point at,
 * via the old public/og.svg). Multiple aspect ratios are preferred.
 *
 * Note these are the raw /public paths, NOT /_next/image URLs — the schema
 * consumer fetches them directly and shouldn't go through the optimizer.
 */
const businessImages = [
  `${site.url}/images/chiro-collective.jpg`,
  `${site.url}/images/hero-massage.jpg`,
  `${site.url}/images/andres-portrait.jpg`,
];

export async function BusinessJsonLd() {
  // Same 24h-cached call the Reviews section makes, so the marked-up rating
  // and the rating on the page are always the same number. Google treats a
  // mismatch between aggregateRating and visible content as a violation, so
  // when the fetch fails the property is omitted rather than guessed.
  const google = await getGoogleReviews();

  const data = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": BUSINESS_ID,
    name: site.businessName,
    description:
      "Remedial massage therapy in Mornington on the Mornington Peninsula. Treatment-focused massage for pain, injury recovery and tension.",
    url: site.url,
    // E.164 — the display string "0493 828 268" is ambiguous internationally.
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    priceRange: "$$",
    image: businessImages,
    logo: `${site.url}/icon.png`,
    currenciesAccepted: "AUD",
    address: {
      "@type": "PostalAddress",
      // The venue is how people actually find the door, and it's the on-page
      // heading ("Find me inside The Chiro Collective").
      streetAddress: `${site.address.venue}, ${site.address.street}`,
      addressLocality: site.address.suburb,
      addressRegion: site.address.state,
      postalCode: site.address.postcode,
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${site.address.venue}, ${site.address.street}, ${site.address.suburb} ${site.address.state} ${site.address.postcode}`,
    )}`,
    areaServed: [
      "Mornington",
      "Mount Martha",
      "Mount Eliza",
      "Safety Beach",
      "Dromana",
    ].map((name) => ({ "@type": "City", name })),
    // Derived from the same array the Contact section renders, so the two can
    // no longer drift apart.
    openingHoursSpecification: machineHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
      ...(h.note ? { description: h.note } : {}),
    })),
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.name,
        description: s.description,
        provider: { "@id": BUSINESS_ID },
      },
      priceSpecification: {
        "@type": "PriceSpecification",
        price: s.price.replace(/[^0-9.]/g, ""),
        priceCurrency: "AUD",
      },
    })),
    ...(site.socials.instagram || site.socials.facebook
      ? { sameAs: [site.socials.instagram, site.socials.facebook].filter(Boolean) }
      : {}),
    ...(google
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: google.rating,
            reviewCount: google.total,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };

  return <Script data={data} />;
}

/**
 * FAQ schema — home page only, where the questions are actually rendered.
 * Flattens the same `faqGroups` the Contact section maps over, so the markup
 * can never describe a question a visitor can't see.
 */
export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((group) =>
      group.items.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    ),
  };

  return <Script data={data} />;
}

/** Person schema for the /about page — the practitioner behind the business. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/about#person`,
    name: site.therapistName,
    jobTitle: site.credential,
    description: bio.lead,
    image: `${site.url}/images/andres-portrait.jpg`,
    url: `${site.url}/about`,
    worksFor: { "@id": BUSINESS_ID },
    alumniOf: about.credentials
      .filter((c) => c.includes("Bachelor") || c.includes("Diploma"))
      .map((name) => ({ "@type": "EducationalOrganization", name })),
    memberOf: { "@type": "Organization", name: "Massage & Myotherapy Australia" },
    knowsAbout: [
      "Remedial massage",
      "Deep tissue massage",
      "Dry needling",
      "Sports injury rehabilitation",
      "Movement assessment",
    ],
  };

  return <Script data={data} />;
}

/**
 * Breadcrumbs — two levels (Home → page). Upgrades the plain URL line in the
 * search result to a breadcrumb trail.
 */
export function BreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };

  return <Script data={data} />;
}
