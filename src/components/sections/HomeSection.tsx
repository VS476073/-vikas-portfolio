"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Mail, GraduationCap, Code2 } from "lucide-react";
import { useTabContext } from "../TabContext";

const roles = [
  "Web Developer",
  "C# & .NET Developer",
  "React Developer",
];

function useTypewriter(words: string[]) {
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const word = words[wordIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (charIdx < word.length) {
        t = setTimeout(() => { setText(word.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }, 75);
      } else {
        t = setTimeout(() => setDeleting(true), 2200);
      }
    } else {
      if (charIdx > 0) {
        t = setTimeout(() => { setText(word.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }, 35);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words]);

  return text;
}

/* ── Syntax-token types for the code editor ── */
type TT = "comment" | "keyword" | "type" | "string" | "boolean" | "property" | "variable" | "punct";
interface Token { t: TT; v: string; }

const colorMap: Record<TT, string> = {
  comment:  "text-[#6e7681] italic",
  keyword:  "text-[#ff79c6]",
  type:     "text-[#8be9fd]",
  string:   "text-[#f1fa8c]",
  boolean:  "text-[#ffb86c]",
  property: "text-[#50fa7b]",
  variable: "text-[#bd93f9]",
  punct:    "text-[#f8f8f2]",
};

const codeLines: (Token[] | null)[] = [
  [{ t: "comment", v: "// developer-profile.ts" }],
  null,
  [{ t: "keyword", v: "interface " }, { t: "type", v: "Developer " }, { t: "punct", v: "{" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "name" }, { t: "punct", v: ": " }, { t: "type", v: "string" }, { t: "punct", v: ";" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "role" }, { t: "punct", v: ": " }, { t: "type", v: "string" }, { t: "punct", v: ";" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "experience" }, { t: "punct", v: ": " }, { t: "type", v: "string" }, { t: "punct", v: ";" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "available" }, { t: "punct", v: ": " }, { t: "type", v: "boolean" }, { t: "punct", v: ";" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "location" }, { t: "punct", v: ": " }, { t: "type", v: "string" }, { t: "punct", v: ";" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "company" }, { t: "punct", v: ": " }, { t: "type", v: "string" }, { t: "punct", v: ";" }],
  [{ t: "punct", v: "}" }],
  null,
  [{ t: "keyword", v: "const " }, { t: "variable", v: "vikasSaini" }, { t: "punct", v: ": " }, { t: "type", v: "Developer" }, { t: "punct", v: " = {" }],
  [{ t: "punct", v: "  " }, { t: "property", v: "name" }, { t: "punct", v: ": " }, { t: "string", v: '"Vikas Saini"' }, { t: "punct", v: "," }],
  [{ t: "punct", v: "  " }, { t: "property", v: "role" }, { t: "punct", v: ": " }, { t: "string", v: '"Web Developer"' }, { t: "punct", v: "," }],
  [{ t: "punct", v: "  " }, { t: "property", v: "experience" }, { t: "punct", v: ": " }, { t: "string", v: '"5+ years"' }, { t: "punct", v: "," }],
  [{ t: "punct", v: "  " }, { t: "property", v: "available" }, { t: "punct", v: ": " }, { t: "boolean", v: "true" }, { t: "punct", v: "," }],
  [{ t: "punct", v: "  " }, { t: "property", v: "location" }, { t: "punct", v: ": " }, { t: "string", v: '"India 🇮🇳"' }, { t: "punct", v: "," }],
  [{ t: "punct", v: "  " }, { t: "property", v: "company" }, { t: "punct", v: ": " }, { t: "string", v: '"Spraxa Solutions"' }],
  [{ t: "punct", v: "};" }],
  null,
  [{ t: "keyword", v: "export default " }, { t: "variable", v: "vikasSaini" }, { t: "punct", v: ";" }],
];

const lineVariants = {
  hidden:  { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.25 } },
};

export default function HomeSection() {
  const { setActiveTab } = useTabContext();
  const typewriterText = useTypewriter(roles);

  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* Two-column grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.05fr] gap-14 xl:gap-20 items-center min-h-[90vh]">

        {/* ── LEFT: Text content ── */}
        <motion.div
          className="space-y-6 lg:space-y-7 order-2 lg:order-1"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Code comment greeting */}
          <motion.p
            className="font-mono text-sm font-medium text-green-600 dark:text-green-400"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          >
            {"// Hello, World! 👋"}
          </motion.p>

          {/* Name — each line is a block span so text-transparent on "Vikas" never bleeds into "Saini" */}
          <motion.h1
            className="text-5xl md:text-7xl xl:text-8xl font-bold leading-tight tracking-tight"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.7 }}
          >
            <span className="block bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 bg-clip-text text-transparent">
              Vikas
            </span>
            <span className="block bg-gradient-to-r from-violet-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Saini
            </span>
          </motion.h1>

          {/* Typewriter role line */}
          <motion.div
            className="flex items-center gap-2 font-mono text-base md:text-lg h-7"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
          >
            {/* > prompt — cyan-600 readable on light bg, cyan-400 on dark */}
            <span className="text-cyan-600 dark:text-cyan-400 font-bold select-none">&gt;</span>
            {/* Role text — slate-700 on light, slate-300 on dark */}
            <span className="text-slate-700 dark:text-slate-300">{typewriterText}</span>
            <span className="w-0.5 h-5 bg-cyan-600 dark:bg-cyan-400 animate-pulse rounded-full" />
          </motion.div>

          {/* Bio — slate-600 / slate-400 */}
          <motion.p
            className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-md text-[15px]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
          >
            I build web applications at Spraxa Solutions, working with C#, .NET,
            React, Node.js and Azure.
          </motion.p>

          {/* Tech pills */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
          >
            {["C#", ".NET", "React", "Node.js", "Azure", "PostgreSQL"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-mono font-semibold
                  bg-white dark:bg-slate-800
                  text-slate-700 dark:text-slate-300
                  border border-slate-300 dark:border-slate-600
                  rounded-md shadow-sm
                  hover:border-cyan-500 hover:text-cyan-700
                  dark:hover:border-cyan-500 dark:hover:text-cyan-400
                  cursor-default transition-colors"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Available badge */}
          <motion.div
            className="inline-flex items-center gap-2.5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            {/* green-700 light / green-400 dark */}
            <span className="text-sm font-medium text-green-700 dark:text-green-400">
              Available for new opportunities
            </span>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-wrap gap-3 pt-1"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          >
            <motion.button
              onClick={() => setActiveTab("projects")}
              className="group flex items-center gap-2 px-6 py-3
                bg-gradient-to-r from-cyan-500 to-violet-600
                text-white font-semibold text-sm rounded-lg
                shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </motion.button>

            <motion.button
              onClick={() => setActiveTab("contact")}
              className="flex items-center gap-2 px-6 py-3
                border-2 border-slate-300 dark:border-slate-600
                text-slate-700 dark:text-slate-300
                font-semibold text-sm rounded-lg
                bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm
                hover:border-cyan-500 hover:text-cyan-700
                dark:hover:border-cyan-500 dark:hover:text-cyan-400
                transition-colors"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex gap-8 pt-5 border-t border-slate-200 dark:border-slate-700"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
          >
            {[
              { icon: Code2,         value: "5+",     label: "Years Exp." },
              { icon: GraduationCap, value: "B.Tech", label: "Computer Science" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                {/* cyan-600 on light, cyan-400 on dark */}
                <Icon className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                <div>
                  <div className="text-xl font-bold text-slate-900 dark:text-slate-100">{value}</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Animated code editor ── */}
        <motion.div
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Editor always dark — code editors are dark regardless of site theme */}
          <div className="w-full max-w-[460px] bg-[#282a36] border border-[#44475a] rounded-2xl shadow-2xl shadow-black/30 overflow-hidden animate-glow">

            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#21222c] border-b border-[#44475a]">
              <div className="w-3 h-3 rounded-full bg-[#ff5555]" />
              <div className="w-3 h-3 rounded-full bg-[#f1fa8c]" />
              <div className="w-3 h-3 rounded-full bg-[#50fa7b]" />
              <div className="ml-3 px-3 py-0.5 bg-[#282a36] border border-[#44475a] rounded text-[11px] font-mono text-[#6272a4]">
                developer-profile.ts
              </div>
            </div>

            {/* Code area */}
            <div className="flex font-mono text-[12.5px] leading-[1.75]">
              {/* Line numbers */}
              <div className="select-none py-4 px-3 text-right min-w-[2.8rem] bg-[#282a36] text-[#6272a4] border-r border-[#44475a]">
                {codeLines.map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Code lines animate in sequentially */}
              <motion.div
                className="py-4 px-4 overflow-x-auto flex-1"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.055, delayChildren: 0.6 } } }}
                initial="hidden"
                animate="visible"
              >
                {codeLines.map((line, i) => (
                  <motion.div key={i} variants={lineVariants} className="whitespace-pre">
                    {line === null ? (
                      <span>&nbsp;</span>
                    ) : (
                      line.map((token, j) => (
                        <span key={j} className={colorMap[token.t]}>{token.v}</span>
                      ))
                    )}
                    {/* Blinking cursor on last line */}
                    {i === codeLines.length - 1 && (
                      <span className="inline-block w-[7px] h-[13px] bg-[#f8f8f2] opacity-70 animate-pulse ml-0.5 translate-y-0.5" />
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* VS Code-style status bar */}
            <div className="flex items-center justify-between px-4 py-1.5 bg-[#6272a4] text-[10px] font-mono text-[#f8f8f2]">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#50fa7b] inline-block" />
                TypeScript
              </span>
              <span>UTF-8 · LF · Ln 21, Col 27</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
