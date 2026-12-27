# xirba13 — a hand-drawn portfolio

Made with Anthropic Claude Fable 5

A single-page portfolio generated automatically from a GitHub profile and drawn
entirely in **black marker on paper**: black typography, warm off-white background,
no colors, no gradients, no shadows. Rough borders, sticky notes, scribbled circles,
an original one-line marker cat, and a contribution graph redrawn as ink hatching.

**Change one line — `username` in `site.config.ts` — and the whole page redraws
itself around a different person**: narrative, timeline, fun facts, stack, stats.

## Stack

- **Next.js 15** (App Router, React Server Components, ISR)
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **Self-hosted fonts** via Fontsource (Fraunces, Caveat, IBM Plex Mono) — no external font requests
- **No animation library** — subtle motion is pure CSS + one tiny IntersectionObserver hook, with `prefers-reduced-motion` respected throughout
- **Dark mode** — "lights off" flips paper → chalkboard (chalk on near-black). Follows the system preference by default, remembers a manual choice in `localStorage`, applies before first paint (no flash), and still works without JS via a `prefers-color-scheme` fallback. The whole thing is a 4-variable swap in `globals.css` plus `components/ui/ThemeToggle.tsx`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Recommended: copy `.env.example` to `.env.local` and set `GITHUB_TOKEN`
(a classic PAT with **no scopes**). The projects section then follows the repos
pinned on your GitHub profile, and the API rate limit goes from 60 to 5,000
requests/hour. Without a token, GitHub does not expose pins, so the `featured`
list in `site.config.ts` is shown instead.

## How the data flows

```
site.config.ts (username)
        │
        ▼
lib/github.ts ──► GitHub API (profile + repos + pins)    ┐ cached 1h (ISR),
              ──► jogruber contributions API (last year) ┘ graph is optional
        │                    │
        │ (down at build?)   ▼
        └──────► lib/fallback.ts (bundled snapshot — page never renders empty)
        ▼
lib/derive.ts   theme detection, narrative, timeline (season-granular dates),
                streaks, fun facts, stack — all computed, none hardcoded
        ▼
app/page.tsx    nine sections, rendered on the server, ~6 kB of page JS
```

- **Theme detection**: finds the word that appears across the majority of repo
  names/descriptions (for this profile: *cats*, in 4 of 6 repos) and builds the
  hero tagline, the About narrative and the fun facts around it.
- **AI-credit detection**: repos whose descriptions credit ChatGPT / Gemini /
  Claude are surfaced honestly on a sticky note.
- **When GitHub fails**: the running site keeps its last good page and retries.
  Only a build (or local dev) with no earlier page uses the bundled snapshot, dates displayed at season/year granularity only,
  and the footer says "snapshot mode".

## Folder structure

```
app/                  layout (fonts, SEO), page, global styles, icon.svg favicon
components/
  doodles/            SVG vocabulary: marker cat, arrows, circles, underlines…
  ui/                 Reveal, SectionHeading, StickyNote, Circled, InkContributionGraph
  sections/           Hero · About · Activity · Projects · Stack · Timeline ·
                      FunFacts · Contact · Footer
lib/                  github.ts (fetch), derive.ts (storytelling), fallback.ts, types.ts
site.config.ts        the one file you edit
```

## Deploying (Vercel, recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo. Next.js is
   auto-detected — no configuration needed.
3. (Recommended, needed for pinned repos) add `GITHUB_TOKEN` under *Settings → Environment Variables*.
4. Deploy. Every push to `main` redeploys automatically; the page also
   re-fetches GitHub data at most once per hour (ISR) between deploys.
5. Custom domain: *Settings → Domains* → add e.g. `xirba13.com`, then create
   the DNS records Vercel shows you (an `A` record to `76.76.21.21` for the
   apex, or a `CNAME` to `cname.vercel-dns.com` for a subdomain). HTTPS
   certificates are issued automatically.

## Accessibility & performance notes

- Semantic landmarks, skip link, visible dashed focus rings, alt text, `aria-label`s on graphics
- All doodles are inline SVG (no image requests); fonts self-hosted and subset
- Static prerender + ISR: the visitor is served plain HTML from a CDN
- `prefers-reduced-motion` disables every animation, including SVG draw-ins
