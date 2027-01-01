# Vikas Saini - Portfolio

My personal portfolio website, built with Next.js 15, TypeScript, Tailwind CSS, Three.js, GSAP and Framer Motion.

## Run locally

```bash
git clone https://github.com/VS476073/-vikas-portfolio.git
cd ./-vikas-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where to update content

All text lives in one file: `src/data/portfolio.ts`.

| Content | Where in `portfolio.ts` |
|---|---|
| Name, role, email, phone, location, intro text | `profile` |
| GitHub and LinkedIn links | `socials` |
| Hero numbers (years, projects, technologies) | `stats` |
| Scrolling technology strip | `marqueeTech` |
| Skills cards | `skillGroups` |
| Projects and their filters | `projects`, `projectFilters` |
| Experience and education timeline | `timeline` |

The page is built from components in `src/components/` (`Hero`, `Skills`, `Projects`, `Experience`, `Contact`, `Header`, `Footer`). Colours, text sizes and button states are defined once in `src/app/globals.css`. The design rules are in `CLAUDE.md`.

## Photo

The hero photo is `public/vikas-portrait.webp` (a transparent cut-out) and the small round photo is `public/vikas-avatar.webp`. `public/profile-image.png` is the original, kept as the source for new crops.

The site icon is in `src/app/`: `favicon.ico`, `icon.svg` and `apple-icon.png`.

## Notes

- The contact form has no backend. It checks the fields and opens the visitor's email app with the message filled in.
- Animations switch off automatically for visitors who have "reduce motion" turned on in their system settings.
