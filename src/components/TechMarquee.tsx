import { marqueeTech } from "../data/portfolio";

/** Endless sideways strip of technologies. The list is repeated once so the loop has no jump. */
export default function TechMarquee() {
  return (
    <section aria-label="Technologies I ship with" className="border-y border-line py-6">
      <div className="mx-auto flex max-w-[1240px] items-center gap-8 px-6">
        <p className="hidden shrink-0 text-sm text-muted md:block">Technologies I ship with</p>
        <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="animate-marquee flex w-max gap-12">
            {[...marqueeTech, ...marqueeTech].map((tech, i) => (
              <li
                key={`${tech}-${i}`}
                aria-hidden={i >= marqueeTech.length ? true : undefined}
                className="font-display text-xl font-bold text-muted/70 transition-colors hover:text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
