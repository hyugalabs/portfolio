# Memory — Hyuga Labs website

Read this first in every new session. Then read `hyugalabs-tasks.md`.

## Status

- **Session 1 (planning):** Scope captured in `hyugalabs-tasks.md`.
- **Session 1 (change of plan):** Hero changed from `PrismaHero` to `WovenLightHero`. Recommendations adopted. Docs remapped. No website code changed yet for the hero.
- **Done before the website work:**
  - Swapped `lucide-react` for `lucide-animated` (`ConstructionIcon` on `app/page.tsx`, with `"use client"`). `motion` installed as its peer dependency.
  - Created `.claude/agents/` with the six spec-workflow agents (constitution, specify, plan, tasks, implement, converge).
  - Added CodeGraph notes and a session-workflow section to `AGENTS.md`.
- **T1 done:** `app/globals.css` now has `@theme` tokens: colors `charcoal`, `offwhite`, `coral`, `teal`; fonts `font-headline`, `font-sub`, `font-accent` (point at `--font-geist-sans`, `--font-inter`, `--font-bricolage`; the last two are set up in T2). Dark-only body (charcoal bg, off-white text). `app/page.tsx` uses the tokens. Hero files still hold hard-coded colors; T3 rewrites them.
- **T2 done:** `app/layout.tsx` loads Geist, Inter, Bricolage Grotesque via `next/font/google` (vars `--font-geist-sans`, `--font-inter`, `--font-bricolage`). Geist Mono removed (was unused).
- **T3 done (code):** Hero is `components/ui/woven-light-hero.tsx` (motion/react, declarative animations, tokens) + `components/ui/woven-canvas.tsx` (three.js, lazy via `next/dynamic` `ssr:false`, 15k particles, no per-frame allocations, full dispose + context loss on unmount). `three` + `@types/three` added. Old hero files, Playfair, and the "Woven" nav removed (header comes in T5). `app/page.tsx` renders the hero. Build and lint pass. Not yet checked visually in a browser. Copy is still the "Woven by Light" placeholder (T4).
- **T5 done:** `components/header.tsx` (server component, fixed, logo "only logo dark mode" + "Hyuga Labs" wordmark, links Home / Components) rendered in `app/layout.tsx`. No hamburger, two links fit on mobile. Header is `fixed`, so pages other than the hero need top padding (~`pt-20`), e.g. `/components` in T7. `/components` 404s until T7.
- **T4 done:** hero copy is Hyuga Labs: headline "Hyuga Labs", subtext about custom websites + SEO + social content, coral CTA "Explore templates" -> `/components`.
- **T6 done:** `app/layout.tsx` has real title (default + `%s | Hyuga Labs` template for per-page titles), description, Open Graph, Twitter, and Organization JSON-LD (escaped `<`). Added `app/robots.ts` and `app/sitemap.ts` (lists `/` and `/components`; `/components` 404s until T7). No canonical set in layout (it would apply to every page); T7 should export its own `metadata` with `title: "Components"` and a canonical. Verified in built HTML; build and lint pass.
- **T7 done:** `/components` page (`app/components/page.tsx`) with a static typed `templates` array (6 placeholders, `href: "#"`) and `components/template-card.tsx` (next/image, responsive 1/2/3 col grid). Own metadata + canonical. Placeholder image: `public/images/templates/placeholder.svg`. Swapping real data only touches the array. Build and lint pass; served HTML checked. Not yet viewed at phone width in a browser.
- **Real sites on `/components`:** the placeholders are gone. The array now holds 5 live client sites (Sparkle Clean, SS Cleaning, Sarah Ross, Sparkle Clean NYC, BiyerKahini). Their previews are 1280x800 headless-Chrome screenshots in `public/images/templates/*.png`, served through next/image. Cards open the site in a new tab ("Visit site"). `placeholder.svg` deleted. This mostly covers T8 (real previews, no layout shift via `fill` + aspect box). To refresh a screenshot: `chrome --headless=new --window-size=1280,800 --virtual-time-budget=8000 --screenshot=<file> <url>`.
- **`/components` redesign (/impeccable):** editorial work index instead of a card grid. Big "Sites we've built." heading (Geist + Bricolage coral accent on "built."). Each site is a full-width row: browser-framed screenshot showing the real domain (7 cols), alternating sides, name/description/teal feature dots/"Visit <domain>" (5 cols). Whole row is one stretched link; hover lifts the frame with a coral ring. `Template` type gained `features: string[]`. globals.css: coral `::selection`, coral `:focus-visible` outline, themed scrollbar. Checked at 1440 and a true 390 width. Note: headless Chrome won't render narrower than 500px, so do phone checks through a 390px iframe.
- **Moved to `src/` (supersedes the paths in the entries above):** `tsconfig` `@/*` -> `./src/*`. Layout:
  - `src/app/`: routes, `globals.css`, `robots.ts`, `sitemap.ts`, favicon, OG image. The `/components` route is `src/app/components/page.tsx` (page title "Our Work").
  - `src/components/layout/header.tsx`, `src/components/hero/` (woven-light-hero + woven-canvas), `src/components/sites/site-card.tsx` (`SiteCard`), `src/components/icons/arrow-up-right.tsx`.
  - `src/data/sites.ts`: `Site` type + `sites` array. Edit this to add or change showcased sites.
  - `src/lib/site-config.ts`: name, url, title, description, logo. Single source for metadata, JSON-LD, robots and sitemap.
  - Screenshots are in `public/images/sites/` (was `templates/`). `public/` and config files stay at the repo root.
  - `Template` was renamed to `Site` everywhere.
