"use client";
import { ArrowRight, Mail } from "lucide-react";
import { profile, stats } from "../data/portfolio";
import Button from "./Button";
import CountUp from "./CountUp";
import Portrait from "./Portrait";
import NightToDay from "./NightToDay";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <NightToDay>
      <div className="wrap relative flex h-full flex-col gap-6 pt-24 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-8 lg:pb-0">
        {/* Night and day copy share one grid cell while the scene is pinned. */}
        <div className="grid items-start gap-12 lg:items-center cine:gap-0 min-[1920px]:pt-48">
          <div data-night className="cine:[grid-area:1/1]">
            <h1 className="font-display text-headline font-extrabold tracking-[-0.02em]">
              <span className="block max-w-[11em] text-balance">I build web apps businesses rely on</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-2 lg:mt-8 lg:gap-4">
              <Button href="#projects" variant="cta" icon={ArrowRight}>
                View my work
              </Button>
              <Button href="#contact" icon={Mail}>
                Contact me
              </Button>
              <SocialLinks className="max-sm:hidden" />
            </div>
          </div>

          <div className="cine:text-violet cine:[grid-area:1/1]">
            <h2 data-day className="font-display text-headline font-extrabold tracking-[-0.02em] cine:invisible">
              I&apos;m {profile.name.split(" ")[0]}
            </h2>
            <p data-day className="mt-4 max-w-[27.5em] lg:mt-8 cine:invisible">
              {profile.intro}
            </p>
            <dl data-day className="mt-4 flex gap-6 lg:mt-8 lg:gap-12 cine:invisible">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="order-2 text-label">{s.label}</dt>
                  <dd className="order-1 font-display text-title font-extrabold tracking-[-0.02em]">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative min-h-[320px] flex-1 lg:h-full lg:min-h-[480px]">
          <Portrait />
        </div>
      </div>
    </NightToDay>
  );
}
