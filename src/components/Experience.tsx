"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  // The line "draws" down the timeline as it scrolls through the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="wrap py-12 lg:py-24">
      <SectionHeading title="Experience" />
      <ol ref={ref} className="relative flex flex-col gap-12">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 rounded-full bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1 origin-top rounded-full bg-violet"
          style={{ scaleY: draw }}
        />
        {timeline.map((item) => (
          <li key={item.title} className="pl-6 lg:pl-12">
            <Reveal className="grid gap-2 lg:grid-cols-[1fr_2fr] lg:gap-8">
              <p className="text-label text-muted">{item.year}</p>
              <div>
                <h3 className="font-display text-body font-bold">{item.title}</h3>
                <p className="text-label text-muted">{item.company}</p>
                <p className="mt-4 max-w-[800px]">{item.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
