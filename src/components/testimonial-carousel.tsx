"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { Testimonial } from "@/src/features/home/types";

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
};

/** One large quote at a time with previous/next controls. */
export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const current = testimonials[index];

  if (!current) return null;

  const go = (step: number) => setIndex((value) => (value + step + count) % count);
  const controlClass =
    "border-ink/20 text-ink hover:border-ink/50 hover:bg-ink/5 focus-visible:outline-brass-deep inline-flex size-11 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div aria-roledescription="carousel" className="mx-auto max-w-4xl text-center">
      <figure aria-live="polite" className="min-h-[16rem] sm:min-h-[13rem]" key={index}>
        <blockquote className="font-heading text-ink animate-in fade-in text-[1.9rem] leading-[1.15] duration-500 sm:text-[2.6rem] motion-reduce:animate-none">
          “{current.quote}”
        </blockquote>
        <figcaption className="mt-8">
          <p className="text-ink font-medium">{current.name}</p>
          <p className="label-mono text-stone mt-1.5">
            {current.title} · {current.organization}
          </p>
        </figcaption>
      </figure>
      <div className="mt-10 flex items-center justify-center gap-5">
        <button
          aria-label="Previous testimonial"
          className={controlClass}
          onClick={() => go(-1)}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </button>
        <p className="label-mono text-stone tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>
        <button
          aria-label="Next testimonial"
          className={controlClass}
          onClick={() => go(1)}
          type="button"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
