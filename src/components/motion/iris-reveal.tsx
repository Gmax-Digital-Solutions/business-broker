"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { ensureGsap, gsap, prefersReducedMotion } from "@/src/lib/motion";

/**
 * "Iris" reveal before the investor band: the waterfront photo starts as a
 * small circle (12%) and widens to full-bleed as you scroll (clip-path only).
 * Under prefers-reduced-motion the photo is simply shown full-bleed.
 */
export function IrisReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const line = lineRef.current;
    if (!section || !media || !line) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });
      timeline
        .fromTo(
          media,
          { clipPath: "circle(12% at 50% 50%)" },
          { clipPath: "circle(75% at 50% 50%)", ease: "none", duration: 1 },
          0,
        )
        .fromTo(line, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "none" }, 0.45);
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="Sarasota to Naples"
      className="bg-ink relative h-[220vh] motion-reduce:h-[80vh]"
      ref={sectionRef}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden motion-reduce:relative motion-reduce:h-[80vh]">
        <div className="absolute inset-0" ref={mediaRef}>
          <Image
            alt=""
            className="object-cover"
            fill
            sizes="100vw"
            src="/southwest-florida-waterfront.jpg"
          />
          <div className="bg-ink/50 absolute inset-0" />
        </div>
        <p
          className="type-display text-sand relative z-10 px-5 text-center italic"
          ref={lineRef}
        >
          Sarasota to Naples.
        </p>
      </div>
    </section>
  );
}
