# Tanvir Hasan Serazy — Portfolio

Personal portfolio for Tanvir Hasan Serazy, front-end engineer based in Dhaka, Bangladesh.

Built with **Next.js 16** (App Router), **Tailwind CSS 4** and **GSAP** (ScrollTrigger), using **bun**.

## Run it

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # production build
bun run lint
```

## Structure

- `src/app` — layout, global styles, page
- `src/components/sections` — Hero, About, Skills, MarqueeBand, Experience, Work, Contact, Footer
- `src/components/motion` — shared GSAP motion system (`effects.ts`) and the `MotionSection` wrapper
- `src/data/profile.ts` — all site content (text, links, skills, experience, projects)
- `public/` — photo, project screenshots, resume

## Motion system

Sections opt into animations with data attributes, e.g. `data-anim="lines"` (intro timeline),
`data-reveal="stagger"` (on scroll), `data-scrub="parallax"`, `data-hscroll` (pinned horizontal
scroll), `data-stack` (stacking cards), `data-marquee`, plus `data-magnetic` / `data-tilt` /
`data-parallax` for pointer effects. See `src/components/motion/effects.ts`.
Animations are skipped for visitors who prefer reduced motion.
