/**
 * Plays the animated diagram ([data-flow]) nearest the viewport centre:
 * sets data-playing on it and clears it from the rest. Shared by Flow and Arch.
 */
// One shared observer: only the strip nearest the viewport centre plays.
const flows = [...document.querySelectorAll<HTMLElement>("[data-flow]")];
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const visible = new Set<HTMLElement>();
let current: HTMLElement | null = null;
const pick = () => {
  let best: HTMLElement | null = null;
  let bestD = Infinity;
  if (!reduce.matches) {
    const mid = innerHeight / 2;
    for (const el of visible) {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) [best, bestD] = [el, d];
    }
  }
  if (best === current) return;
  current?.removeAttribute("data-playing");
  best?.setAttribute("data-playing", "");
  current = best;
};
if ("IntersectionObserver" in window && flows.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.intersectionRatio >= 0.4) visible.add(el);
        else visible.delete(el);
      }
      pick();
    },
    { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
  );
  flows.forEach((f) => io.observe(f));
  let raf = 0;
  addEventListener(
    "scroll",
    () => {
      if (visible.size < 2 || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        pick();
      });
    },
    { passive: true }
  );
  reduce.addEventListener("change", pick);
}
