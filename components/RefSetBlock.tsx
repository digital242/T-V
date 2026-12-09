"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Img from "./Img";
import { altFor, type RefItem, type RefSet } from "@/data/products";
import { isCutout, meta } from "@/lib/img";

type Entry = { item: RefItem; numbered: boolean };

const pad = (no: string) => (/^\d$/.test(no) ? `0${no}` : no);
const dash = (v: string) => (v === "—" ? <span className="text-grey">—</span> : v);

/**
 * Reference installations: a modular photo grid with figure tags, followed by
 * the specification table (No. · Equipment · Specification · MOC).
 * Photo → lightbox with its table row as caption. Table row → highlights its photo.
 */
export default function RefSetBlock({
  set,
  headingLevel = 3,
  showTitle = true,
  showTable = true,
}: {
  set: RefSet;
  headingLevel?: 2 | 3;
  showTitle?: boolean;
  showTable?: boolean;
}) {
  const entries: Entry[] = [
    ...set.items.map((item) => ({ item, numbered: true })),
    ...(set.photos ?? []).map((image) => ({
      item: { no: "", equipment: "Project photo", spec: "—", moc: "—", image },
      numbered: false,
    })),
  ];

  const [open, setOpen] = useState<number | null>(null);
  const [highlight, setHighlight] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const hlTimer = useRef<number | undefined>(undefined);
  const [dir, setDir] = useState<1 | -1 | 0>(0);
  const stage = useRef<HTMLDivElement>(null);

  const show = useCallback((i: number, trigger?: HTMLElement | null) => {
    lastTrigger.current = trigger ?? (document.activeElement as HTMLElement);
    setDir(0);
    setOpen(i);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) {
      d.showModal();
      // Origin awareness: the lightbox grows out of the photo that was clicked.
      const t = lastTrigger.current?.getBoundingClientRect();
      if (t && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const r = d.getBoundingClientRect();
        d.style.transformOrigin = `${t.left + t.width / 2 - r.left}px ${t.top + t.height / 2 - r.top}px`;
        d.animate(
          [
            { transform: `scale(${Math.max(0.2, t.width / r.width)})`, opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 360, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" }
        );
      }
    }
    if (open === null && d.open) d.close();
  }, [open]);

  const step = useCallback(
    (d: 1 | -1) => {
      setDir(d);
      setOpen((o) => (o === null ? o : (o + d + entries.length) % entries.length));
    },
    [entries.length]
  );

  // Swipe or drag the photo: it follows the finger; a quick flick or a long pull changes photo
  // (fling), a short pull springs back.
  const swipe = useRef({ x: 0, t: 0, dx: 0, id: -1 });
  const onStageDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    swipe.current = { x: e.clientX, t: performance.now(), dx: 0, id: e.pointerId };
    stage.current?.setPointerCapture(e.pointerId);
    stage.current?.classList.remove("band-back");
  };
  const onStageMove = (e: React.PointerEvent) => {
    if (swipe.current.id !== e.pointerId) return;
    swipe.current.dx = e.clientX - swipe.current.x;
    const img = stage.current?.querySelector<HTMLElement>("img");
    if (img) img.style.transform = `translateX(${swipe.current.dx}px)`;
  };
  const onStageUp = (e: React.PointerEvent) => {
    if (swipe.current.id !== e.pointerId) return;
    const { dx, t } = swipe.current;
    swipe.current.id = -1;
    const v = dx / Math.max(1, performance.now() - t); // px per ms
    const img = stage.current?.querySelector<HTMLElement>("img");
    if (Math.abs(dx) > 80 || (Math.abs(v) > 0.45 && Math.abs(dx) > 20)) {
      if (img) img.style.transform = "";
      step(dx < 0 ? 1 : -1);
    } else if (img) {
      img.classList.add("band-back");
      img.style.transform = "";
      window.setTimeout(() => img.classList.remove("band-back"), 520);
    }
  };

  const onDialogKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const highlightPhoto = (i: number) => {
    setHighlight(i);
    const el = tileRefs.current[i];
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      }
    }
    window.clearTimeout(hlTimer.current);
    hlTimer.current = window.setTimeout(() => setHighlight(null), 2400);
  };

  const H = headingLevel === 2 ? "h2" : "h3";
  const current = open !== null ? entries[open] : null;
  const titleId = `set-${set.id}`;

  return (
    <section aria-labelledby={showTitle ? titleId : undefined} aria-label={showTitle ? undefined : set.title} className="scroll-mt-36">
      {showTitle && (
        <H id={titleId} className="mb-6 scroll-mt-36">
          {set.title}
        </H>
      )}

      {/* Photo grid */}
      <ul data-reveal-stagger className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {entries.map(({ item, numbered }, i) => {
          const m = meta(item.image);
          const wide = m.width / m.height > 1.45 && m.width >= 600;
          const cut = isCutout(item.image);
          // Very small source images are shown at native size, never upscaled.
          const small = m.width < 240 || m.height < 200;
          return (
            <li key={item.image} className={wide ? "col-span-2" : ""}>
              <figure>
                <button
                  ref={(el) => {
                    tileRefs.current[i] = el;
                  }}
                  type="button"
                  data-cursor="View"
                  onClick={(e) => show(i, e.currentTarget)}
                  aria-label={`Enlarge photo: ${numbered ? `figure ${pad(item.no)}, ` : ""}${altFor(item)}`}
                  className={`group relative block w-full text-left ${highlight === i ? "pulse-ring" : ""}`}
                >
                  {numbered && (
                    <span className="fig-tag" aria-hidden="true">
                      {pad(item.no)}
                    </span>
                  )}
                  <Img
                    file={item.image}
                    alt=""
                    sizes={wide ? "(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 600px" : "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px"}
                    ratio="auto"
                    fit={cut ? "contain" : "cover"}
                    frame={cut}
                    hover={!cut && !small}
                    className="h-[180px] sm:h-[240px] lg:h-[280px]"
                    imgClassName={small ? "!object-scale-down" : ""}
                  />
                </button>
                <figcaption className="mt-2 text-[13px] leading-snug text-ink">
                  {numbered ? item.equipment : <span className="text-grey">Project photo</span>}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      {/* Specification table */}
      {showTable && (
        <div data-reveal className="mt-10">
          <table className="spec-table ref-table">
            <caption className="sr-only">{set.title}: supplied equipment with specification and material of construction</caption>
            <thead>
              <tr>
                <th scope="col" className="w-14">
                  No.
                </th>
                <th scope="col" className="md:w-[26%]">
                  Equipment
                </th>
                <th scope="col">Specification</th>
                <th scope="col" className="md:w-[20%]">
                  MOC
                </th>
              </tr>
            </thead>
            <tbody>
              {set.items.map((item, i) => (
                <tr key={item.image} className={highlight === i ? "bg-panel" : "hover:bg-panel/60"}>
                  <td className="font-semibold text-navy">{pad(item.no)}</td>
                  <th scope="row">
                    <button
                      type="button"
                      onClick={() => highlightPhoto(i)}
                      className="text-left font-semibold text-ink underline decoration-rule decoration-1 underline-offset-4 hover:text-navy hover:decoration-navy"
                    >
                      {item.equipment}
                      <span className="sr-only"> (show photo)</span>
                    </button>
                  </th>
                  <td data-label="Specification">{dash(item.spec)}</td>
                  <td data-label="MOC">{dash(item.moc)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {set.footnote && <p className="caption mt-3">{set.footnote}</p>}
        </div>
      )}

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => {
          setOpen(null);
          lastTrigger.current?.focus();
        }}
        onKeyDown={onDialogKey}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-label={current ? altFor(current.item) : "Photo"}
        className="lightbox m-auto max-h-[100dvh] w-full max-w-[1100px] bg-transparent p-0 backdrop:bg-ink/85"
      >
        {current && (
          <div className="bg-white">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2">
              <p className="caption tnum" aria-live="polite">
                {open! + 1} / {entries.length}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()} className="flex h-11 items-center gap-2 px-2 text-[14px] font-semibold text-navy" autoFocus>
                Close
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <div
              ref={stage}
              onPointerDown={onStageDown}
              onPointerMove={onStageMove}
              onPointerUp={onStageUp}
              onPointerCancel={onStageUp}
              className="relative flex touch-pan-y select-none items-center justify-center overflow-hidden bg-panel px-14 py-6"
            >
              <LightboxImage file={current.item.image} alt={altFor(current.item)} dir={dir} />
              {/* Fitts's law: the whole left and right edges are the previous / next targets. */}
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="press absolute inset-y-0 left-0 flex w-14 items-center justify-center text-navy hover:bg-white/60">
                <svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
                  <path d="M8.5 1L2 8l6.5 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="press absolute inset-y-0 right-0 flex w-14 items-center justify-center text-navy hover:bg-white/60">
                <svg width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
                  <path d="M1.5 1L8 8l-6.5 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <table className="spec-table">
              <tbody>
                <tr>
                  <td className="w-16 pl-4 font-semibold text-navy">{current.numbered ? pad(current.item.no) : "—"}</td>
                  <th scope="row" className="font-semibold">
                    {current.item.equipment}
                  </th>
                  <td>{dash(current.item.spec)}</td>
                  <td className="pr-4">{dash(current.item.moc)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </dialog>
    </section>
  );
}

function LightboxImage({ file, alt, dir }: { file: string; alt: string; dir: 1 | -1 | 0 }) {
  const m = meta(file);
  // Never upscale beyond the native width; cap height to the viewport.
  return (
    <Image
      key={file} // new key = new element, so the fade-in runs again for each photo
      src={m.src}
      alt={alt}
      width={m.width}
      height={m.height}
      sizes={`(max-width: 1100px) 90vw, ${m.width}px`}
      placeholder="blur"
      blurDataURL={m.blur}
      draggable={false}
      // Origin awareness: the next photo slides in from the side it is coming from.
      className={`${dir === 1 ? "photo-from-right" : dir === -1 ? "photo-from-left" : "photo-swap"} h-auto max-h-[68vh] w-auto max-w-full object-contain`}
      style={{ maxWidth: Math.min(m.width, 1000) }}
    />
  );
}
