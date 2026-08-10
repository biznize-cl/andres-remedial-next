import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Rebates } from "@/components/sections/Rebates";
import { Reviews } from "@/components/sections/Reviews";
import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";
import { FaqJsonLd } from "@/components/JsonLd";
import { getGoogleReviews } from "@/lib/google-reviews";

// Title, description and openGraph all come from the root layout, which
// already describes the homepage. Only the canonical is page-specific — it
// lives here rather than on the layout so it can't be inherited by accident.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * The single landing page. Section order follows the conversion funnel:
 * hook (hero) → what (services) → who (about) → trust (rebates, testimonials)
 * → act (booking) → visit (contact).
 */
export default async function Home() {
  // Fetched once here and passed down, so the hero badge and the reviews
  // section can never disagree about the rating. The 24h `revalidate` cache in
  // getGoogleReviews means the second caller costs no extra API request.
  const google = await getGoogleReviews();

  return (
    <>
      {/* FAQ schema lives on this page only — it's where the questions render. */}
      <FaqJsonLd />
      <Hero rating={google?.rating} />
      <Services />
      <About />
      <Rebates />
      <Reviews google={google} />
      <Booking />
      <Contact />
    </>
  );
}
