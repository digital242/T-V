"use client";

import { useCallback, useLayoutEffect, useState } from "react";

/**
 * Sliding tab underline.
 *
 * How it works, in plain words:
 *  1. We get the active tab element.
 *  2. We read where it sits (left) and how wide it is (width).
 *  3. We give those numbers to one bar under the tabs (plus `top` when tabs wrap to two rows).
 *  4. CSS moves the bar smoothly to the new spot (see `.tab-indicator` in globals.css).
 */
export function useIndicator(getActive: () => HTMLElement | null | undefined, deps: unknown[]) {
  const [style, setStyle] = useState({ left: 0, top: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const el = getActive();
    if (!el) return;
    // top: distance from the tab's bottom edge to the tab bar's bottom edge (non-zero when tabs wrap).
    const parent = el.offsetParent as HTMLElement | null;
    const top = parent ? el.offsetTop + el.offsetHeight - parent.clientHeight : 0;
    // First placement jumps (ready = false); every later move slides.
    setStyle((prev) => ({ left: el.offsetLeft, top, width: el.offsetWidth, ready: prev.width > 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Measure after each change, and again when the window size changes.
  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return style;
}
