"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Doherty threshold: if a page change takes longer than 120 ms, a thin yellow bar
 * appears at the top straight away, so the click always gets an answer.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented && !(e.target as Element)?.closest?.("a")) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setState("loading"), 120);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    window.clearTimeout(timer.current);
    setState((s) => (s === "loading" ? "done" : "idle"));
  }, [pathname]);

  return <span aria-hidden="true" className="nav-progress" data-state={state} />;
}
