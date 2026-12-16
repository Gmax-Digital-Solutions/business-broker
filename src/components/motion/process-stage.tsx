"use client";

import { useEffect, useRef } from "react";

import { Reveal } from "@/src/components/motion/reveal";
import type { ProcessStep } from "@/src/features/home/types";
import { ensureGsap, gsap, prefersReducedMotion } from "@/src/lib/motion";

const DESKTOP = "(min-width: 1051px) and (prefers-reduced-motion: no-preference)";

/**
 * Desktop (>1050px, motion allowed): the steps are pinned and shown one at a
 * time with a "01 / 04" counter, crossfading text and a filling brass line.
 * Otherwise: the stacked list with scroll reveals. Both views are CSS-switched
 * (no hydration-dependent markup); all step text stays in the DOM.
 */
export function ProcessStage({ steps }: { steps: ProcessStep[] }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-step]", stage);
      const counter = stage.querySelector<HTMLElement>("[data-counter]");
      const bar = stage.querySelector<HTMLElement>("[data-bar]");
      gsap.set(panels, { autoAlpha: 0, y: 24 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });

      // Pin the inner grid, not this component's root: GSAP wraps the pinned
      // element in a spacer, and React must keep owning the root's parent.
      const pinTarget = stage.firstElementChild as HTMLElement;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: pinTarget,
          start: "top top+=96",
          end: () => `+=${window.innerHeight * 0.7 * steps.length}`,
          pin: pinTarget,
          scrub: 0.6,
          onUpdate: (self) => {
            const index = Math.min(
              steps.length - 1,
              Math.floor(self.progress * steps.length),
            );
            if (counter) counter.textContent = String(index + 1).padStart(2, "0");
          },
        },
      });
      timeline.fromTo(
        bar,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", duration: steps.length },
        0,
      );
      panels.forEach((panel, index) => {
        if (index === 0) return;
        timeline
          .to(panels[index - 1], { autoAlpha: 0, y: -24, duration: 0.3, ease: "none" }, index - 0.15)
          .to(panel, { autoAlpha: 1, y: 0, duration: 0.3, ease: "none" }, index);
      });
    });

    return () => mm.revert();
  }, [steps.length]);

  return (
    <>
      {/* Pinned stage (desktop, motion allowed) */}
      <div className="mt-14 hidden min-[1051px]:motion-safe:block" ref={stageRef}>
        <div className="grid min-h-[60vh] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-16">
          <div>
            <p className="type-stat text-brass-deep" aria-hidden="true">
              <span data-counter>01</span>
              <span className="text-stone"> / {String(steps.length).padStart(2, "0")}</span>
            </p>
            <div className="bg-line mt-8 h-0.5 w-full max-w-md overflow-hidden">
              <div className="bg-brass h-full w-full origin-left" data-bar />
            </div>
          </div>
          <ol className="relative min-h-[16rem]">
            {steps.map((step) => (
              <li className="absolute inset-0" data-step key={step.number}>
                <p className="label-mono text-brass-deep">Step {step.number}</p>
                <h3 className="type-h2 text-ink mt-4">{step.title}</h3>
                <p className="text-stone mt-5 text-lg">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Stacked list (mobile, tablet, reduced motion) */}
      <ol className="relative mt-14 grid gap-10 md:grid-cols-2 min-[1051px]:motion-safe:hidden">
        {steps.map((step, index) => (
          <Reveal as="li" className="relative" d={index} key={step.number}>
            <span className="type-stat text-brass-deep block">{step.number}</span>
            <h3 className="type-h3 text-ink mt-4">{step.title}</h3>
            <p className="text-stone mt-3">{step.description}</p>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
