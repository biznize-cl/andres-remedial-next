import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE, OG_CONTENT_TYPE, loadOgFonts } from "@/lib/og";
import { site } from "@/lib/content";

export const alt = `About ${site.therapistName} — ${site.credential}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return new ImageResponse(
    (
      <OgCard
        kicker="About me"
        blurb="From competitive tennis and physiotherapy in Chile to remedial therapy."
      />
    ),
    { ...size, fonts: await loadOgFonts() },
  );
}
