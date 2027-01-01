# Developer Portfolio

A clean, responsive developer portfolio website built with Next.js 15, TypeScript, Tailwind CSS, Three.js, GSAP and Framer Motion.

> Note: This public repository uses placeholder profile data and placeholder images. Replace `src/data/portfolio.ts` and the images in `public/` with your own details to customize it.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where to update content

All text and profile settings live in one file: `src/data/portfolio.ts`.

| Content | Where in `portfolio.ts` |
|---|---|
| Name, role, email, phone, location, intro, image paths | `profile` |
| GitHub and LinkedIn links | `socials` |
| Hero numbers (years, projects, technologies) | `stats` |
| Scrolling technology strip | `marqueeTech` |
| Skills cards | `skillGroups` |
| Projects and their filters | `projects`, `projectFilters` |
| Experience and education timeline | `timeline` |

The page is built from components in `src/components/` (`Hero`, `Skills`, `Projects`, `Experience`, `Contact`, `Header`, `Footer`, `PortfolioChatbot`). Colours, text sizes and button states are defined once in `src/app/globals.css`. The design rules are in `CLAUDE.md`.

## Assets

- Placeholder hero image: `public/portrait-placeholder.png` (use a transparent cut-out, head near the top, about 1024 x 2004px)
- Placeholder avatar image: `public/avatar-placeholder.png`
- Site icons in `src/app/`: `favicon.ico`, `icon.svg` and `apple-icon.png`

## Notes

- The contact form posts to `/api/contact` (supports Resend or Gmail SMTP via environment variables, with a client-side `mailto:` fallback when unconfigured).
- The AI portfolio assistant posts to `/api/chat` using `GEMINI_API_KEY` and is grounded from `src/data/portfolio.ts`.
- Animations switch off automatically for visitors who have "reduce motion" turned on in their system settings.
