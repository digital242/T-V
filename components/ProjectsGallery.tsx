"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Img from "./Img";
import RollingNumber from "./RollingNumber";
import { altFor, type ProjectCard } from "@/data/products";
import { isCutout } from "@/lib/img";
import { useIndicator } from "@/lib/use-indicator";

const pad = (no: string) => (/^\d$/.test(no) ? `0${no}` : no);

/** Aligned grid of every reference photo with plain-text filter tabs (keyboard: arrow keys). */
export default function ProjectsGallery({ cards, filters }: { cards: ProjectCard[]; filters: { key: string; label: string }[] }) {
  const [active, setActive] = useState("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // Sliding underline: follows whichever tab is active.
  const activeIndex = filters.findIndex((f) => f.key === active);
  const bar = useIndicator(() => tabRefs.current[activeIndex], [activeIndex]);

  // Deep-link support: /projects#ducting
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h && filters.some((f) => f.key === h)) setActive(h);
  }, [filters]);

  const visible = useMemo(() => (active === "all" ? cards : cards.filter((c) => c.category === active)), [active, cards]);
  const counts = useMemo(() => {
    const m: Record<string, number> = { all: cards.length };
    for (const c of cards) m[c.category] = (m[c.category] ?? 0) + 1;
    return m;
  }, [cards]);

  const select = (key: string) => {
    setActive(key);
    history.replaceState(null, "", key === "all" ? location.pathname : `#${key}`);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % filters.length;
    if (e.key === "ArrowLeft") n = (i - 1 + filters.length) % filters.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = filters.length - 1;
    if (n >= 0) {
      e.preventDefault();
      tabRefs.current[n]?.focus();
      select(filters[n].key);
    }
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter projects by product"
        className="relative -mx-6 flex snap-x snap-mandatory gap-x-6 gap-y-1 overflow-x-auto border-b border-rule px-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {filters.map((f, i) => {
          const on = f.key === active;
          return (
            <button
              key={f.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`tab-${f.key}`}
              aria-selected={on}
              aria-controls="projects-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(f.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative -mb-px shrink-0 snap-start py-3 text-[15px] transition-colors ${on ? "font-semibold text-navy" : "text-grey hover:text-navy"}`}
            >
              {f.label}
              <span className="tnum ml-1.5 text-[12px] text-grey">{counts[f.key] ?? 0}</span>
            </button>
          );
        })}
        {/* One bar for all tabs. It slides to the active tab (left + width from useIndicator).
            On a wrapped second row it also moves down, because offsetTop changes with it. */}
        <span
          aria-hidden="true"
          data-ready={bar.ready ? "true" : "false"}
          className="tab-indicator"
          style={{ width: bar.width, transform: `translate(${bar.left}px, ${bar.top}px)` }}
        />
      </div>

      <div id="projects-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="mt-10 outline-none">
        <p className="sr-only" aria-live="polite">
          {visible.length} projects shown
        </p>
        {/* Change blindness: the count rolls to its new value and flashes, so the change is noticed. */}
        <p aria-hidden="true" className="caption relative -mt-4 mb-6 inline-block px-1">
          <span key={active} className="flash-change absolute inset-0" />
          <span className="relative">
            Showing <RollingNumber value={visible.length} className="font-semibold text-navy" /> {visible.length === 1 ? "project" : "projects"}
          </span>
        </p>
        {/* key={active}: a new filter makes a fresh list, so every card plays its entry animation.
            --i staggers the first rows; after 12 cards they all come in together. */}
        <ul key={active} className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((c, i) => {
            const cut = isCutout(c.image);
            return (
              <li key={c.key} className="card-in" style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
                <Link href={c.href} data-cursor="Open" className="group block">
                  <div className="relative">
                    {c.no && (
                      <span className="fig-tag" aria-hidden="true">
                        {pad(c.no)}
                      </span>
                    )}
                    <Img
                      file={c.image}
                      alt={altFor(c)}
                      ratio="1/1"
                      fit={cut ? "contain" : "cover"}
                      frame={cut}
                      hover={!cut}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    />
                  </div>
                  <div className="mt-3 border-b border-rule pb-3 text-[14px] leading-snug">
                    <p className="text-[12px] font-semibold text-navy">
                      {c.categoryLabel}
                      {c.setTitle ? ` · ${c.setTitle}` : ""}
                    </p>
                    <h2 className="mt-1 text-[15px] font-semibold tracking-normal text-ink group-hover:text-navy">{c.equipment}</h2>
                    <dl className="tnum mt-1.5 space-y-0.5 text-grey">
                      <div>
                        <dt className="sr-only">Specification</dt>
                        <dd>{c.spec}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold">MOC </dt>
                        <dd className="inline">{c.moc}</dd>
                      </div>
                    </dl>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
