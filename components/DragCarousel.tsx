"use client";

import { useEffect, useRef } from "react";

/**
 * Horizontal scroll-snap row (scroll snap) that can also be dragged with a mouse:
 * - Fling: let go while moving and it keeps gliding, slowing down naturally.
 * - Rubber banding: pulling past either end stretches with growing resistance,
 *   then springs back.
 * Touch screens keep the browser's own swipe, momentum and snap.
 */
export default function DragCarousel({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    let down = false;
    let lastX = 0;
    let lastT = 0;
    let v = 0; // px per ms, positive = content moving left
    let raf = 0;
    let band = 0;

    // Resistance curve: the further you pull, the less it follows (like iOS).
    const rubber = (x: number) => {
      const d = el.clientWidth;
      return (1 - 1 / ((Math.abs(x) * 0.55) / d + 1)) * d * Math.sign(x);
    };
    const setBand = (px: number) => {
      band = px;
      el.style.transform = px ? `translateX(${px}px)` : "";
    };
    const springBack = () => {
      el.classList.add("band-back");
      setBand(0);
      window.setTimeout(() => el.classList.remove("band-back"), 520);
    };
    const max = () => el.scrollWidth - el.clientWidth;

    const snapToNearest = () => {
      const items = Array.from(el.children) as HTMLElement[];
      const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      let best = el.scrollLeft;
      let dist = Infinity;
      for (const it of items) {
        const target = Math.min(max(), Math.max(0, it.offsetLeft - pad));
        const d = Math.abs(target - el.scrollLeft);
        if (d < dist) {
          dist = d;
          best = target;
        }
      }
      el.scrollTo({ left: best, behavior: reduce ? "auto" : "smooth" });
      window.setTimeout(() => (el.style.scrollSnapType = ""), 450);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      cancelAnimationFrame(raf);
      down = true;
      dragging = false;
      startX = lastX = e.clientX;
      startScroll = el.scrollLeft;
      lastT = performance.now();
      v = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!dragging && Math.abs(dx) > 6) {
        dragging = true;
        el.dataset.dragging = "true";
        el.style.scrollSnapType = "none";
        el.setPointerCapture(e.pointerId);
      }
      if (!dragging) return;
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      v = 0.8 * ((lastX - e.clientX) / dt) + 0.2 * v;
      lastX = e.clientX;
      lastT = now;
      const target = startScroll - dx;
      if (target < 0) {
        el.scrollLeft = 0;
        setBand(rubber(-target));
      } else if (target > max()) {
        el.scrollLeft = max();
        setBand(-rubber(target - max()));
      } else {
        el.scrollLeft = target;
        setBand(0);
      }
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (!dragging) return;
      // Swallow the click that ends a drag, so a drag never opens a link.
      el.addEventListener("click", (ev) => ev.preventDefault(), { capture: true, once: true });
      window.setTimeout(() => delete el.dataset.dragging, 0);
      if (band) {
        springBack();
        snapToNearest();
        return;
      }
      if (reduce || Math.abs(v) < 0.05) return snapToNearest();
      // Fling: glide on with the release speed, losing 5% of it each frame.
      let last = performance.now();
      const step = (t: number) => {
        const dt = t - last;
        last = t;
        el.scrollLeft += v * dt;
        v *= Math.pow(0.95, dt / 16);
        const atEdge = el.scrollLeft <= 0 || el.scrollLeft >= max() - 1;
        if (atEdge && Math.abs(v) > 0.3) {
          // Hit the end at speed: a small rubber-band bounce.
          setBand(-Math.sign(v) * Math.min(40, Math.abs(v) * 30));
          requestAnimationFrame(springBack);
          return snapToNearest();
        }
        if (Math.abs(v) > 0.05 && !atEdge) raf = requestAnimationFrame(step);
        else snapToNearest();
      };
      raf = requestAnimationFrame(step);
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("dragstart", (e) => e.preventDefault());
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <ul ref={ref} {...props} className={`drag-scroll ${props.className ?? ""}`}>
      {children}
    </ul>
  );
}
