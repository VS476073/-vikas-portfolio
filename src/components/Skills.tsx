import { BadgeCheck } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1240px] px-6 py-24 lg:py-28">
      <SectionHeading title="What I can do for your team">
        <p className="max-w-[380px] leading-relaxed text-muted">
          From database to deployment, I own features end to end and keep them running.
        </p>
      </SectionHeading>

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group, i) => (
          <li key={group.label}>
            <Reveal delay={i * 0.08} className="h-full">
              <article className="group flex h-full min-h-[280px] flex-col md:min-h-[340px] justify-between gap-10 rounded-3xl bg-soft p-7 transition duration-300 hover:-translate-y-1.5 hover:bg-band hover:text-white">
                <p className="font-display text-sm font-semibold text-muted transition-colors group-hover:text-white/70">
                  {group.label}
                </p>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight">{group.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted transition-colors group-hover:text-white/80">
                    {group.blurb}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-full bg-bg px-3 py-1.5 text-[13px] font-semibold text-ink ring-1 ring-line"
                      >
                        {skill.name}
                        {skill.assessed && (
                          <>
                            <BadgeCheck className="size-3.5 text-brand-ink" aria-hidden="true" />
                            <span className="sr-only">(LinkedIn Skill Assessment passed)</span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-2 text-sm text-muted">
        <BadgeCheck className="size-4 text-brand-ink" aria-hidden="true" />
        Verified through LinkedIn Skill Assessments
      </p>
    </section>
  );
}
