import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line text-sm text-muted">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-8">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind CSS and Framer Motion.
        </p>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <a
            href="#home"
            aria-label="Back to top"
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition hover:-translate-y-0.5 hover:bg-soft"
          >
            <ArrowUp className="size-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
