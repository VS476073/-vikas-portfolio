# Vikas Saini - Portfolio

My personal portfolio website, built with Next.js 15, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
git clone https://github.com/VS476073/-vikas-portfolio.git
cd ./-vikas-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where to update content

All section files are in `src/components/sections/`.

| Content | File |
|---|---|
| Intro and role | `HomeSection.tsx` |
| Experience and education | `AboutSection.tsx` |
| Projects | `ProjectsSection.tsx` |
| Skills | `SkillsSection.tsx` |
| Contact details and social links | `ContactSection.tsx` |
| Blog posts | `BlogSection.tsx` (the Blog tab appears once there is a post) |

The site icon is in `src/app/`: `favicon.ico`, `icon.svg` and `apple-icon.png`.

## Contact form

The site has no backend. The contact form opens the visitor's email app with the message filled in.

## Deployment

The site is deployed on Vercel.
