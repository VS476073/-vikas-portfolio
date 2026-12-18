"use client";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Braces, Mail } from "lucide-react";
import { profile, stats } from "../data/portfolio";
import CountUp from "./CountUp";
import SocialLinks from "./SocialLinks";

const ease = [0.2, 0.8, 0.2, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  const reduce = useReducedMotion();
  // Pointer position over the photo (-0.5 to 0.5) drives a springy 3D tilt.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      id="home"
      className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 pb-20 pt-[104px] lg:grid-cols-[1.15fr_1fr] lg:gap-2 lg:pt-[112px]"
    >
      {/* ---------- Text ---------- */}
      <div>
        <motion.p
          {...rise(0)}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-soft py-2 pl-2 pr-4 text-sm font-medium"
        >
          <span className="relative flex size-2.5 ml-2" aria-hidden="true">
            <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-emerald-500" />
            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </motion.p>

        <motion.h1
          {...rise(0.1)}
          className="font-display text-[44px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[56px] lg:text-[72px]"
        >
          I build web apps businesses{" "}
          <span className="relative isolate inline-block">
            rely on
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1 -z-10 h-3 origin-left bg-brand/25"
              initial={{ scaleX: reduce ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease }}
            />
          </span>
        </motion.h1>

        <motion.p {...rise(0.2)} className="mt-6 max-w-[520px] text-lg leading-relaxed text-muted">
          {profile.intro}
        </motion.p>

        <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex h-[52px] items-center gap-2 rounded-xl bg-brand px-6 text-[15px] font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/30"
          >
            View my work
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-[52px] items-center gap-2 rounded-xl border-[1.5px] border-ink px-6 text-[15px] font-semibold transition hover:-translate-y-0.5 hover:bg-ink hover:text-bg"
          >
            <Mail className="size-4" aria-hidden="true" />
            Contact me
          </a>
          <SocialLinks className="ml-1" />
        </motion.div>

        <motion.dl {...rise(0.4)} className="mt-12 flex items-start gap-8 sm:gap-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="order-2 mt-1.5 text-sm leading-snug text-muted">{s.label}</dt>
              <dd className="order-1 font-display text-[34px] font-extrabold leading-none sm:text-[38px]">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* ---------- Photo ---------- */}
      <div
        className="flex justify-center [perspective:1200px] lg:justify-start"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="w-full max-w-[470px]"
        >
          <motion.div
            style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
            className="relative aspect-[470/650] w-full"
          >
            {/* The cut-out has no background of its own; the bottom fades into the page. */}
            <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(#000_82%,transparent)]">
              <Image
                src="/vikas-portrait.webp"
                alt="Vikas Saini, web developer, in a dark suit"
                width={1024}
                height={2004}
                priority
                sizes="(max-width: 1024px) 90vw, 470px"
                className="absolute left-0 top-[2%] h-auto w-full dark:[filter:drop-shadow(0_0_26px_rgba(143,227,207,.22))]"
              />
            </div>

            <div className="absolute -left-2 bottom-[16%] [transform:translateZ(60px)] sm:-left-10">
              <div className="animate-float flex items-center gap-3 rounded-2xl bg-bg px-[18px] py-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,.35)] ring-1 ring-line">
                <span className="grid size-[42px] place-items-center rounded-xl bg-brand/10 text-brand-ink">
                  <Braces className="size-[22px]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[15px] font-bold">Full-stack .NET</span>
                  <span className="block text-[13px] text-muted">C# · React · Azure</span>
                </span>
              </div>
            </div>

            <a
              href="#experience"
              aria-label={`Web developer since ${profile.startedYear}. Jump to experience.`}
              className="absolute -right-1 top-[7%] size-[110px] [transform:translateZ(90px)] sm:-right-6 sm:size-[120px]"
            >
              <svg viewBox="0 0 120 120" className="animate-spin-slow size-full" aria-hidden="true">
                <defs>
                  <path id="badge-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                </defs>
                <circle cx="60" cy="60" r="58" fill="var(--brand)" />
                <text fontFamily="var(--font-sora)" fontSize="11.5" fontWeight="700" fill="#fff" letterSpacing="2.5">
                  <textPath href="#badge-ring">WEB DEVELOPER · SINCE {profile.startedYear} ·</textPath>
                </text>
              </svg>
              <ArrowUpRight className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-white" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
