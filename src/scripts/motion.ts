import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// The final pipeline state: track filled up to the running stage.
const FINAL = 0.72;
// Progress at which each stage's node lights up (fractions of the track).
const THRESHOLDS = [0.0, 0.33, 0.66, 1.1];

export function initMotion(): void {
  const root = document.documentElement;
  root.dataset.motion = "on";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero: one orchestrated entrance
  const heroItems = gsap.utils.toArray<HTMLElement>(".hero-in");
  const gateLabels = gsap.utils.toArray<HTMLElement>(".gate-label");
  if (reduce) {
    gsap.set([...heroItems, ...gateLabels], { opacity: 1, y: 0 });
  } else {
    const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.1 } });
    tl.to(heroItems, { opacity: 1, y: 0, stagger: 0.08 }, 0.1)
      .to(gateLabels, { opacity: 1, duration: 0.6, stagger: 0.15, ease: "power1.out" }, 0.8);
  }

  // Career pipeline: the track fills with scroll, nodes light as it reaches them
  const pipeline = document.querySelector<HTMLElement>("[data-pipeline]");
  if (!pipeline) return;
  const stages = Array.from(pipeline.querySelectorAll<HTMLElement>(".stage"));

  const apply = (p: number) => {
    pipeline.style.setProperty("--p", String(p * FINAL));
    stages.forEach((el, i) => el.classList.toggle("lit", p >= THRESHOLDS[i]));
  };

  if (reduce) {
    apply(1);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  apply(0);
  const state = { p: 0 };
  ScrollTrigger.create({
    trigger: pipeline,
    start: "top 75%",
    end: "bottom 60%",
    scrub: 0.6,
    animation: gsap.to(state, { p: 1, ease: "none", onUpdate: () => apply(state.p) }),
  });
}
