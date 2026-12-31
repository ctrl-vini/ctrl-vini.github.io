import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

export const lenis = reducedMotion ? null : new Lenis({ lerp: 0.09 });

if (lenis) {
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const scrollToTop = (immediate = true) => {
  if (lenis) lenis.scrollTo(0, immediate ? { immediate: true, force: true } : {});
  else window.scrollTo(0, 0);
};

export { gsap, ScrollTrigger };
