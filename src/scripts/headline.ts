/**
 * Homepage headline: as the page scrolls, the big "ROBERTO SANTOS" shrinks and glides into the
 * top-left of the sticky bar, ending exactly where the small name sits, and reverses on the way up.
 *
 * A fixed copy of the headline does the moving (the real one keeps its space in the layout but is
 * hidden), driven straight from the scroll position, so it tracks the scroll in both directions.
 * Skipped when the headline wraps onto two lines (phones) or the visitor asks for reduced motion;
 * then the name simply fades into the bar (see smooth-scroll.ts).
 */
export function initHeadline(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero-name]");
  const header = document.querySelector<HTMLElement>("[data-header]");
  const target = header?.querySelector<HTMLElement>(".nav-name");
  if (!hero || !header || !target) return;

  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const flyer = document.createElement("span");
  flyer.className = "hero-flyer";
  flyer.setAttribute("aria-hidden", "true");
  flyer.textContent = hero.textContent;
  document.body.append(flyer);
  // Once docked, the copy sits over the bar's name link, so it acts like it: click goes to the top.
  flyer.addEventListener("click", () => target.closest("a")?.click());

  // Measured at rest; refreshed on resize and when fonts finish loading.
  let m: { left: number; top: number; h: number; below: number; headerH: number; endLeft: number; endTop: number; scale: number } | null = null;

  const measure = () => {
    const cs = getComputedStyle(hero);
    const oneLine = hero.getBoundingClientRect().height < parseFloat(cs.fontSize) * 1.4;
    const next = hero.nextElementSibling as HTMLElement | null;
    if (reduce.matches || !oneLine || !next) {
      m = null;
      root.classList.remove("fly-on");
      return;
    }
    Object.assign(flyer.style, { fontSize: cs.fontSize, fontWeight: cs.fontWeight, letterSpacing: cs.letterSpacing, lineHeight: cs.lineHeight, textTransform: cs.textTransform });
    const y = window.scrollY;
    const r = hero.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(hero);
    const text = range.getBoundingClientRect(); // the glyphs, not the full-width block
    const t = target.getBoundingClientRect();
    const scale = t.width / text.width; // end at the bar name's exact width, for a seamless hand-off
    m = {
      left: text.left,
      top: r.top + y,                                   // headline top, in document coordinates
      h: r.height,
      below: next.getBoundingClientRect().top + y,      // the rule under the headline, in document coordinates
      headerH: header.offsetHeight,
      endLeft: t.left,
      endTop: t.top + t.height / 2 - (r.height * scale) / 2,
      scale,
    };
    root.classList.add("fly-on");
  };

  // The headline scrolls up normally until it meets the bar. Then it stays just under the bar and
  // shrinks as the content below pushes up against it, so it never overlaps the bar's links or the
  // content. Once it's small, it slots up into the bar's corner.
  const GAP = 16;          // space kept between the headline and the content below
  const SNAP = 0.28;       // size (as a share of the full headline) at which it starts moving into the bar
  const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
  let frame = 0;
  const update = () => {
    frame = 0;
    if (!m) return;
    const y = window.scrollY;
    const pin = m.headerH + 10;
    const top1 = Math.max(m.top - y, pin);
    const space = m.below - y - GAP - top1;            // room left above the content
    const squeeze = Math.min(1, space / m.h);
    let s: number, top: number, left: number;
    if (squeeze > SNAP) {
      s = squeeze; top = top1; left = m.left;
    } else {
      const q = ease(Math.min(1, Math.max(0, 1 - Math.max(0, space) / (m.h * SNAP))));
      s = SNAP + (m.scale - SNAP) * q;
      top = pin + (m.endTop - pin) * q;
      left = m.left + (m.endLeft - m.left) * q;
    }
    flyer.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${s})`;
    flyer.classList.toggle("docked", s <= m.scale * 1.02);
  };
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

  // The bar is sticky at the top, so the name's place in it doesn't depend on the scroll.
  // Its hidden state is nudged down 12px, so take that off while measuring.
  const remeasure = () => {
    root.classList.add("fly-measure");
    measure();
    root.classList.remove("fly-measure");
    update();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => remeasure());
  reduce.addEventListener("change", () => remeasure());
  document.fonts?.ready.then(remeasure);
  remeasure();
}
