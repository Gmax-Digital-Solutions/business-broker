"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Plus } from "lucide-react";

import type { FaqItem } from "@/src/features/home/types";
import { ensureGsap, prefersReducedMotion, ScrollTrigger } from "@/src/lib/motion";

/**
 * Cuberto-style FAQ. Each question is a card that darkens to ink and opens as
 * it reaches the middle of the screen; clicking (or Enter/Space) still toggles
 * it. Accessible disclosure: button + aria-expanded + aria-controls, and the
 * closed answer region is inert.
 *
 * No layout shift: each card reserves its answer's space, and open/close only
 * changes opacity, clip-path and a background layer's opacity.
 */
export function FaqScroll({ items }: { items: FaqItem[] }) {
  const baseId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<boolean[]>(() => items.map(() => false));

  const setItem = (index: number, value: boolean) =>
    setOpen((current) =>
      current[index] === value
        ? current
        : current.map((state, i) => (i === index ? value : state)),
    );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    ensureGsap();
    if (prefersReducedMotion()) return;

    const triggers = Array.from(list.children).map((card, index) =>
      ScrollTrigger.create({
        trigger: card,
        start: "top 62%",
        end: "bottom 38%",
        onToggle: (self) => setItem(index, self.isActive),
      }),
    );
    return () => triggers.forEach((trigger) => trigger.kill());
  }, [items.length]);

  return (
    <ul className="space-y-4" ref={listRef}>
      {items.map((item, index) => {
        const isOpen = open[index];
        const buttonId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;
        return (
          <li
            className="border-line bg-paper relative isolate overflow-hidden rounded-[14px] border"
            data-faq-card
            data-open={isOpen ? "" : undefined}
            key={item.question}
          >
            <span
              aria-hidden="true"
              className={`bg-ink absolute inset-0 -z-10 transition-opacity duration-700 [transition-timing-function:var(--eo)] ${isOpen ? "opacity-100" : "opacity-0"}`}
            />
            <h3>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className={`focus-visible:outline-brass flex w-full items-center justify-between gap-6 px-6 pt-6 pb-4 text-left transition-colors duration-500 focus-visible:outline-2 focus-visible:-outline-offset-4 sm:px-8 sm:pt-8 ${isOpen ? "text-sand" : "text-ink"}`}
                id={buttonId}
                onClick={() => setItem(index, !isOpen)}
                type="button"
              >
                <span className="type-h3">{item.question}</span>
                <Plus
                  aria-hidden="true"
                  className={`size-6 shrink-0 transition-transform duration-500 ${isOpen ? "text-brass rotate-45" : "text-brass-deep"}`}
                />
              </button>
            </h3>
            <div
              aria-labelledby={buttonId}
              className={`px-6 pb-7 transition-[opacity,clip-path] duration-700 [transition-timing-function:var(--eo)] sm:px-8 sm:pb-8 ${isOpen ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "opacity-0 [clip-path:inset(0_0_100%_0)]"}`}
              id={panelId}
              inert={!isOpen}
              role="region"
            >
              <p className="text-mist">{item.answer}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
