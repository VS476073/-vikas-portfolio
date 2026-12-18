"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  // The red line "draws" down the timeline as it scrolls through the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section
      id="experience"
      className="mx-auto grid max-w-[1240px] gap-10 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28"
    >
      <Reveal>
        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
          Experience and education
        </h2>
      </Reveal>

      <ol ref={ref} className="relative pl-9">
        <span aria-hidden="true" className="absolute bottom-2 left-[8px] top-2 w-0.5 bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-2 left-[8px] top-2 w-0.5 origin-top bg-brand"
          style={{ scaleY: draw }}
        />
        {timeline.map((item, i) => (
          <li key={item.title} className="relative pb-11 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-9 top-1 size-[18px] rounded-full border-4 border-brand bg-bg"
            />
            <Reveal delay={i * 0.08}>
              <p className="text-sm font-semibold text-brand-ink">{item.year}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold">{item.title}</h3>
              <p className="mt-1 font-semibold text-muted">{item.company}</p>
              <p className="mt-2 max-w-[560px] leading-relaxed text-muted">{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
