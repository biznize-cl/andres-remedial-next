import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE, OG_CONTENT_TYPE, loadOgFonts } from "@/lib/og";
import { site } from "@/lib/content";

export const alt = `${site.businessName} — ${site.tagline}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return new ImageResponse(
    (
      <OgCard
        kicker={`${site.address.suburb} · Mornington Peninsula`}
        blurb="Treatment-focused massage for pain, injury and recovery."
      />
    ),
    { ...size, fonts: await loadOgFonts() },
  );
}
