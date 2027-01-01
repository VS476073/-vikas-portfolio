# Portfolio design rules (read before building or changing any page)

These 7 rules were set by the site owner. Follow every one of them.

1. **Design system**: 3 brand colours, 2 fonts, 1 spacing scale. Stay consistent.
2. **Eight-point grid**: all spacing is 8, 16, 24, 32 or 48px. Larger gaps are made only from multiples of 48 (96, 144).
3. **Typography scale**: 4 text sizes, taken from published systems (Material 3, Primer, Bootstrap), headline / title / body / label: phones 36 / 28 / 16 / 14px, laptops 48 / 32 / 16 / 14px, monitors from 1920px 56 / 40 / 18 / 16px. Only the hero uses headline; section titles use title. The page is at most 1280px wide, 1440px on monitors. The owner found 14 / 16px too small and 18 / 20 / 72px too big on a 2560px monitor, so do not drift from this. Never use one-off sizes.
4. **60-30-10**: 60% dusk sky, 30% deep violet, 10% orange. Orange is for CTA buttons only.
5. **Three.js hero**: floating 3D orbs that respond to the cursor, behind a normal flat photo. Never tilt, turn or bend the photo (it made the face look stretched), never show a different crop while loading, and never let an orb touch the face. Never show the photo taller than 640px: the original has only about 645 real pixels from head to waist, so bigger is blurry. Orbs are violet at night and pale in the day. No card behind the photo and no name card on it (the owner asked for both to be removed).
6. **GSAP ScrollTrigger**: a cinematic scroll transition from night to day.
7. **Micro interactions**: every button has smooth hover, press and success states.

## Where the rules live in the code

- Colours, type sizes and spacing: tokens in `src/app/globals.css`. Use `text-headline`, `text-title`, `text-body`, `text-label`; do not use Tailwind's `text-sm`, `text-xl` etc.
- Buttons: always use `src/components/Button.tsx`, so hover, press and success states stay the same everywhere.
- Photo: `src/components/Portrait.tsx`. 3D orbs: `src/components/PortraitScene.tsx`. Night to day: `src/components/NightToDay.tsx`.
- Content: `src/data/portfolio.ts`. Never invent clients, testimonials, numbers or claims.

## Other owner preferences

- No green theme. No coloured background behind the profile photo in the cut-out image itself.
- Keep the GitHub and LinkedIn icons visible.
- Respect `prefers-reduced-motion`, keep text contrast at 4.5:1 or better, and check 390px, 1440px, 1920px and 2560px widths.
- This repository is public. Keep real personal details and photos out of it; `src/data/portfolio.ts` and `public/` hold placeholders only.
