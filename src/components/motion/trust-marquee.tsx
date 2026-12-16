"use client";

import { Fragment, useEffect, useRef } from "react";

import { FIRM_NAME } from "@/src/config/site";
import type { StatItem } from "@/src/features/home/types";
import {
  ensureGsap,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/src/lib/motion";

const COPIES = 4;

/**
 * Trust strip as a slow marquee that reverses with scroll direction. Screen
 * readers get the facts once as a list; the moving track is aria-hidden.
 * Under prefers-reduced-motion it is a static, wrapping row.
 */
export function TrustMarquee({ items }: { items: StatItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    // Track holds COPIES identical groups; moving by one group loops seamlessly.
    const loop = gsap.to(track, {
      xPercent: -100 / COPIES,
      duration: 38,
      ease: "none",
      repeat: -1,
    });
    let direction = 1;
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      // Pause the loop while off-screen.
      onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      onUpdate: (self) => {
        if (self.direction !== direction) {
          direction = self.direction;
          gsap.to(loop, {
            timeScale: direction,
            duration: 0.8,
            ease: "power2.out",
            overwrite: true,
          });
        }
      },
    });

    return () => {
      trigger.kill();
      loop.kill();
      gsap.set(track, { clearProps: "transform" });
    };
  }, []);

  return (
    <section aria-label={`${FIRM_NAME} at a glance`} ref={rootRef}>
      <dl className="sr-only">
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <div
        aria-hidden="true"
        className="border-line-dark overflow-hidden border-y py-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:[mask-image:none]"
      >
        <div
          className="flex w-max motion-reduce:w-auto motion-reduce:flex-wrap"
          ref={trackRef}
        >
          {Array.from({ length: COPIES }, (_, copy) => (
            <div
              className={`flex shrink-0 items-center ${copy > 0 ? "motion-reduce:hidden" : "motion-reduce:flex-wrap"}`}
              key={copy}
            >
              {items.map((item) => (
                <Fragment key={item.label}>
                  <div className="flex items-baseline gap-4 px-8">
                    <span className="type-stat text-sand whitespace-nowrap">
                      {item.value}
                    </span>
                    <span className="label-mono text-mist whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                  <span className="bg-brass size-2 shrink-0 rotate-45" />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
