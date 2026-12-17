"use client";

import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import {
  curtainDelay,
  ensureGsap,
  gsap,
  prefersReducedMotion,
  SplitText,
} from "@/src/lib/motion";

type SplitHeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: "h1" | "h2" | "h3" | "p";
  /** "load": play on mount (page h1s); "scroll": play when it enters view. */
  play?: "load" | "scroll";
  delay?: number;
  children?: ReactNode;
};

/**
 * Splits the heading into words that rise out of masks (60ms stagger).
 * Runs only after this element has hydrated, and not at all under
 * prefers-reduced-motion. SplitText keeps an aria-label with the full text.
 */
export function SplitHeading({
  as = "h2",
  play = "scroll",
  delay = 0,
  children,
  ...props
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const startDelay = delay + (play === "load" ? curtainDelay() : 0);
    let animation: gsap.core.Tween | undefined;
    const split = SplitText.create(el, {
      type: "words",
      mask: "words",
      // aria-label is only valid on headings; plain paragraphs keep their
      // split words readable as-is.
      aria: as === "p" ? "none" : "auto",
      autoSplit: true,
      onSplit(self) {
        animation?.scrollTrigger?.kill();
        // Space Grotesk descenders hang below the tight line box; extend the
        // masks so they aren't clipped (the margin keeps layout unchanged).
        gsap.set(self.masks, { paddingBottom: "0.1em", marginBottom: "-0.1em" });
        animation = gsap.from(self.words, {
          yPercent: 115,
          duration: 1.1,
          ease: "eo",
          stagger: 0.06,
          delay: startDelay,
          scrollTrigger:
            play === "scroll"
              ? { trigger: el, start: "top 88%", once: true }
              : undefined,
        });
        return animation;
      },
    });

    return () => {
      animation?.scrollTrigger?.kill();
      animation?.kill();
      split.revert();
    };
  }, [as, delay, play]);

  const Tag = as as "h2";
  return (
    <Tag {...props} ref={ref}>
      {children}
    </Tag>
  );
}
