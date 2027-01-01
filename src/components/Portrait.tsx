"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { profile } from "../data/portfolio";

// Three.js is only downloaded in the browser, after the page itself has painted.
const PortraitScene = dynamic(() => import("./PortraitScene"), { ssr: false });

/**
 * The photo, head to waist, standing on the bottom edge. It is an ordinary image, the same one from first paint on,
 * never shown taller than 640px: the source photo only has about that many real pixels, so bigger looks blurry. On wide
 * layouts it is lifted a little, so the front hill covers just its lower edge. The 3D orbs float behind it.
 */
export default function Portrait() {
  return (
    <div className="relative size-full [container-type:size]">
      {/* The head sits left of centre in the picture, so stacked layouts line up on the face instead. */}
      <div className="absolute bottom-0 left-1/2 aspect-[1024/1290] h-[min(100cqh,138cqw,640px)] -translate-x-1/2 max-lg:-translate-x-[41%] lg:bottom-[6cqh] lg:h-[min(94cqh,110cqw,640px)]">
        <PortraitScene />
        <Image
          src={profile.portrait}
          alt={profile.portraitAlt}
          fill
          priority
          quality={92}
          sizes="508px"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
