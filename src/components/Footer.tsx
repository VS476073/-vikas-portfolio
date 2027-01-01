"use client";
import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";
import Button from "./Button";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-violet text-dusk">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-night pb-24 pt-8">
          <p className="text-label text-muted-night">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex items-center gap-2">
            <SocialLinks />
            <Button href="#home" iconOnly icon={ArrowUp}>
              Back to top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
