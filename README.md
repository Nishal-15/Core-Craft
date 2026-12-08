# Core Craft: studio website

Websites and online stores that rank on Google and get cited by AI.

Next.js (App Router) static export, deployed to **Cloudflare Pages**. The contact form runs on one **Pages Function** that checks Cloudflare Turnstile, then sends the enquiry through Resend.

---

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router), TypeScript, `output: "export"` |
| Styling | Tailwind CSS v4. Tokens live in `src/app/globals.css` and `src/lib/themes.ts` |
| Motion | GSAP + ScrollTrigger + SplitText, Lenis smooth scroll (synced to GSAP's ticker), Motion (Framer Motion) for route transitions and the work filter |
| Content | MDX for Insights (`src/content/insights/*.mdx`) |
| Hosting | Cloudflare Pages (static assets in `out/` + `functions/api/contact.ts`) |
| Forms | Pages Function → Turnstile siteverify → Resend HTTP API |
| Analytics | Cloudflare Web Analytics (turn it on in the dashboard, or set `NEXT_PUBLIC_CF_BEACON_TOKEN`) |

No paid libraries or assets. Fonts are Instrument Serif and Geist (both OFL), self-hosted by `next/font`.

## Project structure

```
functions/api/contact.ts        Pages Function: POST /api/contact (Turnstile → Resend)
public/_headers                 Security + caching headers for Cloudflare Pages
scripts/flatten-segments.mjs    Post-build fix for Next 16 prefetch file names (see below)
assets/fonts/                   TTFs used only to render Open Graph images at build time
src/
  site.config.ts                Brand facts, email, theme, Cal.com link, flags, socials ← edit here
  data/                         projects.ts, services.ts, content.ts (packages, process, FAQs)
  content/insights/*.mdx        Articles (each exports `meta`)
  lib/
    themes.ts                   The two palettes ("paper" default, "emerald")
    motion.ts                   One ease + one duration scale for everything
    reveal.ts                   Shared IntersectionObserver entrance system
    jsonld.ts, seo.ts, og.tsx   Structured data, metadata, OG image renderer
    routes.ts                   Route list for sitemap.xml and llms.txt
  components/
    motion/                     SplitReveal, FadeIn, DrawLine, ClipImage, Parallax, Magnetic, TiltCard, Marquee
    layout/                     Header, Footer, Preloader, RouteTransition, SmoothScroll, Cursor
    sections/                   Home and page sections
    work/                       Project poster cards, work rail, case-study parts
    contact/                    ContactForm, CalEmbed
  app/                          Routes, plus sitemap.ts, robots.ts, llms.txt/route.ts, opengraph-image.tsx files
```

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000 (contact form posts to /api/contact, which doesn't exist in next dev)
npm run build        # static site in ./out
npm run preview      # serve ./out on http://localhost:3000
npm run typecheck    # app + Pages Function
```

To test the contact form locally with the real function:

```bash
# .dev.vars (not committed)
TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA   # Cloudflare's always-pass test secret
RESEND_API_KEY=re_xxx
CONTACT_TO_EMAIL=contact.corecraftworks@gmail.com
CONTACT_FROM_EMAIL=Core Craft <onboarding@resend.dev>

npm run pages:dev    # builds, then runs `wrangler pages dev out` with ./functions
```

For local builds, use Turnstile's test site key `1x00000000000000000000AA` as `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in `.env.local`.

## Deploy to Cloudflare Pages (manual)

> **Important:** if you drag and drop `out/` into the dashboard, the contact-form function in `functions/` is **not** deployed. Use one of the two methods below instead.

### Option A: Wrangler from your machine (recommended for manual hosting)

```bash
npx wrangler login                          # once
npx wrangler pages project create corecraftworks --production-branch main   # once
npm run deploy                              # = next build + wrangler pages deploy out --project-name corecraftworks
```

Run `npm run deploy` from the project root. Wrangler uploads `out/` and bundles `./functions` automatically.

### Option B: Connect the Git repo in the dashboard

Workers & Pages → Create → Pages → Connect to Git, then:
- Framework preset: **Next.js (Static HTML Export)**
- Build command: `npm run build`
- Build output directory: `out`
- Environment variables (build): the `NEXT_PUBLIC_*` values below

### After the first deploy

1. **Settings → Variables and Secrets (Production):** add the secrets below, then redeploy.
2. **Custom domains:** add your domain, then set `NEXT_PUBLIC_SITE_URL` to it and rebuild. Canonical URLs, the sitemap, OG images and JSON-LD all use it.
3. **Web Analytics:** turn it on for the project (no code needed), or set `NEXT_PUBLIC_CF_BEACON_TOKEN`.
4. **Turnstile:** create a widget for your domain(s) and copy the site key and secret.
5. **Resend:** verify your sending domain, then set `CONTACT_FROM_EMAIL` to an address on it.

## Environment variables

| Name | Where | Required | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | build (`.env.local` / Pages build vars) | yes | Canonical origin, no trailing slash |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | build | yes | Turnstile widget (public) |
| `NEXT_PUBLIC_CONTACT_PHONE` | build | yes | Mobile number for the tap-to-call links, e.g. `+91 98765 43210` (hidden when empty) |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | build | no | Web Analytics beacon (skip if enabled in the dashboard) |
| `TURNSTILE_SECRET_KEY` | Pages secret | yes | Server-side Turnstile check |
| `RESEND_API_KEY` | Pages secret | yes | Sends the enquiry email |
| `CONTACT_TO_EMAIL` | Pages secret/var | no | Defaults to contact.corecraftworks@gmail.com |
| `CONTACT_FROM_EMAIL` | Pages secret/var | yes (prod) | Sender on your Resend-verified domain |

`NEXT_PUBLIC_*` values are baked in at build time: change them, then rebuild.

## Editing content

- **Facts, email, theme, Cal.com, socials, flags:** `src/site.config.ts`
  - `theme: "paper" | "emerald"` switches the whole palette.
  - `cal.link = "username/event"` turns on the booking embed. Until then, "Book a call" goes to the form.
  - `social[].url`: an empty URL hides that icon.
  - `flags.showTestimonials` / `flags.showStats`: these sections also need data in `src/data/content.ts`.
  - `lighthouse.*`: fill in real measured numbers to show them on the site. Until then it shows the budget as a target.
- **Projects:** `src/data/projects.ts`. Add verified outcomes to `results` to replace `[RESULT]`.
- **Services, packages, process, FAQs:** `src/data/`. These feed the pages, JSON-LD and `/llms.txt` together.
- **New article:** add `src/content/insights/<slug>.mdx` (export `meta`), then register it in `src/lib/insights.ts`.

## Notes

- **`scripts/flatten-segments.mjs`** runs after `next build`. Next 16's static export writes route-prefetch payloads as nested folders, but its client requests dot-joined file names. Static hosts can't rewrite that, so the script writes dot-joined copies. Delete the step once Next fixes the mismatch.
- **Open Graph images** are exported without a file extension. `public/_headers` sets `Content-Type: image/png` for them.
- **Reduced motion:** Lenis, the custom cursor, parallax, magnetic effects and pinning switch off, and reveals become simple fades.
