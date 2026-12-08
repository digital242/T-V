"use client";

import { useEffect, useRef, useState } from "react";
import { useIndicator } from "@/lib/use-indicator";

/**
 * Sticky tabs for the reference sets on a product page.
 *
 * - Sticks just under the site header while you scroll the sets.
 * - "Scroll spy": the tab of the set you are reading lights up by itself.
 * - Click a tab: the page glides to that set (or jumps, if the user prefers less motion).
 * - One underline slides between tabs (useIndicator).
 */
export default function SetTabs({ sets }: { sets: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sets[0]?.id);
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  // While the page glides after a click, keep the clicked tab lit (don't flicker through the sets in between).
  const lockUntil = useRef(0);
  const index = Math.max(0, sets.findIndex((s) => s.id === active));
  const bar = useIndicator(() => refs.current[index], [index]);

  // Scroll spy: the active set is the last one whose heading has passed the line under the sticky bars.
  useEffect(() => {
    let frame = 0;
    const LINE = 180; // px from the top of the window
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (Date.now() < lockUntil.current) return;
        let current = sets[0]?.id;
        for (const s of sets) {
          const el = document.getElementById(`set-${s.id}`);
          if (el && el.getBoundingClientRect().top <= LINE) current = s.id;
        }
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [sets]);

  // Keep the active tab visible when the bar scrolls sideways on phones.
  // Only the tab strip scrolls sideways; the page itself must never move here.
  useEffect(() => {
    const tab = refs.current[index];
    const strip = tab?.closest("ul");
    if (tab && strip) strip.scrollTo({ left: Math.max(0, tab.offsetLeft - 24), behavior: "smooth" });
  }, [index]);

  const go = (e: React.MouseEvent, id: string) => {
    const target = document.getElementById(`set-${id}`);
    if (!target) return;
    e.preventDefault();
    lockUntil.current = Date.now() + 1500;
    window.addEventListener("scrollend", () => (lockUntil.current = 0), { once: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#set-${id}`);
    setActive(id);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true }); // keyboard and screen-reader users land on the set too
  };

  return (
    <nav aria-label="Reference sets" className="sticky top-[72px] z-30 -mx-6 mt-6 border-b border-rule bg-white/95 px-6 backdrop-blur-[2px]">
      <ul className="relative flex gap-x-8 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
        {sets.map((s, i) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                ref={(el) => {
                  refs.current[i] = el;
                }}
                href={`#set-${s.id}`}
                onClick={(e) => go(e, s.id)}
                aria-current={on ? "true" : undefined}
                className={`block py-3.5 text-[15px] transition-colors duration-200 ${on ? "font-semibold text-navy" : "text-grey hover:text-navy"}`}
              >
                {s.title}
              </a>
            </li>
          );
        })}
        <li aria-hidden="true" className="tab-indicator" data-ready={bar.ready ? "true" : "false"} style={{ width: bar.width, transform: `translateX(${bar.left}px)` }} />
      </ul>
    </nav>
  );
}
