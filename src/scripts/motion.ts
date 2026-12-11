import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One kind of motion: a short fade-up for every [data-fade] block as it scrolls into view.
 * With reduced motion everything is shown in place.
 */
export function initMotion(): void {
  document.documentElement.dataset.motion = "on";
  const blocks = gsap.utils.toArray<HTMLElement>("[data-fade]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(blocks, { opacity: 1, y: 0 });
    return;
  }
  ScrollTrigger.batch(blocks, {
    start: "top 94%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, overwrite: true }),
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
