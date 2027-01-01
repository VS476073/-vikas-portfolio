"use client";
import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { profile } from "../data/portfolio";

// Three.js is only downloaded in the browser, after the page itself has painted.
const PortraitScene = dynamic(() => import("./PortraitScene"), { ssr: false });

/** 3D photo scene, with a plain photo that shows until (or instead of) WebGL. */
export default function Portrait() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <div className="relative size-full">
      <div
        className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${ready ? "opacity-0" : ""}`}
      >
        <div className="absolute bottom-0 aspect-[1024/1400] h-[94%] max-w-full">
          <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(#000_76%,transparent_92%)]">
            <Image
              src={profile.portrait}
              alt={profile.portraitAlt}
              width={1024}
              height={2004}
              priority
              sizes="(max-width: 1024px) 80vw, 560px"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[16px] bg-violet px-12 py-4 text-center text-dusk ring-1 ring-line-night">
            <p className="font-display text-body font-bold">{profile.name}</p>
            <p className="text-label">{profile.role}</p>
          </div>
        </div>
      </div>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
        <PortraitScene onReady={onReady} />
      </div>
    </div>
  );
}
