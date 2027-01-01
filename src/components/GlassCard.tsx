"use client";
import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { profile } from "../data/portfolio";

// Three.js is only downloaded in the browser, after the page itself has painted.
const GlassCardScene = dynamic(() => import("./GlassCardScene"), { ssr: false });

/** 3D glass card, with a CSS version of the same card that shows until (or instead of) WebGL. */
export default function GlassCard() {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <div className="relative size-full">
      <div
        className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${ready ? "opacity-0" : ""}`}
      >
        <div className="relative aspect-[3/4] h-[80%] max-w-[88%]">
          <div className="glass absolute inset-x-0 bottom-0 top-[8%] rounded-[16px]" />
          <div className="absolute inset-x-[2%] bottom-[2%] top-0 overflow-hidden">
            <Image
              src="/vikas-portrait.webp"
              alt={`${profile.name}, ${profile.role.toLowerCase()}, in a dark suit`}
              width={1024}
              height={2004}
              priority
              sizes="(max-width: 1024px) 70vw, 480px"
              className="h-auto w-full"
            />
          </div>
          <div className="absolute inset-x-[5%] bottom-[4%] rounded-[16px] bg-violet p-2 text-center text-dusk">
            <p className="font-display text-body font-bold">{profile.name}</p>
            <p className="text-label">{profile.role}</p>
          </div>
        </div>
      </div>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
        <GlassCardScene onReady={onReady} />
      </div>
    </div>
  );
}
