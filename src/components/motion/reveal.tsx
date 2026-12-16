"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import {
  ensureGsap,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/src/lib/motion";

type RevealTag = "div" | "li" | "section" | "article" | "p" | "span" | "figure";

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: RevealTag;
  /** Stagger index: delay = d × 60ms (exposed as --d). */
  d?: number;
  /** Extra delay in seconds (e.g. to follow a headline). */
  after?: number;
  /** Horizontal entrance offset in px (cards that enter from the sides). */
  x?: number;
  /** Wipe any [data-wipe] child open with clip-path as the element enters. */
  wipe?: boolean;
  children?: ReactNode;
};

/**
 * Fades/rises its element 24px once when it scrolls into view. It is a client
 * component so the animation only starts after this element has hydrated
 * (the old global observer touched server HTML before hydration).
 */
export function Reveal({
  as = "div",
  d = 0,
  after = 0,
  x = 0,
  wipe = false,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureGsap();
    // Hand visibility from the CSS pre-state to GSAP (or to nothing).
    el.setAttribute("data-revealed", "");
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const delay = after + d * 0.06;
      const trigger = { trigger: el, start: "top 90%", once: true };
      gsap.from(el, {
        autoAlpha: 0,
        x,
        y: x ? 0 : 24,
        duration: 1.1,
        ease: "eo",
        delay,
        scrollTrigger: trigger,
        // Hand transforms back to CSS (hover lifts etc.) once settled.
        clearProps: "transform,opacity,visibility",
      });
      if (wipe) {
        const media = el.querySelectorAll<HTMLElement>("[data-wipe]");
        if (media.length) {
          gsap.fromTo(
            media,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "ec",
              delay: delay + 0.05,
              scrollTrigger: trigger,
              clearProps: "clipPath",
            },
          );
        }
      }
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [after, d, wipe, x]);

  // A single concrete tag type keeps the ref typing simple for every variant.
  const Tag = as as "div";
  return (
    <Tag
      {...props}
      data-reveal=""
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ ...style, "--d": d } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
