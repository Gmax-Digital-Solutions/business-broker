"use client";

import { useEffect, useRef } from "react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/src/lib/motion";

/**
 * Renders the final number (server HTML, no layout shift with tabular-nums)
 * and counts up from 0 when it scrolls into view.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const counter = { n: 0 };
    const tween = gsap.to(counter, {
      n: value,
      duration: 1.6,
      ease: "eo",
      paused: true,
      onUpdate: () => {
        el.textContent = String(Math.round(counter.n));
      },
    });
    el.textContent = "0";
    const trigger = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => tween.play(),
      },
    });

    return () => {
      trigger.scrollTrigger?.kill();
      trigger.kill();
      tween.kill();
      el.textContent = String(value);
    };
  }, [value]);

  // The text node is owned by this effect after mount; the value never changes.
  return (
    <span className={`tabular-nums ${className ?? ""}`} ref={ref} suppressHydrationWarning>
      {value}
    </span>
  );
}
