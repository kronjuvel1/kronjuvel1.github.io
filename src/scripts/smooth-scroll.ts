// Native smooth scrolling (CSS scroll-behavior + scroll-padding for the sticky bar), plus the
// header behaviour: the name slides into the bar once the big headline has scrolled away,
// and the link for the section in view is marked.

/** Scrolls to a selector or element. Kept as a function so other scripts (Ctrl K) can call it. */
export function scrollToTarget(target: string | HTMLElement, immediate = false): void {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: immediate || reduce ? "auto" : "smooth" });
}

export function initSmoothScroll(): void {
  window.addEventListener("site:scrollto", (e) => scrollToTarget((e as CustomEvent<string>).detail));

  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>("[data-header]");
  // The point past which the name moves into the bar: the bottom of the page's headline, or 160px.
  const marker = document.querySelector<HTMLElement>("[data-hero-name]");
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav][href^="#"]'));
  const sections = navLinks
    .map((a) => ({ a, el: document.querySelector<HTMLElement>(a.getAttribute("href")!) }))
    .filter((s): s is { a: HTMLAnchorElement; el: HTMLElement } => !!s.el);

  // Project pages keep the name in the bar all the time (data-pinned).
  const pinned = header?.hasAttribute("data-pinned") ?? false;

  const onScroll = () => {
    const past = marker ? marker.getBoundingClientRect().bottom < (header?.offsetHeight ?? 72) : window.scrollY > 400;
    if (!pinned) header?.classList.toggle("is-scrolled", past);
    root.classList.toggle("is-scrolled-page", past);

    if (sections.length) {
      const line = window.innerHeight / 3;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      let current: HTMLElement | null = null;
      for (const s of sections) if (s.el.getBoundingClientRect().top <= line) current = s.el;
      if (window.scrollY >= max - 2) current = sections[sections.length - 1].el;
      for (const s of sections) {
        if (s.el === current) s.a.setAttribute("aria-current", "true");
        else s.a.removeAttribute("aria-current");
      }
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
}

/** Kept for older callers; smooth scrolling is native now, so there is nothing to resize. */
export function getLenis(): null { return null; }
