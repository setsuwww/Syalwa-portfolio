import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Jalankan sebuah builder timeline/tween, tapi otomatis skip kalau user
 * memakai prefers-reduced-motion. Mengembalikan fungsi cleanup.
 */
export function setupAnimations(builder) {
  if (prefersReducedMotion()) return () => {};
  const kill = builder(gsap);
  return () => {
    // ctx.revert() di dalam komponen sudah otomatis membersihkan
    // tween, timeline, ScrollTrigger, dan listener yang didaftarkan
    // melalui gsap.context.
    if (typeof kill === "function") kill();
  };
}

export { gsap, ScrollTrigger };
