/**
 * One kind of motion: a short fade-up for every [data-fade] block as it scrolls into view.
 * An IntersectionObserver adds .in; the transition itself lives in global.css. Blocks that enter
 * together are staggered by 60ms. With reduced motion everything is shown in place.
 */
export function initMotion(): void {
  document.documentElement.dataset.motion = "on";
  const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-fade]"));
  const show = (el: HTMLElement) => el.classList.add("in");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    blocks.forEach(show);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${i * 60}ms`;
          show(el);
          io.unobserve(el);
        });
    },
    // Same trigger point as before: when the block's top passes 94% of the viewport height.
    { rootMargin: "0px 0px -6% 0px" },
  );
  blocks.forEach((el) => io.observe(el));
}
