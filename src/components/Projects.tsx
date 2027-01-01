"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Github, Landmark, LayoutGrid, School, type LucideIcon } from "lucide-react";
import { Project, projectFilters, projects } from "../data/portfolio";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

const art: Record<number, LucideIcon> = { 1: Camera, 2: LayoutGrid, 3: School, 4: Landmark };

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const Icon = art[project.id] ?? LayoutGrid;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={featured ? "lg:col-span-full" : ""}
    >
      <article
        className={`group grid h-full overflow-hidden rounded-[24px] bg-dusk-light ${
          featured ? "lg:grid-cols-[1fr_2fr]" : "grid-rows-[auto_1fr]"
        }`}
      >
        {/* Decorative sky panel: the moon slides behind the glass tile on hover. */}
        <div
          aria-hidden="true"
          className={`relative grid h-36 place-items-center overflow-hidden bg-violet ${featured ? "lg:h-full lg:min-h-48" : ""}`}
        >
          <span className="size-36 [grid-area:1/1] -translate-x-12 -translate-y-6 rounded-full bg-dusk/40 transition-transform duration-700 ease-out group-hover:translate-x-12 group-hover:translate-y-6" />
          <span className="glass relative grid size-20 [grid-area:1/1] place-items-center rounded-[24px] text-dusk transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110">
            <Icon className="size-8" strokeWidth={1.5} />
          </span>
        </div>

        <div className="flex flex-col gap-4 p-6 lg:p-8">
          <div>
            <h3 className="font-display text-body font-bold">{project.title}</h3>
            <p className="text-label text-muted">{project.period}</p>
          </div>
          <p>{project.description}</p>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="flex h-8 items-center rounded-[16px] bg-dusk px-4 text-label font-medium">
                {t}
              </li>
            ))}
          </ul>
          {project.github && (
            <Button
              href={project.github}
              external
              variant="solid"
              icon={Github}
              successLabel="Opened"
              className="mt-auto self-start"
            >
              View code
              <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
            </Button>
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
    <section id="projects" className="wrap py-12">
      <SectionHeading title="Projects">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <Button
              key={f.key}
              pressed={filter === f.key}
              variant={filter === f.key ? "solid" : "quiet"}
              onPress={() => setFilter(f.key)}
            >
              {f.label}
            </Button>
          ))}
        </div>
      </SectionHeading>

      <motion.ul layout className="grid gap-4 lg:grid-cols-2 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} featured={p.category === "work" || visible.length === 1 || (filter === "all" && i === visible.length - 1)} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
