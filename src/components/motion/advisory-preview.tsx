"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

import { ensureGsap, gsap, hasFinePointer, prefersReducedMotion } from "@/src/lib/motion";

/**
 * Hover image preview that follows the cursor over rows marked
 * data-preview="/path.jpg". Fine pointers only; decorative (aria-hidden).
 */
export function AdvisoryPreview({
  images,
  children,
}: {
  images: string[];
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const preview = previewRef.current;
    if (!root || !preview) return;
    ensureGsap();
    if (!hasFinePointer() || prefersReducedMotion()) return;

    const toX = gsap.quickTo(preview, "x", { duration: 0.6, ease: "eo" });
    const toY = gsap.quickTo(preview, "y", { duration: 0.6, ease: "eo" });

    const onMove = (event: PointerEvent) => {
      const row = (event.target as Element).closest<HTMLElement>("[data-preview]");
      toX(event.clientX + 24);
      toY(event.clientY - 120);
      if (row) {
        setActive(row.dataset.preview ?? null);
        gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "eo", overwrite: "auto" });
      } else {
        gsap.to(preview, { autoAlpha: 0, scale: 0.9, duration: 0.3, overwrite: "auto" });
      }
    };
    const onLeave = () =>
      gsap.to(preview, { autoAlpha: 0, scale: 0.9, duration: 0.3, overwrite: "auto" });

    gsap.set(preview, { autoAlpha: 0, scale: 0.9 });
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden aspect-[16/10] w-72 overflow-hidden rounded-[14px] shadow-[0_30px_60px_-30px_rgb(14_42_35/0.55)] [@media(hover:hover)_and_(pointer:fine)]:block"
        ref={previewRef}
        style={{ visibility: "hidden" }}
      >
        {images.map((src) => (
          <Image
            alt=""
            className={`object-cover transition-opacity duration-300 ${active === src ? "opacity-100" : "opacity-0"}`}
            fill
            key={src}
            sizes="288px"
            src={src}
          />
        ))}
      </div>
    </div>
  );
}
