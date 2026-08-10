import type { Metadata } from "next";
import { Spectral, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import { isAway } from "@/lib/away";
import { BusinessJsonLd } from "@/components/JsonLd";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Display: Spectral — a calm, low-contrast literary serif (deliberately not
// the Playfair/Fraunces default). Body: Hanken Grotesk — a warm humanist sans.
// Spectral is a static family, so every weight listed is a separate file
// preloaded on first paint. Only 400 (headings with no weight class) and 500
// (`font-medium`) are actually used — 600 was ~15KB of dead payload.
const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const title = `${site.businessName} | ${site.tagline}`;
const description =
  "Treatment-focused remedial massage in Mornington on the Mornington Peninsula. Ease pain, recover from injury and move with more freedom. Book online with Andres Remedial.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${site.businessName}`,
  },
  description,
  keywords: [
    "remedial massage Mornington",
    "massage therapist Mornington",
    "remedial massage Mornington Peninsula",
    "deep tissue massage Mornington",
    "sports massage Mornington",
  ],
  // No `alternates` here on purpose. A canonical set on the root layout is
  // inherited by every page that doesn't declare its own, which would quietly
  // point a new page at the homepage and drop it from the index. Each page
  // sets its own canonical instead — including app/page.tsx.
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: site.url,
    siteName: site.businessName,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

// og:image / twitter:image are NOT set above. They come from the
// `opengraph-image.tsx` file convention (root, /about and /services each have
// one), which takes priority over the metadata object and also emits the
// type/width/height/alt tags. Setting `images` here would override it.

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-AU"
      // Browser extensions (e.g. Scribe) and theme scripts commonly inject
      // attributes onto <html> before React hydrates. This suppresses the
      // resulting hydration warning for THIS element's own attributes only —
      // it does not silence mismatches in the rest of the tree.
      suppressHydrationWarning
      className={`${spectral.variable} ${hanken.variable} h-full antialiased`}
    >
      <head>
        {/*
          Both iframes are lazy and below the fold, so they cost nothing up
          front — but warming the connections means the booking calendar and
          the map aren't paying for DNS + TLS at the moment someone scrolls to
          them, which is exactly when they're about to convert.
        */}
        <link rel="preconnect" href="https://app.acuityscheduling.com" />
        <link rel="preconnect" href="https://www.google.com" />
      </head>
      <body className="min-h-full bg-limestone">
        <BusinessJsonLd />
        {/*
          Evaluated at build time for prerendered routes, which is why the
          banner re-checks the date in the browser. See lib/away.ts.
        */}
        <Header awayNow={isAway()} />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
