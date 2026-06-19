"use client";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      className="
        fixed top-5 left-5 z-50
        w-10 h-10 flex items-center justify-center
        rounded-full
        bg-white/90 dark:bg-slate-900/85
        border border-slate-200 dark:border-slate-700/70
        shadow-lg shadow-slate-200/60 dark:shadow-black/40
        backdrop-blur-md
        hover:scale-110 transition-transform
      "
      aria-label="Toggle dark mode"
    >
      <span className="text-base leading-none select-none">
        {theme === "dark" ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
