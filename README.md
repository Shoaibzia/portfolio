# Muhammad Shoaib Zia | Portfolio

Personal portfolio site, built with Next.js and styled like an engineering drawing.

**Live site:** https://shoaibziadev.vercel.app

## Built with

- Next.js
- React
- TypeScript
- Tailwind CSS
- Deployed on Vercel

## Run it locally

```bash
git clone https://github.com/Shoaibzia/portfolio
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To check a production build:

```bash
npm run build
npm run start
```

## Project structure

```
portfolio/
├── app/
│   ├── layout.tsx        Root layout and page metadata
│   ├── page.tsx          Puts the sections together
│   ├── globals.css       Global styles and colour theme
│   └── favicon.ico
├── components/
│   ├── Nav.tsx           Top navigation and mobile menu
│   ├── Hero.tsx          Intro section
│   ├── SchematicDiagram.tsx   Diagram shown in the hero
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Notes.tsx         Education and languages
│   ├── Footer.tsx        Contact section
│   ├── PageLoader.tsx    Loading screen
│   ├── Reveal.tsx        Scroll animation wrapper
│   ├── DotBackground.tsx Background pattern
│   └── BackToTop.tsx     Back to top button (currently disabled)
├── lib/
│   └── data.ts           All site content
└── public/
    └── shoaibZiaFullStack.pdf   CV used by the Resume buttons
```

## Updating the content

All the text on the site comes from `lib/data.ts`: profile, skills, experience, projects and education. Edit that file and the sections update.

To replace the CV, put the new PDF in `public/` with the same filename. If you use a different name, update the links in `components/Nav.tsx` and `components/Hero.tsx`.

## Deployment

The site is hosted on Vercel and connected to this repository. Each push to the connected branch triggers a new deployment.

## Contact

shoaibzia42@gmail.com | [LinkedIn](https://www.linkedin.com/in/muhammad-shoaib-zia-5992b820b/)
