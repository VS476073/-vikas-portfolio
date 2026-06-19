"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const skillBadge: Record<string, { abbr: string; bg: string; text: string }> = {
  "React":        { abbr: "⚛",   bg: "bg-cyan-100 dark:bg-cyan-900/40",      text: "text-cyan-700 dark:text-cyan-300" },
  "Next.js":      { abbr: "▲",   bg: "bg-slate-200 dark:bg-slate-700",        text: "text-slate-700 dark:text-slate-200" },
  "TypeScript":   { abbr: "TS",  bg: "bg-blue-100 dark:bg-blue-900/40",       text: "text-blue-700 dark:text-blue-300" },
  "Tailwind CSS": { abbr: "TW",  bg: "bg-sky-100 dark:bg-sky-900/40",         text: "text-sky-700 dark:text-sky-300" },
  "Vue.js":       { abbr: "V",   bg: "bg-emerald-100 dark:bg-emerald-900/40", text: "text-emerald-700 dark:text-emerald-300" },
  "HTML/CSS":     { abbr: "🌐",  bg: "bg-orange-100 dark:bg-orange-900/40",   text: "text-orange-700 dark:text-orange-300" },
  "Node.js":      { abbr: "⬡",   bg: "bg-green-100 dark:bg-green-900/40",     text: "text-green-700 dark:text-green-300" },
  "Express.js":   { abbr: "Ex",  bg: "bg-slate-200 dark:bg-slate-700",        text: "text-slate-700 dark:text-slate-200" },
  "Python":       { abbr: "Py",  bg: "bg-yellow-100 dark:bg-yellow-900/40",   text: "text-yellow-700 dark:text-yellow-300" },
  "PostgreSQL":   { abbr: "PG",  bg: "bg-indigo-100 dark:bg-indigo-900/40",   text: "text-indigo-700 dark:text-indigo-300" },
  "MongoDB":      { abbr: "🍃",  bg: "bg-green-100 dark:bg-green-900/40",     text: "text-green-700 dark:text-green-300" },
  "REST APIs":    { abbr: "API", bg: "bg-purple-100 dark:bg-purple-900/40",   text: "text-purple-700 dark:text-purple-300" },
  "Git":          { abbr: "Git", bg: "bg-orange-100 dark:bg-orange-900/40",   text: "text-orange-700 dark:text-orange-300" },
  "Docker":       { abbr: "🐳",  bg: "bg-blue-100 dark:bg-blue-900/40",       text: "text-blue-700 dark:text-blue-300" },
  "AWS":          { abbr: "☁️",  bg: "bg-amber-100 dark:bg-amber-900/40",     text: "text-amber-700 dark:text-amber-300" },
  "CI/CD":        { abbr: "⚙️",  bg: "bg-slate-200 dark:bg-slate-700",        text: "text-slate-600 dark:text-slate-300" },
  "Linux":        { abbr: "🐧",  bg: "bg-slate-200 dark:bg-slate-700",        text: "text-slate-600 dark:text-slate-300" },
  "Nginx":        { abbr: "Nx",  bg: "bg-green-100 dark:bg-green-900/40",     text: "text-green-700 dark:text-green-300" },
  "GraphQL":      { abbr: "GQL", bg: "bg-pink-100 dark:bg-pink-900/40",       text: "text-pink-700 dark:text-pink-300" },
  "WebSocket":    { abbr: "WS",  bg: "bg-violet-100 dark:bg-violet-900/40",   text: "text-violet-700 dark:text-violet-300" },
  "PWA":          { abbr: "PWA", bg: "bg-indigo-100 dark:bg-indigo-900/40",   text: "text-indigo-700 dark:text-indigo-300" },
  "Testing":      { abbr: "✓",   bg: "bg-green-100 dark:bg-green-900/40",     text: "text-green-700 dark:text-green-300" },
  "SEO":          { abbr: "SEO", bg: "bg-orange-100 dark:bg-orange-900/40",   text: "text-orange-700 dark:text-orange-300" },
  "Performance":  { abbr: "⚡",  bg: "bg-yellow-100 dark:bg-yellow-900/40",   text: "text-yellow-700 dark:text-yellow-300" },
};

const skillCategories = [
  {
    name: "Frontend", icon: "🎨",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React", level: 95 }, { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 88 }, { name: "Tailwind CSS", level: 92 },
      { name: "Vue.js", level: 85 }, { name: "HTML/CSS", level: 98 },
    ],
  },
  {
    name: "Backend", icon: "⚙️",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", level: 90 }, { name: "Express.js", level: 88 },
      { name: "Python", level: 85 }, { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 80 }, { name: "REST APIs", level: 92 },
    ],
  },
  {
    name: "DevOps & Cloud", icon: "☁️",
    color: "from-violet-500 to-purple-500",
    skills: [
      { name: "Git", level: 95 }, { name: "Docker", level: 75 },
      { name: "AWS", level: 70 }, { name: "CI/CD", level: 78 },
      { name: "Linux", level: 80 }, { name: "Nginx", level: 72 },
    ],
  },
  {
    name: "Other Tech", icon: "🔧",
    color: "from-orange-500 to-rose-500",
    skills: [
      { name: "GraphQL", level: 75 }, { name: "WebSocket", level: 80 },
      { name: "PWA", level: 85 }, { name: "Testing", level: 78 },
      { name: "SEO", level: 82 }, { name: "Performance", level: 80 },
    ],
  },
];

const stats = [
  { value: "5+",  label: "Years Experience", color: "text-blue-600 dark:text-blue-400" },
  { value: "50+", label: "Projects Completed", color: "text-emerald-600 dark:text-emerald-400" },
  { value: "24",  label: "Technologies", color: "text-violet-600 dark:text-violet-400" },
  { value: "15+", label: "Happy Clients", color: "text-orange-600 dark:text-orange-400" },
];

export default function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <div className="min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
          Skills & Expertise
        </h2>
        {/* slate-600 / slate-400 — readable in both themes */}
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Technologies I work with and my proficiency across each domain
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
            {/* Category header */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{category.icon}</span>
              <div>
                {/* slate-900 / slate-100 — max contrast */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{category.name}</h3>
                <div className={`w-12 h-0.5 bg-gradient-to-r ${category.color} rounded-full mt-1`} />
              </div>
            </div>

            <div className="space-y-5">
              {category.skills.map((skill, si) => {
                const badge = skillBadge[skill.name];
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: ci * 0.1 + si * 0.04 }}
                    className="group"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2">
                        {badge && (
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-md text-xs font-bold ${badge.bg} ${badge.text}`}>
                            {badge.abbr}
                          </span>
                        )}
                        {/* slate-700 / slate-300 — clear body text */}
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className={`text-xs font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                        {skill.level}%
                      </span>
                    </div>

                    <div className="relative h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`absolute top-0 left-0 h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.9, delay: ci * 0.1 + si * 0.06, ease: "easeOut" }}
                      />
                      <AnimatePresence>
                        {hoveredSkill === skill.name && (
                          <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className={`absolute top-0 left-0 h-full bg-gradient-to-r ${category.color} rounded-full blur-sm opacity-50`}
                            style={{ width: `${skill.level}%` }}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
            className="
              text-center p-6
              bg-white/90 dark:bg-slate-900/70 backdrop-blur-sm
              rounded-2xl border border-slate-200 dark:border-slate-700/50
              shadow-sm hover:shadow-md transition-shadow
            "
          >
            <div className={`text-3xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
            {/* slate-600 / slate-400 */}
            <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
