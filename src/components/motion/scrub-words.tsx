"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { ensureGsap, gsap, prefersReducedMotion, SplitText } from "@/src/lib/motion";

/**
 * Heading whose words light up from 25% to 100% opacity one by one as it
 * scrolls through the viewport. Server HTML and reduced motion show it at 100%.
 */
export function ScrubWords({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    let tween: gsap.core.Tween | undefined;
    const split = SplitText.create(el, {
      type: "words",
      autoSplit: true,
      onSplit(self) {
        tween?.scrollTrigger?.kill();
        tween = gsap.fromTo(
          self.words,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
        return tween;
      },
    });
    return () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split.revert();
    };
  }, []);

  return (
    <h2 className={className} ref={ref}>
      {children}
    </h2>
  );
}
