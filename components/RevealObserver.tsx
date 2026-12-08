"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveal for the whole site.
 *
 * Any element with `data-reveal` starts a little lower and see-through
 * (styles in globals.css). When it scrolls into view we set
 * `data-revealed`, and CSS fades it up into place. Once shown, it stays shown.
 *
 * Children of a `data-reveal-stagger` parent appear one after another:
 * each one waits a bit longer than the one before it (`--reveal-i`).
 *
 * New elements added later (filters, route changes) are picked up by a
 * MutationObserver, so pages never need to call anything themselves.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // User asked for less motion, or old browser: show everything and stop.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js-reveal");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-revealed", "");
          io.unobserve(e.target); // shown once is enough
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    // Give each child of a stagger group its place in the queue (0, 1, 2 …).
    const prepare = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        Array.from(group.children).forEach((child, i) => {
          const el = child as HTMLElement;
          if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "");
          el.style.setProperty("--reveal-i", String(i % 8)); // cap delay so long lists never feel slow
        });
      });
      root.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));
    };

    prepare(document);

    // Watch for new elements (filter results, client navigation).
    const mo = new MutationObserver((list) => {
      for (const m of list) m.addedNodes.forEach((n) => n instanceof HTMLElement && prepare(n.parentElement ?? n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
