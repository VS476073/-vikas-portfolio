"use client";
import { Github, Linkedin } from "lucide-react";
import { socials } from "../data/portfolio";
import Button from "./Button";

const icons = { GitHub: Github, LinkedIn: Linkedin } as const;

/** GitHub and LinkedIn icon buttons, used in the header, hero, contact and footer. */
export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map(({ name, href }) => (
        <li key={name}>
          <Button href={href} external iconOnly icon={icons[name]}>
            {name} profile (opens in a new tab)
          </Button>
        </li>
      ))}
    </ul>
  );
}
