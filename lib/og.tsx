/**
 * OG CARD — the shared 1200×630 social share image.
 *
 * Rendered by the `opengraph-image.tsx` files in app/ (root, /about,
 * /services). Next serves the result as a PNG and wires up og:image AND
 * twitter:image automatically, so neither needs to be set in `metadata`.
 *
 * Why this replaced the old public/og.svg: no major platform renders an SVG
 * OG image. Facebook, LinkedIn, X, WhatsApp, iMessage and Slack all showed an
 * imageless card, and Google rejects SVG for the schema.org `image` field.
 *
 * Satori (the renderer behind ImageResponse) supports only flexbox and a
 * subset of CSS — no grid, no shorthand `background`, and every element with
 * more than one child needs an explicit `display: "flex"`.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/content";

/** Brand tokens, mirrored from the @theme block in app/globals.css. */
const C = {
  brand: "#2f4a3b",
  sage: "#8aa091",
  sageLight: "#c7d6c9",
  honey: "#9cc3aa",
  cta: "#4d7a60",
  cream: "#faf6ee",
};

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * The flowing contour lines from the original og.svg, as a data URI. Satori
 * can't render bare <path> children, but it does accept an <img> whose src is
 * an inline SVG, which is how this survives the port.
 */
const contours = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="none">
  <g stroke="${C.sage}" stroke-width="2" opacity="0.22" stroke-linecap="round">
    <path d="M-40 140 C 240 80, 440 210, 740 140 S 1200 70, 1300 160"/>
    <path d="M-40 230 C 250 150, 460 300, 760 230 S 1210 140, 1300 250"/>
    <path d="M-40 330 C 260 240, 480 410, 780 330 S 1220 230, 1300 350"/>
    <path d="M-40 440 C 270 340, 500 520, 790 440 S 1230 330, 1300 460"/>
    <path d="M-40 540 C 280 440, 510 640, 800 540 S 1240 430, 1300 560"/>
  </g>
</svg>`;

const contourSrc = `data:image/svg+xml;base64,${Buffer.from(contours).toString("base64")}`;

/**
 * ImageResponse reads only ttf/otf/woff, and next/font/google emits woff2, so
 * the brand faces can't be shared with the site itself. These are character
 * subsets — see assets/fonts/README.md before changing any card copy.
 */
export async function loadOgFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [display, sans] = await Promise.all([
    readFile(join(dir, "Spectral-Medium-subset.ttf")),
    readFile(join(dir, "HankenGrotesk-SemiBold-subset.ttf")),
  ]);

  return [
    { name: "Spectral", data: display, style: "normal" as const, weight: 500 as const },
    { name: "Hanken Grotesk", data: sans, style: "normal" as const, weight: 600 as const },
  ];
}

/**
 * The card itself. `kicker` is the small line above the name (the page's
 * context) and `blurb` the supporting line, so /about and /services can
 * differentiate their previews without redrawing the layout.
 */
export function OgCard({ kicker, blurb }: { kicker: string; blurb: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: C.brand,
        fontFamily: "Hanken Grotesk",
        padding: "0 90px",
        position: "relative",
      }}
    >
      {/*
        Raw <img>, not next/image: this tree is rendered by Satori into a PNG,
        never by the browser, so there is no LCP to optimise and next/image
        wouldn't work here at all.
      */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={contourSrc}
        width={OG_SIZE.width}
        height={OG_SIZE.height}
        style={{ position: "absolute", top: 0, left: 0 }}
        alt=""
      />

      <div style={{ display: "flex", fontSize: 28, color: C.sage, letterSpacing: 2 }}>
        {kicker.toUpperCase()}
      </div>

      <div
        style={{
          display: "flex",
          fontFamily: "Spectral",
          fontSize: 86,
          color: C.cream,
          marginTop: 18,
        }}
      >
        {site.businessName}
      </div>

      <div
        style={{
          display: "flex",
          fontFamily: "Spectral",
          fontSize: 42,
          color: C.honey,
          marginTop: 14,
        }}
      >
        {site.tagline}
      </div>

      <div style={{ display: "flex", fontSize: 28, color: C.sageLight, marginTop: 26 }}>
        {blurb}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: C.cta,
          color: C.cream,
          fontSize: 26,
          borderRadius: 29,
          padding: "16px 40px",
          marginTop: 46,
          alignSelf: "flex-start",
        }}
      >
        Book an appointment
      </div>
    </div>
  );
}
