"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { profile } from "../data/portfolio";

// Three.js is only downloaded in the browser, after the page itself has painted.
const PortraitScene = dynamic(() => import("./PortraitScene"), { ssr: false });

/**
 * The photo, head to waist, standing on the bottom edge. It is an ordinary image, the same one from first paint on,
 * sized to fill the column. The 3D orbs float behind it.
 */
export default function Portrait() {
  return (
    <div className="relative size-full [container-type:size]">
      {/* The head sits left of centre in the picture, so stacked layouts line up on the face instead. */}
      <div className="absolute bottom-0 left-1/2 aspect-[1024/1290] h-[min(100cqh,138cqw)] -translate-x-1/2 max-lg:-translate-x-[41%]">
        <PortraitScene />
        <Image
          src={profile.portrait}
          alt={profile.portraitAlt}
          fill
          priority
          quality={92}
          sizes="(max-width: 1024px) 90vw, 50vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
