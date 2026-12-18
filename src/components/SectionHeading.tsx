import { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  title,
  children,
  className = "",
}: {
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`mb-12 flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <h2 className="max-w-[720px] text-balance font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {children}
    </Reveal>
  );
}
