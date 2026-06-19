"use client";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "2023 – Present",
    title: "Senior Full-Stack Developer",
    company: "Tech Innovations Inc.",
    description: "Leading development of scalable web applications using React, Node.js, and cloud technologies.",
  },
  {
    year: "2021 – 2023",
    title: "Full-Stack Developer",
    company: "Digital Solutions Co.",
    description: "Built and maintained multiple client projects with focus on performance and user experience.",
  },
  {
    year: "2019 – 2021",
    title: "Frontend Developer",
    company: "Startup Studio",
    description: "Developed responsive web applications and collaborated with design teams on UI/UX improvements.",
  },
  {
    year: "2018 – 2019",
    title: "Junior Developer",
    company: "Web Agency",
    description: "Started career building websites and learning modern web development practices.",
  },
];

const funFacts = [
  "🎯 Built 50+ web applications",
  "☕ Fuelled by coffee (lots of it)",
  "🚀 Deployed to production 200+ times",
  "🎮 Loves gaming and problem-solving",
  "📚 Reads 2 tech books per month",
  "🌍 Worked with clients from 15+ countries",
];

const devTools = [
  "VS Code", "Git", "Docker", "Postman", "Figma",
  "Chrome DevTools", "npm", "Webpack", "ESLint", "Jest",
];

export default function AboutSection() {
  return (
    <div className="min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-violet-600 bg-clip-text text-transparent">
          About Me
        </h2>
        {/* slate-600 / slate-400 */}
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Passionate developer with 5+ years of experience crafting innovative digital solutions
        </p>
      </motion.div>

      {/* Terminal bio — always dark (code editor aesthetic) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-12 bg-[#282a36] border border-[#44475a] rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="flex items-center gap-2 px-5 py-3.5 bg-[#21222c] border-b border-[#44475a]">
          <div className="w-3 h-3 rounded-full bg-[#ff5555]" />
          <div className="w-3 h-3 rounded-full bg-[#f1fa8c]" />
          <div className="w-3 h-3 rounded-full bg-[#50fa7b]" />
          <span className="ml-3 text-[#6272a4] text-xs font-mono">about-me.ts</span>
        </div>
        <div className="p-5 font-mono text-sm leading-7 overflow-x-auto">
          <div>
            <span className="text-[#ff79c6]">const </span>
            <span className="text-[#bd93f9]">developer</span>
            <span className="text-[#f8f8f2]"> = </span>
            <span className="text-[#f8f8f2]">{"{"}</span>
          </div>
          <div className="ml-5">
            <span className="text-[#50fa7b]">name</span><span className="text-[#6272a4]">: </span>
            <span className="text-[#f1fa8c]">&quot;Vikas Saini&quot;</span><span className="text-[#6272a4]">,</span>
          </div>
          <div className="ml-5">
            <span className="text-[#50fa7b]">role</span><span className="text-[#6272a4]">: </span>
            <span className="text-[#f1fa8c]">&quot;Full-Stack Developer&quot;</span><span className="text-[#6272a4]">,</span>
          </div>
          <div className="ml-5">
            <span className="text-[#50fa7b]">email</span><span className="text-[#6272a4]">: </span>
            <span className="text-[#f1fa8c]">&quot;vs476073@gmail.com&quot;</span><span className="text-[#6272a4]">,</span>
          </div>
          <div className="ml-5">
            <span className="text-[#50fa7b]">stack</span><span className="text-[#6272a4]">: </span>
            <span className="text-[#f8f8f2]">[</span>
            <span className="text-[#f1fa8c]">&quot;React&quot;</span><span className="text-[#6272a4]">, </span>
            <span className="text-[#f1fa8c]">&quot;Next.js&quot;</span><span className="text-[#6272a4]">, </span>
            <span className="text-[#f1fa8c]">&quot;Node.js&quot;</span><span className="text-[#6272a4]">, </span>
            <span className="text-[#f1fa8c]">&quot;TypeScript&quot;</span>
            <span className="text-[#f8f8f2]">]</span><span className="text-[#6272a4]">,</span>
          </div>
          <div className="ml-5">
            <span className="text-[#50fa7b]">available</span><span className="text-[#6272a4]">: </span>
            <span className="text-[#ffb86c]">true</span><span className="text-[#6272a4]">,</span>
          </div>
          <div className="ml-5">
            <span className="text-[#50fa7b]">passion</span><span className="text-[#6272a4]">: </span>
            <span className="text-[#f1fa8c]">&quot;Building things people love&quot;</span>
          </div>
          <div><span className="text-[#f8f8f2]">{"}"}</span><span className="text-[#6272a4]">;</span></div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="
            bg-white/90 dark:bg-slate-900/70 backdrop-blur-sm
            rounded-2xl shadow-sm p-7
            border border-slate-200 dark:border-slate-700/50
          "
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              VS
            </div>
            {/* slate-900 / slate-100 */}
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Vikas Saini</h3>
            {/* slate-600 / slate-400 */}
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Full-Stack Developer · India 🇮🇳</p>
          </div>

          <div className="space-y-5">
            <div>
              {/* slate-700 / slate-300 for section labels */}
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">Fun Facts</h4>
              <div className="space-y-1.5">
                {funFacts.map((fact, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.07 }}
                    className="text-sm text-slate-600 dark:text-slate-400"
                  >
                    {fact}
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">Tools I Love</h4>
              <div className="flex flex-wrap gap-2">
                {devTools.map((tool, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.04 }}
                    className="px-2.5 py-1 text-xs font-medium rounded-full
                      bg-cyan-50 dark:bg-cyan-900/25
                      text-cyan-700 dark:text-cyan-300
                      border border-cyan-200 dark:border-cyan-700/40"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career timeline */}
        <motion.div
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-7">Career Timeline</h3>
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="relative pl-8 pb-8 border-l-2 border-slate-200 dark:border-slate-700 last:border-transparent last:pb-0 group"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gradient-to-br from-cyan-500 to-violet-500 rounded-full shadow-md group-hover:scale-110 transition-transform" />
              <div className="mb-1.5">
                <span className="text-xs font-bold
                  text-cyan-700 dark:text-cyan-400
                  bg-cyan-50 dark:bg-cyan-900/25
                  border border-cyan-200 dark:border-cyan-700/40
                  px-2.5 py-1 rounded-full">
                  {item.year}
                </span>
              </div>
              {/* slate-900 / slate-100 */}
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2 mb-0.5">{item.title}</h4>
              {/* cyan-600 / cyan-400 */}
              <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mb-1">{item.company}</p>
              {/* slate-600 / slate-400 */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
