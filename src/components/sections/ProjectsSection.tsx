"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Github } from "lucide-react";

interface Project {
  id: number;
  title: string;
  period: string;
  description: string;
  github?: string;
  tech: string[];
  category: "work" | "personal" | "college";
}

const projects: Project[] = [
  {
    id: 1,
    title: "CoolR Group",
    period: "Aug 2022 – Present · Spraxa Solutions",
    description: "Point-of-sale camera and SaaS solution that helps consumer goods companies with sales execution.",
    tech: ["C#", ".NET Framework", "React.js", "Node.js", "Azure Functions", "Azure Service Bus", "SQL Server", "PostgreSQL", "Elasticsearch"],
    category: "work",
  },
  {
    id: 2,
    title: "Portfolio Website",
    period: "Personal project",
    description: "This website, with animated sections, a dark mode and a responsive layout.",
    github: "https://github.com/VS476073/-vikas-portfolio",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    category: "personal",
  },
  {
    id: 3,
    title: "College Management System",
    period: "College project",
    description: "Built during my B.Tech, alongside .NET training at Ducat, Ghaziabad.",
    tech: ["ASP.NET", "MVC"],
    category: "college",
  },
  {
    id: 4,
    title: "Bank Management System",
    period: "College project",
    description: "Built during my B.Tech, alongside .NET training at Ducat, Ghaziabad.",
    tech: ["ASP.NET", "MVC"],
    category: "college",
  },
];

const categories = [
  { key: "all", label: "All Projects" },
  { key: "work", label: "Work" },
  { key: "personal", label: "Personal" },
  { key: "college", label: "College" },
];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects = projects.filter(
    (project) => selectedCategory === "all" || project.category === selectedCategory
  );

  return (
    <div className="min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          My Projects
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Work, personal and college projects
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-4 mb-12"
      >
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setSelectedCategory(category.key)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              selectedCategory === category.key
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {category.label}
          </button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <motion.div layout className="grid md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="group flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              <div className="relative h-32 bg-gradient-to-br from-blue-500 to-purple-600">
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
                  {project.title.charAt(0)}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400 mb-2">{project.period}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
