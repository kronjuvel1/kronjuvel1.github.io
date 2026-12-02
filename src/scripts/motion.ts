import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// The final pipeline state: track filled up to the running stage.
const FINAL = 0.72;
// Progress at which each stage's node lights up (fractions of the track).
const THRESHOLDS = [0.0, 0.33, 0.66, 1.1];

export function initMotion(): void {
  const root = document.documentElement;
  root.dataset.motion = "on";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const heroItems = gsap.utils.toArray<HTMLElement>(".hero-in");
  const pipeline = document.querySelector<HTMLElement>("[data-pipeline]");
  const stages = pipeline ? Array.from(pipeline.querySelectorAll<HTMLElement>(".stage")) : [];
  const applyPipeline = (p: number) => {
    pipeline?.style.setProperty("--p", String(p * FINAL));
    stages.forEach((el, i) => el.classList.toggle("lit", p >= THRESHOLDS[i]));
  };

  if (reduce) {
    gsap.set(heroItems, { opacity: 1, y: 0 });
    applyPipeline(1);
    return;
  }

  // Hero: one orchestrated entrance. The name itself is split and animated by the React Bits SplitText island.
  gsap.timeline({ defaults: { ease: "expo.out", duration: 1.1 } }).to(heroItems, { opacity: 1, y: 0, stagger: 0.08 }, 0.35);

  // Hero: drifts up and dims as the page scrolls over it.
  const heroBody = document.querySelector<HTMLElement>("[data-hero-body]");
  if (heroBody) {
    gsap.to(heroBody, {
      yPercent: -12, opacity: 0.25, ease: "none",
      scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
    });
  }

  // Section headings: lines rise out of a mask as they enter.
  document.fonts.ready.then(() => {
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }),
      });
    });
  });

  // Eyebrows and ledes: a short fade-up.
  gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
    gsap.from(el, {
      y: 24, opacity: 0, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  // Cards and list items: staggered in by row as they scroll into view.
  gsap.set("[data-rise]", { y: 48, opacity: 0 });
  ScrollTrigger.batch("[data-rise]", {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.1, overwrite: true }),
  });

  // Featured media: the frame opens up while the image settles inside it.
  gsap.utils.toArray<HTMLElement>("[data-media]").forEach((frame) => {
    const media = frame.querySelector("img, video");
    const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 90%", end: "top 30%", scrub: 0.8 } });
    tl.fromTo(frame, { clipPath: "inset(10% 8% 10% 8% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 8px)", ease: "none" }, 0);
    if (media) tl.fromTo(media, { scale: 1.18 }, { scale: 1, ease: "none" }, 0);
  });

  // Big contact heading: slides in from the side with the scroll.
  gsap.utils.toArray<HTMLElement>("[data-marquee-in]").forEach((el) => {
    gsap.fromTo(el, { xPercent: 8 }, {
      xPercent: 0, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true },
    });
  });

  // Career pipeline: the track fills with scroll, nodes light as it reaches them.
  if (pipeline) {
    applyPipeline(0);
    const state = { p: 0 };
    ScrollTrigger.create({
      trigger: pipeline,
      start: "top 75%",
      end: "bottom 60%",
      scrub: 0.6,
      animation: gsap.to(state, { p: 1, ease: "none", onUpdate: () => applyPipeline(state.p) }),
    });
  }
}
