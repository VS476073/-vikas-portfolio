"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navItems, profile } from "../data/portfolio";
import SocialLinks from "./SocialLinks";
import Button from "./Button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [past, setPast] = useState(false); // the opening scene has scrolled away
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const observer = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { rootMargin: "-80px 0px 0px 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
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
    <header data-open={open} data-past={past} className="site-header fixed inset-x-0 top-0 z-50">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left bg-current"
        style={{ scaleX: progress }}
      />
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 font-display text-label font-bold" aria-label={`${profile.name}, back to top`}>
          <Image src="/vikas-avatar.webp" alt="" width={48} height={48} className="size-12 rounded-full bg-dusk object-cover" />
          <span className="lg:hidden xl:inline">{profile.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className="group relative px-4 py-2 text-label font-medium transition-transform active:scale-95"
            >
              {label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-1 h-0.5 origin-left bg-current transition-transform duration-300 group-hover:scale-x-100 ${
                  active === id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks className="max-lg:hidden" />
          <Button href="#contact" variant="cta" icon={ArrowRight} className="max-sm:hidden">
            Let&apos;s talk
          </Button>
          <button
            type="button"
            className="btn btn-quiet btn-icon lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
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
            className="overflow-hidden lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex flex-col pb-6">
              {navItems.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => goTo(e, id)}
                  className="border-b border-line py-4 font-display text-body font-bold transition-transform active:scale-[0.98]"
                >
                  {label}
                </a>
              ))}
              <SocialLinks className="mt-6" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
