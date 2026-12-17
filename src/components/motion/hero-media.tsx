"use client";

import { useEffect, useRef, type ReactNode } from "react";

import {
  curtainDelay,
  ensureGsap,
  gsap,
  prefersReducedMotion,
} from "@/src/lib/motion";

/**
 * Hero photo wrapper: scales 1.08 → 1 on load and parallaxes slowly
 * (yPercent 12 across the hero) on scroll. The wrapper is oversized so the
 * parallax never exposes an edge; only transforms are animated.
 */
export function HeroMedia({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { scale: 1.08 },
        { scale: 1, duration: 2.2, ease: "eo", delay: curtainDelay() },
      );
      gsap.fromTo(
        outer,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: outer.parentElement,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 -top-[8%] -z-10 h-[116%] will-change-transform"
      ref={outerRef}
    >
      <div className="relative h-full w-full" ref={innerRef}>
        {children}
      </div>
    </div>
  );
}