- **T8 done:** Previews are in `public/images/sites/` (the task text still says `templates/`). Verified on a production server: next/image serves WebP at 14–68 KB per width, from source PNGs of 61–480 KB. A responsive `srcSet`/`sizes` is set. No layout shift: each image uses `fill` inside an `aspect-8/5` box that matches the 1280x800 screenshots. `priority` is deprecated in Next 16, so the first card and the header logo now use `preload`. The first card still gets a `<link rel="preload">`. Build and lint pass.
- **T9 done:** `src/app/page.tsx` wraps the hero in `<main>`, with a comment marking where future sections go (services, social content, contact form). The footer belongs in the layout, not the page. The header stays in the layout. The hero's outer element is now a `<section>` with `h-svh` (was `h-screen`, which jumps under mobile toolbars). The canvas still sizes to the window, so the section clips it. Build and lint pass. The served HTML has the header, then main > section > h1.
- **T10 done:** Removed `lucide-animated`, which was unused after the construction page went away. Remaining deps: `next`, `react`, `react-dom`, `motion` (hero), `three` (canvas). No `framer-motion` or `lucide-react`. Unused logo variants in `public/images/logos/` are kept as brand files. Lighthouse on a local production server (scores are performance / a11y / best practices / SEO):
  - Home: 95/96/100/100 mobile, 100/96/100/100 desktop.
  - `/components`: 93/100/100/100 mobile, 100/100/100/100 desktop.
  - CLS is 0 everywhere. TBT is ≤120 ms on mobile and 0 on desktop.
  - The mobile LCP numbers (2.9 s home, 3.2 s components) come from simulated throttling. The real LCP subparts are under 150 ms. The home LCP element is the header wordmark, not the canvas.
  - The home a11y flag is a false positive. Lighthouse measured the CTA mid fade-in. At full opacity, charcoal on coral is about 4.8:1.
- **T11 checks done (2026-10-03), user review pending:**
  - Build, lint and `tsc` pass. `/`, `/components`, robots, sitemap, OG image and favicon return 200. Unknown routes return 404. All 5 showcased sites return 200, and their links open in a new tab with `noopener`.
  - Real-time screenshots at 1440 and 390 (CDP device emulation) show no console errors and no horizontal overflow. Hero copy and CTA render after the animation.
  - Headless `--virtual-time-budget` screenshots show the hero text blank. That's a tooling artifact: motion doesn't advance under virtual time. Use real-time capture instead.
  - Both findings fixed:
    1. The hero copy has a static blurred charcoal glow behind it (`bg-charcoal/75 blur-3xl`), and the subtext is now `offwhite/85`.
    2. Added `src/app/not-found.tsx` (404 status, title "Page not found | Hyuga Labs", noindex). It renders `src/components/not-found/not-found-glitch.tsx`.
  - That file is the user's glitch component, moved from `src/components/404/NotFoundGlitch.tsx` to match the kebab-case naming. Changes from the original:
    - Dropped `clsx`/`tailwind-merge` (not installed) and the unused ease/spring exports.
    - Glitch layers are coral and teal.
    - Fonts: Bricolage "404", Geist title, Inter body.
    - Buttons: "Go home" (coral) and "See our work" (`/components`).
    - The h1 has a stable aria-label while it scrambles.
