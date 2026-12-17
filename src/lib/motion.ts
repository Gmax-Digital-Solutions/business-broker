import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

/** Registers GSAP plugins and the easing tokens once, in the browser only. */
export function ensureGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  // Mirrors the CSS easing tokens in app/globals.css.
  CustomEase.create("eo", "0.16,1,0.3,1");
  CustomEase.create("eb", "0.34,1.56,0.64,1");
  CustomEase.create("ec", "0.76,0,0.24,1");
  registered = true;
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function hasFinePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

/** Seconds to wait so load animations play as the page-open curtain lifts. */
export function curtainDelay() {
  if (typeof document === "undefined") return 0;
  return document.querySelector("[data-curtain-active]") ? 0.75 : 0;
}

export { gsap, ScrollTrigger, SplitText };
