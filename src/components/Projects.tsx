"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github } from "lucide-react";
import { Project, ProjectCategory, projectFilters, projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const categoryStyle: Record<ProjectCategory, { label: string; art: string; tint: string }> = {
  work: { label: "Work", art: "bg-brand", tint: "bg-rose-200" },
  personal: { label: "Personal", art: "bg-teal-700", tint: "bg-teal-200" },
  college: { label: "College", art: "bg-amber-600", tint: "bg-amber-200" },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const style = categoryStyle[project.category];
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-band-card text-white ring-1 ring-white/10">
        {/* Abstract browser illustration: decorative only. */}
        <div aria-hidden="true" className={`relative h-[170px] overflow-hidden ${style.art}`}>
          <span className="absolute left-5 top-4 z-10 rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-white">
            {style.label}
          </span>
          <div className="absolute inset-x-8 bottom-[-18px] top-[60px] rounded-t-xl bg-white/95 p-3 shadow-2xl">
            <div className="flex gap-1.5">
              <span className="size-2 rounded-full bg-[#ff6159]" />
              <span className="size-2 rounded-full bg-[#ffbd2e]" />
              <span className="size-2 rounded-full bg-[#28c941]" />
            </div>
            <div className="mt-3 h-2.5 w-1/2 rounded bg-slate-200" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className={`h-14 rounded-lg ${style.tint}`} />
              <div className="h-14 rounded-lg bg-slate-100" />
              <div className="h-14 rounded-lg bg-slate-100" />
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-7">
          <p className="text-sm text-white/70">
            <span className="sr-only">{style.label}. </span>
            {project.period}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold">{project.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/80">{project.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full bg-white/10 px-3 py-1 text-[13px] font-medium">
                {t}
              </li>
            ))}
          </ul>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 self-start rounded-xl bg-white/10 px-4 text-sm font-semibold transition hover:bg-white hover:text-[#123c36]"
            >
              <Github className="size-4" aria-hidden="true" />
              View code
              <span className="sr-only">for {project.title} on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>
      </article>
    </motion.li>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="projects" className="bg-band text-white">
      <div className="mx-auto max-w-[1240px] px-6 py-24 lg:py-28">
        <SectionHeading title="Featured projects">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {projectFilters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`h-11 rounded-full px-5 text-sm font-semibold transition ${
                  filter === f.key ? "bg-white text-[#123c36]" : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </SectionHeading>

        <motion.ul layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
