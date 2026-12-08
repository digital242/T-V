"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor effects (desktop with a mouse only).
 *
 * 1. Follower ring: a soft ring trails the pointer.
 *    - Over links and buttons it grows.
 *    - Over elements with data-cursor="View" (photos, cards) it becomes a navy disc with that word.
 *    - Over text fields it hides, so the I-beam stays clear.
 * 2. Magnetic buttons: elements with `data-magnetic` lean a few pixels toward the pointer.
 * 3. Parallax: inside a `data-parallax` box, the `.parallax-layer` drifts against the pointer.
 *
 * The real cursor is never hidden. Nothing runs on touch screens or with reduced motion.
 */
export default function CursorFX() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const el = ring.current!;
    document.documentElement.classList.add("has-cursor-fx");

    // Where the pointer is (target) and where the ring is drawn (current).
    let tx = -100,
      ty = -100,
      cx = -100,
      cy = -100;
    let frame = 0;
    let magnet: HTMLElement | null = null;
    let parallax: HTMLElement | null = null;

    // Each frame, the ring moves 20% of the way to the pointer: a smooth, slightly lazy follow.
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.dataset.visible = "true";

      // Magnetic pull: move the element 20% of the distance from its centre to the pointer (max ~10px).
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        magnet.style.transform = `translate(${Math.max(-10, Math.min(10, dx))}px, ${Math.max(-8, Math.min(8, dy))}px)`;
      }

      // Parallax: pointer position inside the box as -0.5 … 0.5, handed to CSS as --px / --py.
      if (parallax) {
        const r = parallax.getBoundingClientRect();
        parallax.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        parallax.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      }
    };

    // Decide what the ring should look like for whatever is under the pointer.
    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement;

      const viewEl = t.closest<HTMLElement>("[data-cursor]");
      // Buttons already fill with yellow, so the ring steps aside there.
      const field = t.closest("input, textarea, select, iframe, .btn");
      const action = t.closest("a, button, [role='tab'], label, summary");

      if (viewEl) {
        el.dataset.state = "label";
        label.current!.textContent = viewEl.dataset.cursor || "View";
      } else if (field) el.dataset.state = "hidden";
      else if (action) el.dataset.state = "hover";
      else el.dataset.state = "";

      // Magnetic element entered or left?
      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (m !== magnet) {
        if (magnet) magnet.style.transform = "";
        magnet = m;
      }

      // Parallax box entered or left?
      const p = t.closest<HTMLElement>("[data-parallax]");
      if (p !== parallax) {
        if (parallax) {
          parallax.style.setProperty("--px", "0");
          parallax.style.setProperty("--py", "0");
        }
        parallax = p;
      }
    };

    const onLeaveWindow = () => (el.dataset.visible = "false");
    const onDown = () => el.classList.add("is-pressed");
    const onUp = () => el.classList.remove("is-pressed");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-cursor-fx");
    };
  }, []);

  return (
    <div ref={ring} aria-hidden="true" className="cursor-ring" data-visible="false">
      <span ref={label} className="cursor-label" />
    </div>
  );
}
