"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import {
  ensureGsap,
  gsap,
  hasFinePointer,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/src/lib/motion";

const MAGNET_MAX = 8;

/**
 * Site-wide motion: Lenis smooth scroll synced with ScrollTrigger, magnetic
 * buttons ([data-magnetic]) and the custom cursor. Everything is skipped under
 * prefers-reduced-motion; pointer effects only run on (pointer: fine).
 */
export function MotionProvider() {
  useEffect(() => {
    ensureGsap();
    if (prefersReducedMotion()) return;

    // Lenis drives the native scroll position; ScrollTrigger reads it.
    const lenis = new Lenis({
      lerp: 0.11,
      anchors: { offset: -96 },
      autoRaf: false,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const cleanups: Array<() => void> = [
      () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      },
    ];

    if (hasFinePointer()) {
      cleanups.push(setUpMagnets());
      cleanups.push(setUpCursor());
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}

function setUpMagnets() {
  const movers = new WeakMap<
    HTMLElement,
    { x: (value: number) => void; y: (value: number) => void }
  >();

  const getMover = (el: HTMLElement) => {
    let mover = movers.get(el);
    if (!mover) {
      mover = {
        x: gsap.quickTo(el, "x", { duration: 0.5, ease: "eo" }),
        y: gsap.quickTo(el, "y", { duration: 0.5, ease: "eo" }),
      };
      movers.set(el, mover);
    }
    return mover;
  };

  const onMove = (event: PointerEvent) => {
    const el = (event.target as Element | null)?.closest<HTMLElement>(
      "[data-magnetic]",
    );
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const mover = getMover(el);
    mover.x(gsap.utils.clamp(-MAGNET_MAX, MAGNET_MAX, dx * 0.25));
    mover.y(gsap.utils.clamp(-MAGNET_MAX, MAGNET_MAX, dy * 0.35));
  };

  const onOut = (event: PointerEvent) => {
    const el = (event.target as Element | null)?.closest<HTMLElement>(
      "[data-magnetic]",
    );
    if (!el || el.contains(event.relatedTarget as Node | null)) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "eb", overwrite: "auto" });
  };

  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });
  return () => {
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerout", onOut);
  };
}

/** Lerped dot; brass "View" disc over listing cards; ring over links/buttons. */
function setUpCursor() {
  const cursor = document.createElement("div");
  cursor.setAttribute("aria-hidden", "true");
  cursor.className = "pointer-events-none fixed top-0 left-0 z-[200] opacity-0";
  cursor.style.cssText =
    "width:88px;height:88px;margin:-44px 0 0 -44px;will-change:transform;";
  const disc = document.createElement("div");
  disc.className =
    "absolute inset-0 flex items-center justify-center rounded-full border-solid";
  const label = document.createElement("span");
  label.className = "label-mono text-ink opacity-0";
  label.textContent = "View";
  disc.appendChild(label);
  cursor.appendChild(disc);
  document.body.appendChild(cursor);
  document.documentElement.classList.add("has-cursor");

  gsap.set(disc, {
    scale: 0.1,
    backgroundColor: "#0e2a23",
    borderWidth: 0,
    borderColor: "#0e2a23",
  });
  const toX = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3.out" });
  const toY = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3.out" });

  let state: "dot" | "ring" | "view" | "" = "";
  let dark = false;

  const apply = (next: "dot" | "ring" | "view", onDark: boolean) => {
    if (next === state && onDark === dark) return;
    state = next;
    dark = onDark;
    const tone = onDark ? "#f4efe6" : "#0e2a23";
    if (next === "view") {
      gsap.to(disc, {
        scale: 1,
        backgroundColor: "#b08a4a",
        borderWidth: 0,
        duration: 0.5,
        ease: "eo",
        overwrite: "auto",
      });
      gsap.to(label, { opacity: 1, duration: 0.3, delay: 0.1, overwrite: "auto" });
    } else if (next === "ring") {
      gsap.to(disc, {
        scale: 0.36,
        backgroundColor: "rgba(0,0,0,0)",
        borderWidth: 3,
        borderColor: tone,
        duration: 0.45,
        ease: "eo",
        overwrite: "auto",
      });
      gsap.to(label, { opacity: 0, duration: 0.15, overwrite: "auto" });
    } else {
      gsap.to(disc, {
        scale: 0.1,
        backgroundColor: tone,
        borderWidth: 0,
        duration: 0.45,
        ease: "eo",
        overwrite: "auto",
      });
      gsap.to(label, { opacity: 0, duration: 0.15, overwrite: "auto" });
    }
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    gsap.to(cursor, { opacity: 1, duration: 0.2, overwrite: "auto" });
    toX(event.clientX);
    toY(event.clientY);
    const target = event.target as Element | null;
    const onDark = Boolean(target?.closest(".bg-ink, footer, [data-cursor-dark]"));
    if (target?.closest('[data-cursor="view"]')) apply("view", onDark);
    else if (
      target?.closest("a, button, [role='button'], label, select, summary")
    )
      apply("ring", onDark);
    else apply("dot", onDark);
  };
  const onLeave = () => gsap.to(cursor, { opacity: 0, duration: 0.2 });

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    document.documentElement.classList.remove("has-cursor");
    cursor.remove();
  };
}
