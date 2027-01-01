import { BadgeCheck } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="wrap py-12 lg:py-24">
      <SectionHeading title="What I do">
        <p className="max-w-[560px] text-muted">
          From database to deployment, I own features end to end and keep them running.
        </p>
      </SectionHeading>

      <ul className="grid gap-4 lg:grid-cols-2 lg:gap-8">
        {skillGroups.map((group, i) => (
          <li key={group.label}>
            <Reveal delay={(i % 2) * 0.1} className="h-full">
              <article className="group flex h-full flex-col gap-4 rounded-[24px] bg-dusk-light p-6 transition-colors duration-500 hover:bg-violet hover:text-dusk lg:p-12">
                <h3 className="font-display text-body font-bold">{group.title}</h3>
                <p className="text-label text-muted transition-colors duration-500 group-hover:text-muted-night">
                  {group.blurb}
                </p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-4 lg:pt-8">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-[16px] bg-dusk px-4 py-2 text-label font-medium text-violet"
                    >
                      {skill.name}
                      {skill.assessed && (
                        <>
                          <BadgeCheck className="size-6" aria-hidden="true" />
                          <span className="sr-only">(LinkedIn Skill Assessment passed)</span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-2 text-label text-muted">
        <BadgeCheck className="size-6 shrink-0" aria-hidden="true" />
        Verified through LinkedIn Skill Assessments
      </p>
    </section>
  );
}
