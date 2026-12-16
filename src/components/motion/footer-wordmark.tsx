"use client";

import { useEffect, useRef } from "react";

import { ensureGsap, gsap, prefersReducedMotion, ScrollTrigger } from "@/src/lib/motion";

const WORD = "Palmgate";

/**
 * Big footer wordmark in a dark ink tone. When the footer is fully in view a
 * brass glint sweeps once along the letters: a brass copy of the word shown
 * through a moving clip-path band (clip-path + transform only).
 */
export function FooterWordmark() {
  const rootRef = useRef<HTMLDivElement>(null);
  const glintRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const glint = glintRef.current;
    if (!root || !glint) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const sweep = gsap.fromTo(
      glint,
      { clipPath: "inset(0% 100% 0% -20%)" },
      {
        keyframes: [
          { clipPath: "inset(0% 72% 0% 0%)", duration: 0.35 },
          { clipPath: "inset(0% 0% 0% 88%)", duration: 0.9 },
          { clipPath: "inset(0% -20% 0% 100%)", duration: 0.25 },
        ],
        ease: "power1.inOut",
        paused: true,
      },
    );
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "bottom bottom",
      once: true,
      onEnter: () => sweep.play(),
    });
    return () => {
      trigger.kill();
      sweep.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden px-5 pt-6 pb-8 select-none sm:px-8 lg:px-10"
      ref={rootRef}
    >
      <span
        className="font-heading text-ink-2 block text-center text-[clamp(80px,16vw,240px)] leading-[0.82] tracking-[-0.035em]"
        style={{ fontVariationSettings: '"opsz" 72' }}
      >
        {WORD}
      </span>
      <span
        className="font-heading text-brass pointer-events-none absolute inset-x-5 top-6 block text-center text-[clamp(80px,16vw,240px)] leading-[0.82] tracking-[-0.035em] sm:inset-x-8 lg:inset-x-10"
        ref={glintRef}
        style={{ fontVariationSettings: '"opsz" 72', clipPath: "inset(0% 100% 0% 0%)" }}
      >
        {WORD}
      </span>
    </div>
  );
}
