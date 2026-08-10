# OG image fonts

These two TTFs exist for one reason: `ImageResponse` (used by
`app/opengraph-image.tsx`) can only read `ttf`, `otf` and `woff` — **not the
`woff2` that `next/font/google` downloads**. So the brand faces cannot be
reused from `.next/`, and the social card would otherwise render in Satori's
bundled Geist fallback, which is a sans and reads nothing like Spectral.

Both files are **character subsets**, pulled from the Google Fonts API with a
`&text=` parameter, which is why they are ~25 KB each instead of ~270 KB. They
cover printable ASCII plus `· — – ' ' " " á é í ó ú ñ Á É Í Ó Ú Ñ ★ °`.

**If you add a character outside that set to the OG card, it renders blank.**
Regenerate with a wider set rather than hand-editing:

```bash
UA="Mozilla/5.0 (Linux; U; Android 4.0.3; en-us) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30"
# The Android 4 UA matters — it is what makes Google serve TTF.
# A modern UA returns woff2 and an IE UA returns EOT; Satori reads neither.
curl -A "$UA" "https://fonts.googleapis.com/css2?family=Spectral:wght@500&text=<url-encoded-characters>"
# then download the URL from the returned @font-face src.
```

Licence: both families are SIL Open Font License 1.1 (Spectral © Production
Type, Hanken Grotesk © Alfredo Marco Pradil). Subsetting and embedding are
permitted; the OFL text travels with the upstream families.
