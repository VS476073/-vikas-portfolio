"use client";
import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sky } from "../lib/sky";

gsap.registerPlugin(ScrollTrigger);

// Fixed "random" star field, so server and browser draw the same sky.
// Small and few, and none behind the header or the headline, where they would look like specks on the letters.
const stars = Array.from({ length: 90 }, (_, i) => {
  const rand = (n: number) => (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1);
  return {
    x: Math.round(rand(i + 1) * 1440),
    y: Math.round(rand(i + 101) * 620),
    r: rand(i + 201) > 0.85 ? 1.75 : 1,
  };
}).filter(({ x, y }) => y > 72 && !(x < 720 && y > 300 && y < 620));
// Stars twinkle in three groups. Each group is one layer, so the browser only fades layers and never repaints the sky.
const starLayers = ["star-a", "star-b", ""].map((cls, n) => ({ cls, stars: stars.filter((_, i) => i % 3 === n) }));

const ridges = [
  "M0 150 C180 60 320 120 480 90 S800 10 980 80 1280 130 1440 50 V320 H0Z",
  "M0 200 C160 140 300 210 520 160 S860 110 1040 170 1300 190 1440 130 V320 H0Z",
  "M0 250 C220 200 420 270 680 230 S1120 200 1440 250 V320 H0Z",
];

const mix = (violet: number) => `color-mix(in srgb, var(--violet) ${violet}%, var(--dusk))`;
const ridgeTints = [
  { night: mix(88), day: mix(20) },
  { night: mix(94), day: mix(11) },
  { night: mix(100), day: "var(--dusk)" },
];

/** One line of hills: the night colour with the day colour fading in on top. */
function Ridge({ i }: { i: number }) {
  return (
    <div data-ridge={i} className="absolute inset-x-0 bottom-0 h-[32%] will-change-transform">
      {(["night", "day"] as const).map((time) => (
        <svg
          key={time}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          data-daylight={time === "day" ? "" : undefined}
          data-dark-ridge={time === "night" ? "" : undefined}
          className={`absolute inset-0 size-full ${time === "day" ? "opacity-0 will-change-[opacity]" : ""}`}
        >
          <path d={ridges[i]} fill={ridgeTints[i][time]} />
        </svg>
      ))}
    </div>
  );
}

/**
 * Cinematic opening: the stage stays pinned while scrolling turns night into day.
 * Children marked data-night leave with the night; children marked data-day arrive with the day.
 * With reduced motion (or a very short screen) nothing is pinned and both blocks simply stack.
 */
export default function NightToDay({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const setDay = (day: boolean) => {
      const next = day ? "day" : "night";
      if (html.dataset.sky !== next) html.dataset.sky = next;
    };
    const mm = gsap.matchMedia(el);

    mm.add("(prefers-reduced-motion: no-preference) and (min-height: 600px)", () => {
      const sync = (self: ScrollTrigger) => {
        sky.progress = self.progress;
        setDay(self.progress > 0.55);
      };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: sync,
          onRefresh: sync,
        },
      });
      tl.to("[data-night]", { yPercent: -24, autoAlpha: 0, duration: 0.3, ease: "power1.in" }, 0.08)
        .to("[data-stars]", { autoAlpha: 0, yPercent: -12, duration: 0.45 }, 0.1)
        .to("[data-moon]", { y: "64vh", x: "-8vw", duration: 0.5, ease: "power1.in" }, 0)
        .fromTo("[data-glow]", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.18)
        .to("[data-glow]", { opacity: 0, duration: 0.25 }, 0.6)
        .fromTo("[data-daylight]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.32)
        .fromTo("[data-sun]", { y: "56vh" }, { y: 0, duration: 0.56, ease: "power2.out" }, 0.34)
        .fromTo("[data-sun]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.3)
        .fromTo("[data-ridge='0']", { y: 48 }, { y: 0, duration: 0.9 }, 0)
        .fromTo("[data-ridge='1']", { y: 24 }, { y: 0, duration: 0.9 }, 0)
        .fromTo(
          "[data-day]",
          { autoAlpha: 0, y: 96 },
          { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.2, ease: "power2.out" },
          0.42
        )
        .set("[data-dark-ridge]", { autoAlpha: 0 }, 0.74) // fully covered by now; hiding it avoids a dark hairline
        .to({}, { duration: 0.1 }); // a short hold on the finished day
      return () => {
        sky.progress = 0;
      };
    });

    mm.add("(prefers-reduced-motion: reduce), (max-height: 599.98px)", () => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom 72px",
        onUpdate: (s) => setDay(s.progress >= 1),
        onRefresh: (s) => setDay(s.progress >= 1),
      });
    });

    return () => {
      mm.revert();
      delete html.dataset.sky;
    };
  }, []);

  return (
    <section ref={root} id="home" className="relative bg-violet text-dusk cine:h-[220svh]">
      <div className="relative overflow-hidden cine:sticky cine:top-0 cine:h-svh">
        <div aria-hidden="true" className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(${mix(100)} 30%, ${mix(74)})` }}
          />
          <div data-stars className="absolute inset-0 will-change-transform">
            {starLayers.map((layer) => (
              <svg
                key={layer.cls}
                viewBox="0 0 1440 900"
                preserveAspectRatio="xMidYMin slice"
                className={`absolute inset-0 size-full ${layer.cls}`}
              >
                {layer.stars.map((s) => (
                  <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} fill="var(--dusk)" />
                ))}
              </svg>
            ))}
          </div>
          <div
            data-glow
            className="absolute inset-0 opacity-0 will-change-[opacity]"
            style={{ background: `radial-gradient(90% 70% at 62% 88%, ${mix(12)}, ${mix(46)} 45%, transparent)` }}
          />
          <div
            data-moon
            className="absolute right-[6%] top-[41%] size-24 max-lg:scale-50 lg:top-[14%] rounded-full will-change-transform"
            style={{ boxShadow: "inset -20px -12px 0 0 var(--dusk), 0 0 96px 0 color-mix(in srgb, var(--dusk) 24%, transparent)" }}
          />
          <div
            data-daylight
            className="absolute inset-0 opacity-0 will-change-[opacity]"
            style={{ background: "linear-gradient(var(--dusk) 30%, var(--dusk-light))" }}
          />
          <div data-sun className="absolute -right-36 top-[40%] hidden size-96 opacity-0 max-lg:scale-75 lg:-right-8 lg:-top-4 cine:block will-change-transform">
            <div
              className="size-full rounded-full"
              style={{ background: "radial-gradient(circle, white 20%, color-mix(in srgb, white 40%, transparent) 22%, transparent 70%)" }}
            />
          </div>
          <Ridge i={0} />
          <Ridge i={1} />
        </div>
        {children}
        {/* The nearest hill rolls in front of the photo, so it stands in the scene instead of ending in a cut line. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Ridge i={2} />
        </div>
      </div>
    </section>
  );
}
