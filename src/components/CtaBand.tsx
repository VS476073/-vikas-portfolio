"use client";
import { ArrowRight } from "lucide-react";
import Button from "./Button";

/** Poster-sized call to action. This is where most of the 10% orange lives. */
export default function CtaBand() {
  return (
    <div className="wrap py-12">
      <Button
        href="#contact"
        variant="cta"
        icon={ArrowRight}
        className="btn-poster w-full font-display text-headline font-extrabold tracking-[-0.02em]"
      >
        Start a project
      </Button>
    </div>
  );
}
