"use client";
import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sky } from "../lib/sky";

gsap.registerPlugin(ScrollTrigger);

// Fixed "random" star field, so server and browser draw the same sky.
const stars = Array.from({ length: 90 }, (_, i) => {
  const rand = (n: number) => (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1);
  return {
    x: Math.round(rand(i + 1) * 1440),
    y: Math.round(rand(i + 101) * 620),
    r: rand(i + 201) > 0.85 ? 2.5 : 1.25,
    cls: i % 3 === 0 ? "star-a" : i % 3 === 1 ? "star-b" : "",
  };
});

const ridges = [
  "M0 150 C180 60 320 120 480 90 S800 10 980 80 1280 130 1440 50 V320 H0Z",
  "M0 200 C160 140 300 210 520 160 S860 110 1040 170 1300 190 1440 130 V320 H0Z",
  "M0 250 C220 200 420 270 680 230 S1120 200 1440 250 V320 H0Z",
];

function Hills({ tints }: { tints: string[] }) {
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[32%] w-full">
      {ridges.map((d, i) => (
        <path key={d} d={d} fill={tints[i]} data-ridge={i} />
      ))}
    </svg>
  );
}

const mix = (violet: number) => `color-mix(in srgb, var(--violet) ${violet}%, var(--dusk))`;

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
      html.dataset.sky = day ? "day" : "night";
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
          scrub: 0.8,
          onUpdate: sync,
          onRefresh: sync,
        },
      });
      tl.to("[data-night]", { yPercent: -24, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0.08)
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
          0.46
        )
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
    <section ref={root} id="home" className="relative bg-violet text-dusk cine:h-[240svh]">
      <div className="relative overflow-hidden cine:sticky cine:top-0 cine:h-svh">
        <div aria-hidden="true" className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(${mix(100)} 30%, ${mix(74)})` }}
          />
          <svg
            data-stars
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMin slice"
            className="absolute inset-0 size-full"
          >
            {stars.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} className={s.cls} fill="var(--dusk)" />
            ))}
          </svg>
          <div
            data-glow
            className="absolute inset-0 opacity-0"
            style={{ background: `radial-gradient(90% 70% at 62% 88%, ${mix(12)}, ${mix(46)} 45%, transparent)` }}
          />
          <div
            data-moon
            className="absolute right-[6%] top-[41%] size-24 max-lg:scale-50 lg:top-[14%] rounded-full"
            style={{ boxShadow: "inset -20px -12px 0 0 var(--dusk), 0 0 96px 0 color-mix(in srgb, var(--dusk) 24%, transparent)" }}
          />
          <div
            data-daylight
            className="absolute inset-0 opacity-0"
            style={{ background: "linear-gradient(var(--dusk) 30%, var(--dusk-light))" }}
          />
          <div data-sun className="absolute -right-36 top-[40%] hidden size-96 opacity-0 max-lg:scale-75 lg:-right-8 lg:top-[4%] cine:block">
            <div
              className="size-full rounded-full"
              style={{ background: "radial-gradient(circle, white 20%, color-mix(in srgb, white 40%, transparent) 22%, transparent 70%)" }}
            />
          </div>
          <Hills tints={[mix(88), mix(94), mix(100)]} />
          <div data-daylight className="absolute inset-0 opacity-0">
            <Hills tints={[mix(20), mix(11), "var(--dusk)"]} />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
