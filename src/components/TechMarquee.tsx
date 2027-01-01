import { marqueeTech } from "../data/portfolio";

/** Endless sideways strip of technologies. The list is repeated once so the loop has no jump. */
export default function TechMarquee() {
  return (
    <section aria-label="Technologies I ship with" className="py-8 lg:py-12">
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="animate-marquee flex w-max">
          {[...marqueeTech, ...marqueeTech].map((tech, i) => (
            <li
              key={`${tech}-${i}`}
              aria-hidden={i >= marqueeTech.length ? true : undefined}
              className="px-6 font-display text-body font-bold text-muted lg:px-8"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
