"use client";

import { useEffect, useRef } from "react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/src/lib/motion";

/**
 * Page-open curtain: an ink panel with the Palmgate wordmark. The word fades
 * up, then the panel lifts (1.1s total). Server-rendered so it covers the first
 * paint; CSS only shows it when JS runs and motion is allowed, and a CSS
 * failsafe hides it after 4s if scripts never start.
 */
export function PageCurtain() {
  const panelRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const word = wordRef.current;
    if (!panel || !word) return;
    ensureGsap();

    if (prefersReducedMotion()) {
      panel.removeAttribute("data-curtain-active");
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        panel.removeAttribute("data-curtain-active");
        gsap.set(panel, { display: "none" });
      },
    });
    timeline
      .fromTo(
        word,
        { autoAlpha: 0, yPercent: 40 },
        { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: "eo" },
      )
      .to(word, { autoAlpha: 0, yPercent: -30, duration: 0.3, ease: "ec" }, 0.6)
      .to(panel, { yPercent: -100, duration: 0.65, ease: "ec" }, 0.45);

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="page-curtain bg-ink fixed inset-0 z-[150] items-center justify-center will-change-transform"
      data-curtain-active=""
      ref={panelRef}
    >
      <span
        className="font-heading text-sand text-[clamp(56px,9vw,128px)] leading-none opacity-0"
        ref={wordRef}
        style={{ fontVariationSettings: '"opsz" 72' }}
      >
        Palmgate
      </span>
    </div>
  );
}
