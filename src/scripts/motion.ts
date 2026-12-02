import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * The page has one kind of motion: a short fade-up. The hero items get it on load
 * (the name itself is split and animated by the React Bits SplitText island),
 * and every [data-fade] block gets it once as it scrolls into view.
 */
export function initMotion(): void {
  document.documentElement.dataset.motion = "on";
  const heroItems = gsap.utils.toArray<HTMLElement>(".hero-in");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(heroItems, { opacity: 1, y: 0 });
    return;
  }

  gsap.to(heroItems, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, delay: 0.3 });

  gsap.set("[data-fade]", { y: 16, opacity: 0 });
  ScrollTrigger.batch("[data-fade]", {
    start: "top 92%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });
}
