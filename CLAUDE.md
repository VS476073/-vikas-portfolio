# Portfolio design rules (read before building or changing any page)

These 7 rules were set by the site owner. Follow every one of them.

1. **Design system**: 3 brand colours, 2 fonts, 1 spacing scale. Stay consistent.
2. **Eight-point grid**: all spacing is 8, 16, 24, 32 or 48px. Larger gaps are made only from multiples of 48 (96, 144).
3. **Typography scale**: only 3 text sizes: 48px headlines, 16px body, 14px labels on phones and laptops. On monitors wider than 1440px they grow smoothly through the tokens, up to 72 / 20 / 18px at 2560px, because the owner found the small sizes too small there. Never use one-off sizes, and never make text bigger than this at 1440px or below.
4. **60-30-10**: 60% dusk sky, 30% deep violet, 10% orange. Orange is for CTA buttons only.
5. **Three.js hero**: floating 3D orbs that respond to the cursor, behind a normal flat photo. Never tilt, turn or bend the photo (it made the face look stretched), never show a different crop while loading, and never let an orb touch the face. Orbs are violet at night and pale in the day. No card behind the photo and no name card on it (the owner asked for both to be removed).
6. **GSAP ScrollTrigger**: a cinematic scroll transition from night to day.
7. **Micro interactions**: every button has smooth hover, press and success states.

## Where the rules live in the code

- Colours, type sizes and spacing: tokens in `src/app/globals.css`. Use `text-headline`, `text-body`, `text-label`; do not use Tailwind's `text-sm`, `text-xl` etc.
- Buttons: always use `src/components/Button.tsx`, so hover, press and success states stay the same everywhere.
- Photo: `src/components/Portrait.tsx`. 3D orbs: `src/components/PortraitScene.tsx`. Night to day: `src/components/NightToDay.tsx`.
- Content: `src/data/portfolio.ts`. Never invent clients, testimonials, numbers or claims.

## Other owner preferences

- No green theme. No coloured background behind the profile photo in the cut-out image itself.
- Keep the GitHub and LinkedIn icons visible.
- Respect `prefers-reduced-motion`, keep text contrast at 4.5:1 or better, and check 390px, 1440px, 1920px and 2560px widths.
- This repository is public. Keep real personal details and photos out of it; `src/data/portfolio.ts` and `public/` hold placeholders only.
