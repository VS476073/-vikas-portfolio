"use client";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

const skillCategories = [
  {
    name: "Backend", icon: "⚙️",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "C#", abbr: "C#", assessed: true },
      { name: ".NET Framework", abbr: ".N" },
      { name: "Node.js", abbr: "⬡" },
    ],
  },
  {
    name: "Frontend", icon: "🎨",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React.js", abbr: "⚛", assessed: true },
      { name: "Next.js", abbr: "N" },
      { name: "TypeScript", abbr: "TS" },
      { name: "Tailwind CSS", abbr: "TW" },
    ],
  },
  {
    name: "Cloud & Workflow", icon: "☁️",
    color: "from-violet-500 to-purple-500",
    skills: [
      { name: "Azure Functions", abbr: "ƒ" },
      { name: "Azure Service Bus", abbr: "SB" },
      { name: "Vibe Coding", abbr: "AI" },
    ],
  },
  {
    name: "Databases & Search", icon: "🗄️",
    color: "from-orange-500 to-rose-500",
    skills: [
      { name: "Microsoft SQL Server", abbr: "SQL" },
      { name: "PostgreSQL", abbr: "PG" },
      { name: "Elasticsearch", abbr: "ES" },
    ],
  },
];

export default function SkillsSection() {
  return (
    <div className="min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
          Skills
        </h2>
        {/* slate-600 / slate-400 — readable in both themes */}
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Technologies I work with
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {skillCategories.map((category, ci) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: ci * 0.1 }}
            className="
              bg-white/90 dark:bg-slate-900/70
              backdrop-blur-sm rounded-2xl p-7
              border border-slate-200 dark:border-slate-700/50
              shadow-sm dark:shadow-none
              hover:border-slate-300 dark:hover:border-slate-600
              transition-colors
            "
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{category.name}</h3>
                <div className={`w-12 h-0.5 bg-gradient-to-r ${category.color} rounded-full mt-1`} />
              </div>
            </div>

            <ul className="space-y-4">
              {category.skills.map((skill, si) => (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: ci * 0.1 + si * 0.04 }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1"
                >
                  <span aria-hidden="true" className="inline-flex items-center justify-center w-9 h-7 rounded-md text-xs font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                    {skill.abbr}
                  </span>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {skill.name}
                  </span>
                  {"assessed" in skill && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      LinkedIn Skill Assessment
                    </span>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
