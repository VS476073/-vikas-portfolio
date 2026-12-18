import { Github, Linkedin } from "lucide-react";
import { socials } from "../data/portfolio";

const icons = { GitHub: Github, LinkedIn: Linkedin } as const;

/** GitHub and LinkedIn icon buttons, used in the header, hero, contact and footer. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ name, href }) => {
        const Icon = icons[name];
        return (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} profile (opens in a new tab)`}
              title={name}
              className="grid size-11 place-items-center rounded-full border border-line text-ink transition hover:-translate-y-0.5 hover:border-brand-ink hover:text-brand-ink"
            >
              <Icon className="size-[18px]" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
