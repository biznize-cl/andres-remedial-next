import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE, OG_CONTENT_TYPE, loadOgFonts } from "@/lib/og";
import { serviceDetail } from "@/lib/content";

export const alt = "Remedial massage treatment in Mornington";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const { price, duration } = serviceDetail.hero;

  return new ImageResponse(
    (
      <OgCard
        kicker="Remedial treatment"
        blurb={`Assessment-led, hands-on care. ${price} for ${duration}.`}
      />
    ),
    { ...size, fonts: await loadOgFonts() },
  );
}
