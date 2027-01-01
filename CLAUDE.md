# Portfolio design rules (read before building or changing any page)

These 7 rules were set by the site owner. Follow every one of them.

1. **Design system**: 3 brand colours, 2 fonts, 1 spacing scale. Stay consistent.
2. **Eight-point grid**: all spacing is 8, 16, 24, 32 or 48px. Larger gaps are made only from multiples of 48 (96, 144).
3. **Typography scale**: only 3 text sizes: 64px headlines, 20px body, 16px labels (the owner found the original 124/30/26 too big). They scale down on small screens through the tokens, never with one-off sizes.
4. **60-30-10**: 60% dusk sky, 30% deep violet, 10% orange. Orange is for CTA buttons only.
5. **Three.js hero**: a 3D scene with the photo and floating orbs that responds to the cursor. No card behind the photo and no name card on it (the owner asked for both to be removed).
6. **GSAP ScrollTrigger**: a cinematic scroll transition from night to day.
7. **Micro interactions**: every button has smooth hover, press and success states.

## Where the rules live in the code

- Colours, type sizes and spacing: tokens in `src/app/globals.css`. Use `text-headline`, `text-body`, `text-label`; do not use Tailwind's `text-sm`, `text-xl` etc.
- Buttons: always use `src/components/Button.tsx`, so hover, press and success states stay the same everywhere.
- 3D photo: `src/components/PortraitScene.tsx`. Night to day: `src/components/NightToDay.tsx`.
- Content: `src/data/portfolio.ts`. Never invent clients, testimonials, numbers or claims.

## Other owner preferences

- No green theme. No coloured background behind the profile photo in the cut-out image itself.
- Keep the GitHub and LinkedIn icons visible.
- Respect `prefers-reduced-motion`, keep text contrast at 4.5:1 or better, and check 390px and 1440px widths.
- This repository is public. Keep real personal details and photos out of it; `src/data/portfolio.ts` and `public/` hold placeholders only.
