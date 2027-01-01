import { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:gap-8">
      <h2 className="font-display text-headline font-extrabold tracking-[-0.02em]">{title}</h2>
      {children}
    </Reveal>
  );
}
