# Satwik Relwani — Portfolio

A personal portfolio for a Product Manager who codes. Built with Next.js 16 (App Router) + Tailwind CSS v4.

Layout inspired by [Sanjay Menon's portfolio](https://sanjaymenon.framer.website/), rebuilt from scratch with a custom **bold red** editorial identity, scroll-reveal motion, a skills marquee, and a testimonials slider.

## Add your photo
Save your photo to `public/satwik.jpg` (overwrite the placeholder). It's used in the hero avatar and the About section. Recommended: portrait orientation, ~800×1000px or larger.

## Stack
- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4 (CSS-based theme tokens in `app/globals.css`)
- Fonts: Fraunces (display serif), Inter (body), Space Mono (labels)

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Two design options
- **`/`** — minimal editorial layout (Sanjay-Menon-inspired), red palette, scroll reveals + testimonials slider.
- **`/curious`** — bold "Driven by Curiosity" layout (Adarsh-Shandilya-inspired): aurora red gradient + particles, scroll-scrubbed word highlighting, morphing pill→••• nav, glass chips, floating iridescent décor, 3 work cards, and a giant "Curious?" watermark. Fonts: Instrument Serif + Geist.

Pick whichever you prefer; the other route can be deleted.

## Where things live
- `app/page.tsx` — all page sections (Hero, What I Do, Work, About, Experience, Footer)
- `components/Nav.tsx` — sticky nav (client component)
- `lib/content.ts` — **all editable content** (bio, projects, experience, links)
- `app/globals.css` — color palette + typography tokens + animations

## Before you ship
- `lib/content.ts` → update `profile.email` (currently a placeholder `hello@satwik.dev`)
- Add real project links / live demos as they go live
- Optionally add a profile photo and testimonials section

## Deploy
Optimized for Vercel — push to a Git repo and import, or run `vercel`.
