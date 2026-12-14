"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { Home, User, Code2, Cpu, BookOpen, Mail } from "lucide-react";
import { useTabContext } from "./TabContext";
import { blogPosts } from "./sections/BlogSection";

const tabs = [
  { key: "home",     label: "Home",     icon: Home },
  { key: "about",    label: "About",    icon: User },
  { key: "projects", label: "Projects", icon: Code2 },
  { key: "skills",   label: "Skills",   icon: Cpu },
  ...(blogPosts.length > 0 ? [{ key: "blog", label: "Blog", icon: BookOpen }] : []),
  { key: "contact",  label: "Contact",  icon: Mail },
];

export default function TabNav() {
  const { activeTab, setActiveTab } = useTabContext();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = tabs.findIndex((t) => t.key === activeTab);
      if (e.key === "ArrowRight") setActiveTab(tabs[(idx + 1) % tabs.length].key);
      else if (e.key === "ArrowLeft") setActiveTab(tabs[(idx - 1 + tabs.length) % tabs.length].key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, setActiveTab]);

  return (
    <nav className="
      fixed top-5 right-5 z-50 flex gap-1 py-2 px-2.5
      rounded-2xl backdrop-blur-md
      bg-white/90 dark:bg-slate-900/85
      border border-slate-200 dark:border-slate-700/70
      shadow-lg shadow-slate-200/60 dark:shadow-black/40
    ">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            aria-current={isActive ? "page" : undefined}
            className={`
              relative flex items-center gap-1.5 px-3 py-2 rounded-xl
              text-xs font-semibold whitespace-nowrap
              focus:outline-none focus:ring-2 focus:ring-cyan-500/50
              transition-colors
              ${isActive
                ? "text-cyan-700 dark:text-cyan-400"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }
            `}
          >
            <AnimatePresence>
              {isActive && (
                <motion.span
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-xl bg-cyan-50 dark:bg-cyan-900/30 border border-cyan-200 dark:border-cyan-700/50 z-[-1]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </AnimatePresence>
            <Icon className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
