"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "../data/portfolio";
import SocialLinks from "./SocialLinks";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section that is crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const hero = document.getElementById("home");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Closing the panel while a smooth scroll is running cancels the scroll, so scroll once it has closed.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }, 300);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open ? "border-b border-line bg-bg" : scrolled ? "border-b border-line bg-glass backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-brand"
        style={{ scaleX: progress }}
      />
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-6">
        <a href="#home" className="flex items-center gap-3 font-display text-lg font-bold" aria-label={`${profile.name}, back to top`}>
          <Image
            src="/vikas-avatar.webp"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full bg-soft object-cover"
          />
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                active === id ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {active === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-soft"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks className="hidden lg:flex" />
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-xl bg-ink px-5 text-sm font-semibold text-bg transition hover:-translate-y-0.5 sm:inline-flex"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-[1240px] flex-col gap-1 px-6 pb-6">
              {navItems.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => goTo(e, id)}
                  className="rounded-xl px-4 py-3 text-lg font-semibold hover:bg-soft"
                >
                  {label}
                </a>
              ))}
              <SocialLinks className="mt-3 px-4" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
