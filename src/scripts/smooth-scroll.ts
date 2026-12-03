import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Lenis already honours the page's scroll-padding-top (room for the fixed header), so no extra offset here.
const HEADER_OFFSET = 0;

let lenis: Lenis | null = null;

/** Smooth-scrolls to a selector or element. Falls back to a native jump with reduced motion. */
export function scrollToTarget(target: string | HTMLElement, immediate = false): void {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: HEADER_OFFSET, immediate, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

/**
 * Lenis drives the scroll, GSAP's ticker drives Lenis, and every Lenis frame updates
 * ScrollTrigger, so scroll-triggered fades fire at the right moment.
 */
export function initSmoothScroll(): Lenis | null {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduce) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: false });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // In-page links (#work, #meet, ...) go through Lenis so they glide instead of jumping.
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute("href")!;
    if (hash === "#") return;
    const el = document.querySelector<HTMLElement>(hash);
    if (!el) return;
    e.preventDefault();
    scrollToTarget(el);
    history.pushState(null, "", hash);
    // Keep keyboard users where they jumped (skip link, nav).
    el.setAttribute("tabindex", el.getAttribute("tabindex") ?? "-1");
    el.focus({ preventScroll: true });
  });

  // Other scripts (the Ctrl K palette) ask for a scroll with this event.
  window.addEventListener("site:scrollto", (e) => scrollToTarget((e as CustomEvent<string>).detail));

  // Header: stays on screen. Past the first few pixels it turns into the floating bar,
  // fills a thin progress line, and highlights the section in view.
  const header = document.querySelector<HTMLElement>("[data-header]");
  const progress = document.querySelector<HTMLElement>("[data-progress]");
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav][href^="#"]'));
  const sections = navLinks
    .map((a) => ({ a, el: document.querySelector<HTMLElement>(a.getAttribute("href")!) }))
    .filter((s): s is { a: HTMLAnchorElement; el: HTMLElement } => !!s.el);

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 24);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress?.style.setProperty("--progress", String(max > 0 ? Math.min(1, y / max) : 0));

    if (sections.length) {
      // The active section is the last one whose top has passed a line a third of the way down the screen.
      const line = window.innerHeight / 3;
      // The bar and the phone menu both link each section, so match by target, not by link.
      let current: HTMLElement | null = null;
      for (const s of sections) if (s.el.getBoundingClientRect().top <= line) current = s.el;
      if (y >= max - 2) current = sections[sections.length - 1].el; // reached the bottom: the last section
      for (const s of sections) {
        if (s.el === current) s.a.setAttribute("aria-current", "true");
        else s.a.removeAttribute("aria-current");
      }
    }
  };
  if (lenis) lenis.on("scroll", onScroll);
  else window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // Islands hydrate and fonts swap in after first layout; re-measure every trigger once they settle.
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener("load", () => setTimeout(refresh, 200));

  // Arriving on /#work should still land on the section.
  if (location.hash) requestAnimationFrame(() => scrollToTarget(location.hash, true));

  return lenis;
}

/** The running Lenis instance, if smooth scrolling is on. */
export function getLenis(): Lenis | null { return lenis; }

export function stopScroll(): void { lenis?.stop(); }
export function startScroll(): void { lenis?.start(); }
