# Core Craft: launch checklist

## 1. Placeholders to fill (visible on the site)

| Placeholder | Where it shows | File to edit |
|---|---|---|
| `[PRICE]` ×3 | Packages cards (home + /packages) | `src/data/content.ts` → `packages[].price` |
| `[PRICE]` | FAQ "How much does a website cost?" | `src/data/content.ts` → `faqs` |
| `[N]` | Foundation package: "Up to [N] custom-designed pages" | `src/data/content.ts` |
| `[TIMELINE]` ×2 | FAQ "How long does it take…?" (portfolio site, online store) | `src/data/content.ts` → `faqs` |
| `[RESPONSE TIME]` | /contact intro ("usually within …") | `src/app/contact/page.tsx` |
| `[ROLE]` ×2 | /about founder cards | `src/site.config.ts` → `founders` |
| `[SHORT BIO]` ×2 | /about founder cards | `src/site.config.ts` → `founders` |
| `[PHOTO]` ×2 | /about photo placeholders | Add 4:5 AVIF/WebP portraits and swap in `src/app/about/page.tsx` |
| `[RESULT]` ×3 | Case study "What changed?" | `src/data/projects.ts` → `results` (verified outcomes only) |

`/llms.txt` automatically leaves out FAQs that still contain `[PRICE]` or `[TIMELINE]`.

## 2. Configuration

- [ ] `NEXT_PUBLIC_SITE_URL`: your real domain. It currently defaults to `https://corecraftworks.pages.dev`.
- [ ] `NEXT_PUBLIC_CONTACT_PHONE`: your mobile number (e.g. `+91 98765 43210`). Until it is set, the "Call" buttons and phone links stay hidden.
- [ ] Cal.com: set `siteConfig.cal.link` to `"username/event-slug"`. Until then, "Book a call" goes to the form.
- [ ] Turnstile: site key (build var) and secret (Pages secret).
- [ ] Resend: verify the sending domain, then set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`.
- [ ] Web Analytics: enable it in the Pages dashboard (or set `NEXT_PUBLIC_CF_BEACON_TOKEN`).
- [ ] Social links: leave empty until the profiles exist. Filling a URL shows the icon and adds `sameAs` to the schema automatically.

## 3. Statements to confirm (written by us, please check)

- [ ] **Lift Arc summary:** "We rebuilt the interface from the ground up and deployed it on Vercel…". It's based on your scope (redesign, UI development, Vercel deployment). Adjust if needed.
- [ ] **FAQ "Will I own my website?":** "Your domain, content and website are yours. We set things up in your name and hand everything over." Confirm this is your policy.
- [ ] **Organization schema** lists `availableLanguage: English, Tamil` (`src/lib/jsonld.ts`). Remove Tamil if you don't offer it.
- [ ] **Hero coordinates** "11.0168° N, 76.9558° E" are central Coimbatore, used as a design detail.
- [ ] **Article dates** are set to 2026-12-08 (`meta.date` in each `.mdx`).

## 4. Before going live

- [ ] `npm run typecheck` and `npm run build` pass.
- [ ] Deploy with `npm run deploy` (or Git-connected Pages). **Not** dashboard drag-and-drop, which skips the contact function.
- [ ] Send a real test enquiry from the live site and confirm it arrives, with Reply-To set to the visitor.
- [ ] Check `/llms.txt`, `/sitemap.xml`, `/robots.txt` and an OG image URL on the live domain.
- [ ] Google Search Console: verify the domain and submit `sitemap.xml`.
- [ ] Bing Webmaster Tools: import from Search Console (Bing feeds several AI assistants).
- [ ] Run Lighthouse (mobile) on the live URL for /, /work, /services/geo, /contact. Record the real LCP/CLS in `siteConfig.lighthouse` so the site can show measured numbers.
- [ ] Validate structured data with Google's Rich Results Test (Organization, FAQPage, Article, Service).
- [ ] Keyboard pass: Tab through header → hero → work rail → FAQ → form. Focus must always be visible.
- [ ] Turn on "Reduce motion" in your OS and reload: no pinning, no smooth scroll, and content still readable.

## 5. Later (when real content exists)

- [ ] Testimonials: add to `testimonials` in `src/data/content.ts`, set `flags.showTestimonials: true`. Review schema is emitted automatically.
- [ ] Stats: add to `stats`, then set `flags.showStats: true`.
- [ ] Ahankara Studios: when the store is public, add `url` + `urlLabel` in `src/data/projects.ts` (and change the status to "Live" when it launches).
- [ ] Project screenshots: optional AVIF images for case-study banners.