- **Nav + stub pages (2026-10-03):** header links are now Home / Services / Components / About / Contact (wordmark hidden below `sm` so five links fit on phones). `/services`, `/about`, `/contact` were "Under construction" stubs (all three are now built; the stub component is unused) (`src/components/layout/under-construction.tsx`), `noindex`, not in the sitemap. Content is on hold until the user finishes brainstorming each page. When a page is built for real, drop `robots` and add it to `sitemap.ts`.
- **Footer (2026-10-03):** `src/components/footer/cinematic-footer.tsx` (user's component, ported), rendered in `layout.tsx` after `{children}` so it shows on every page. Curtain reveal: fixed footer, clipped by an `h-svh` wrapper. Ported from GSAP to `motion` (no `gsap`, no `cn`/shadcn tokens, no Plus Jakarta font); styles are `.footer-*` classes in `globals.css`. Contact info, socials (`instagram.com/hyugalabs`, `facebook.com/hyugalabs`, `linkedin.com/company/hyugalabs`) live in `src/lib/site-config.ts`. Build and lint pass; not yet checked visually in a browser.
- **Immersive nav (2026-10-03):** `src/components/layout/header.tsx` is now a client component, ported from the user's `ImmersiveFullscreenNav` (Hyperiux). The original `src/components/nav-bar/` was deleted after the port. The header shows the logo, the wordmark and a "Menu" toggle at every width. The menu is a full-screen off-white panel that wipes up via clip-path (motion `AnimatePresence`, no gsap), then links, previews and contact info rise in sequence. Links are numbered, with a per-character roll hover in coral and a coral dot on the current page; "Components" is labelled "Our Work". On `lg`, the panel shows the first two `sites` screenshots. The footer row has the email and socials from `siteConfig`. While open, the header ink flips to charcoal and the logo swaps to `only logo 1024x1024 transparent.svg` (new file: the light logo minus its white background rect). Escape closes, Tab is trapped, scroll is locked and focus returns to the toggle. Reduced motion gets a plain fade. Checked in a browser at 1440 and 390; build and lint pass.
- **Mobile perf pass (2026-10-03), no visual or functional change:**
  - Hero canvas: one particle per knot vertex (6,633). The old 15k count wrapped the vertices, so the extras sat exactly on top of earlier particles and were never visible.
  - The loop pauses while the hero is off screen (IntersectionObserver).
  - The canvas sizes to the hero section through a ResizeObserver, not the window, so mobile toolbars no longer reallocate it mid-scroll.
  - The physics loop compares squared distances first and only takes a square root inside the mouse radius.
  - Footer: the aurora and marquee CSS animations pause (via `data-paused`) until the footer is within 200px of view.
  - Build, lint and tsc pass.
- **Contact page (2026-10-03, /impeccable):** `/contact` is built and indexed, with a canonical and an entry in the sitemap. The user's `ContactWithGlobe` was ported and the original `src/components/contact-us/` deleted (it imported d3, lucide, shadcn and radix, none installed).
  - Layout: big headline "Tell us about your business.", then the visitor's local time, then a full-bleed coral wireframe globe hemisphere (`src/components/contact/time-zone-globe.tsx`) that eases to face the visitor's time zone (15° band from `getTimezoneOffset`) and sways ±25° around it; drag spins it. The form card rises over the globe's horizon. Below it: direct channels (email, call, socials), "What happens after you hit send" (4 steps) and an FAQ (`<details>`).
  - The globe draws on a canvas with `d3-geo` only. Its outline data is `public/data/world-mesh.json`, a pre-built world-atlas 110m mesh rounded to 0.1° (98 KB, 30 KB gzipped). It's lazy-loaded with `ssr:false`, pauses off screen and holds no per-frame React state.
  - The form (`src/components/contact/contact-form.tsx`) posts to the server action `sendContact` in `src/app/contact/actions.ts` (2026-10-04). It sends through Gmail SMTP with nodemailer, logged in as hyugalabs@gmail.com with an app password, and sends one copy to each address in `CONTACT_RECIPIENTS`. Reply-To is set to the visitor. Env vars live in `.env`, which is gitignored: `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_RECIPIENTS`. They must also be set on the production server.
  - The step and FAQ copy are drafts for the user to check. No city is named anywhere (the team is remote).
  - New token: `--color-charcoal-raised: #252528`. New dependencies: `d3-geo`, `@types/d3-geo`. `PRODUCT.md` was created (impeccable init).
- **Services page (2026-10-04, /impeccable):** `/services` is built and indexed (canonical, in the sitemap). It reuses the user's `ImmersiveFullscreenNav` grammar (already the site menu) as a "needs builder", not a second nav.
  - Headline "What does your business need?", then four giant service rows (`src/components/services/service-builder.tsx`) with the menu's coral character-roll hover. Each row wipes open by clip-path to show what's included and up to three live client sites that already do it, with the matching feature.
  - "Add to your list" puts a service on a floating off-white bar; "Talk to us about these" links to `/contact?need=...`, and the contact form pre-selects those chips. The bar hides when the closing section is on screen.
  - Below: an "Every site we build..." statement and a "Not sure where to start?" close linking to `/contact?need=Not+sure+yet` and Our Work.
  - Service copy lives in `src/data/services.ts` (drafts for the user to check). Proof links reference `sites.ts` by name. Social content has no proof and says so.
  - `RollText` moved to `src/components/layout/roll-text.tsx` (shared with the header; now wraps by word). No new dependencies.
- **About page (2026-10-04, /impeccable):** `/about` is built and indexed. Structure chosen by the user: "From first message to launch".
  - Headline "How we build, start to finish", then a build track (`src/components/about/build-track.tsx`): four stages (Listen, Shape, Build, Launch; copy in `src/data/build-stages.ts`), each proved by a client screenshot that wipes open with a coral ring around the detail. Sticky stage text and a 01-04 rail on desktop.
  - Then "The people you'll talk to" (`src/data/team.ts`: Khalid Hasan (CEO), Tihum Kabir (COO), Habibur Rahman (CTO), all co-founders. Each name links out (new tab, up-right arrow) to their own site or LinkedIn via `href`. No photos yet, so each shows a name-seeded `@blobatar/react` avatar (shape pinned to round) that animates on hover; cards switch to 4:5 portraits once every member has a photo), a remote-team statement, and a close to /contact and Our Work.
  - Sparkle Clean's screenshot says "Concept redesign by Tihum Kabir... not the official website", and Sparkle Clean NYC shows a (555) phone number, so neither is used as proof on /about. Both are still proof on /services; open question for the user.
- **Favicon (2026-10-04):** replaced Next's default `src/app/favicon.ico` with the logo mark. `src/app/icon.svg` (transparent; the H switches charcoal/off-white with the browser theme), `favicon.ico` (16/32/48, off-white mark on a charcoal rounded tile) and `apple-icon.png` (180, charcoal). All are generated from `public/images/logos/only logo 1024x1024 transparent.svg`.
- **Home page (2026-10-05, /impeccable shape, informed by the NN/g homepage principles):** the home page is built beyond the hero.
  - Hero: H1 is now the value statement "Websites built around how your business works." (the wordmark stays in the header). New subtext, CTAs "See sites we've built" (`/components`) and "Talk to us" (`/contact`). Entry animation shortened (words, not letters; copy shows by ~1s). The section is `calc(100svh - 4.5rem)` so the next heading peeks above the fold.
  - Sections in `src/components/home/`, all server components: `proof-strip.tsx` (4 real sites in browser frames, staggered: SS Cleaning, Sarah Ross, BiyerKahini, Dry Masters; Sparkle Clean and Sparkle Clean NYC are left out on purpose), `services-list.tsx` (off-white band, 4 services from `services.ts`, roll-text hover, links to `/services`), `process-line.tsx` (4 stages from `build-stages.ts`, links to `/about`), `closing.tsx` (headline, the three founders' names, CTA to `/contact`, email).
  - New `src/components/sites/browser-frame.tsx`, shared by `SiteCard` and the proof strip.
  - Header: ink flips to charcoal while over any section marked `data-header-light` (scroll check; only the services band uses it so far). Any new off-white band needs the attribute.
  - Decisions taken on the user's behalf ("go ahead" without answers): value-statement H1, 4 proof sites, rename hero CTA, six-beat structure with the people line folded into the closing. All copy is a draft for the user to check.
  - Build, lint, tsc and the impeccable detector pass. Checked at 1440 and 390 via stacked-iframe screenshots. Not yet re-run through Lighthouse.
- **Phone + OG + SEO pass (2026-10-10):** phone is now `+1 313-552-8649` (`siteConfig.phone` for `tel:`, `phoneDisplay` for text); shown in hero CTA ("Call ..." replaced "Talk to us"), home closing, contact page and footer. New OG image: `src/app/opengraph-image.png` + `twitter-image.png` (1200x630, converted from the user's webp; Next's file convention doesn't accept webp) with `.alt.txt` files. `src/lib/seo.ts` `pageMetadata()` gives every page its own canonical, OG and Twitter (incl. image). Layout has canonical `/`, locale, and JSON-LD with telephone, contactPoint and sameAs. Robots and sitemap unchanged (already correct, five URLs). Public email is now `info@hyugalabs.com` (matches the OG image); hyugalabs@gmail.com is only the SMTP sender (`GMAIL_USER`).
- **A11y, legal pages, spam (2026-10-10):** pa11y (WCAG2AA, 1440 and 390) found only two issues, on `/contact` (inputs without `type` flagged for autocomplete); fixed with `type="text"`. All pages now pass. Added `/privacy` and `/terms` (`src/components/legal/legal-page.tsx` + `src/app/privacy|terms/page.tsx`, drafts, not legal advice; no governing-law clause yet), linked from the footer bottom bar and in the sitemap. Contact form spam defence: honeypot `website`, `openedAt` min 3s, in-memory 3-per-10-min per-IP limit in `src/app/contact/actions.ts`; bots get a silent fake success. No CAPTCHA. The rate limit resets on server restart and is per process.
- **Five repos page (2026-12-20):** `/five-repos` lists five GitHub repos (`src/data/repos.ts`, `src/components/repos/repo-row.tsx`). Previews are the repos' GitHub social cards saved in `public/images/repos/`, so the star counts on them are a snapshot. It has its own share image, `public/images/og/five-repos.jpg`, through the new optional `image` argument of `pageMetadata()`. In the sitemap, not in the nav.
- **Next up:** user reviews pages. After that, T11 is complete; remaining work is backlog only.

## Decisions

Confirmed:
- Accent: coral `#FF3B63` from the logo. Complement: teal `#14B8A6`, used only for small secondary highlights.
- 60-30-10 for color: 60% charcoal `#1E1E20`, 30% off-white `#F3F2EF`, 10% coral (plus teal).
- 60-30-10 for fonts, three total: Geist (headline), Inter (subtext), Bricolage Grotesque (funky accent).
- Hero: `WovenLightHero`, moved to `components/ui/woven-light-hero.tsx`. `PrismaHero` is deleted.
- Hero is kept as designed (layout, motion, canvas), with placeholder copy and third-party font replaced.
- Hero nav is merged with the site header (one nav bar).
- Sections are built one at a time, later, with components the user provides.
- Skills: `/impeccable` for design, `/ponytail` for lean code, `/find-skills` for Next.js, SEO, and content best practices.

Adopted recommendations (the user said "go with your recommendations"):
- Hero component location: `components/ui/woven-light-hero.tsx`.
- Playfair Display is dropped to keep three fonts.
- Hero canvas is lazy-loaded (`ssr: false`), particle count is reduced, and per-frame allocations are removed.

## Open items (defaults applied, can change)

1. **Hero copy.** Default: headline "Hyuga Labs", subtext about building custom websites and growing your presence, CTA "Explore templates" linking to `/components`. The CTA text no longer matches the "Our Work" page, but the user is keeping it for now (2026-10-03).
2. **Hero headline font.** Default: Geist, to match the rest of the site. Bricolage is the alternative if you want it funkier.
3. **Templates on `/components`.** Placeholder cards for now (names, descriptions, preview images, and links). Real template data is swapped in later. Preview images use placeholder files in `public/images/templates/`.
4. **Nav items.** Default: Home, Components.

## Workflow

Each task (T1–T11) is run in its own session. Open a session and say "implement T<n>". Each session reads this file and `hyugalabs-tasks.md`, checks dependencies, and updates Status when done.

## How to resume

- "Implement task N" means do T-N from `hyugalabs-tasks.md`. Check that its dependencies are done first (see Status).
- After each task, update the Status section here: what was completed, what changed, and what is next.
- Do not start backlog items unless the user asks.
