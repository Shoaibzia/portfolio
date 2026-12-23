# Muhammad Shoaib Zia — Portfolio

A personal portfolio site for **Muhammad Shoaib Zia, Senior Full Stack Developer**, built with [Next.js](https://nextjs.org) (App Router) and [Tailwind CSS v4](https://tailwindcss.com).

The design is built around an **architectural blueprint** concept — sections are laid out like drawing sheets, complete with a title block, a revision-history table for work experience, numbered project sheets, corner tick marks, a dot-grid backdrop, and a schematic diagram of the tech stack.

## Features

- **Next.js 16 App Router** with TypeScript
- **Tailwind CSS v4** using the CSS-based `@theme` token system (colors, fonts defined as CSS variables in `app/globals.css`)
- **Self-hosted fonts** via `@fontsource` (Space Grotesk, Inter, JetBrains Mono) — no external font requests at runtime
- **Animated schematic diagram** — signal dots travel along dashed connector lines showing how the stack fits together (Client → Frontend → API Layer → Backend/CMS → Users)
- **Twinkling dot-grid background** — a `<canvas>` starfield-style layer that redraws each frame, with a subset of dots randomly fading in and out, occasionally flashing an accent color
- **Full-page loader** — a blueprint-styled loading screen (rotating compass, live progress percentage, progress bar) that gates the site and reveals it with a fade/slide-in animation once assets finish loading
- **Scroll-reveal animations** on each section via an `IntersectionObserver`-based `Reveal` component
- **Fully responsive**, with a mobile nav menu
- **Accessible**: visible focus states, `aria-label`s on decorative SVGs, `prefers-reduced-motion` support throughout (all animations/transitions collapse to near-instant when the user has reduced motion enabled)
- **Downloadable résumé** — served as a static PDF at `/resume.pdf`, linked from the nav and hero

## Project structure

```
app/
  layout.tsx        Root layout — fonts, DotBackground, PageLoader
  page.tsx           Assembles all sections
  globals.css         Design tokens, blueprint utilities, animations
components/
  Nav.tsx             Sticky nav with sheet-index style links + mobile menu
  Hero.tsx            Intro, summary, title block strip
  SchematicDiagram.tsx  Animated SVG stack diagram
  Skills.tsx          "Materials schedule" style skills grid
  Experience.tsx       "Revision history" style work timeline
  Projects.tsx         Numbered project sheets (A-101, A-102...)
  Notes.tsx            Education & certifications
  Footer.tsx           Contact / "approval stamp" block
  DotBackground.tsx    Canvas-based twinkling dot-grid background
  PageLoader.tsx        Full-page loading screen + reveal transition
  Reveal.tsx            Scroll-triggered fade/slide-up wrapper
lib/
  data.ts             All resume content (profile, skills, experience, projects, education, certifications) in one place
public/
  resume.pdf           Downloadable one-page résumé
```

To update the site's content (name, role, skills, experience, projects, etc.), edit `lib/data.ts` — nothing else needs to change.

## Getting Started

Install dependencies, then run the development server:

```bash
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build

```bash
npm run build
npm run start
```

## Deploy on Vercel

The easiest way to deploy this app is with the [Vercel Platform](https://vercel.com/new), from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
