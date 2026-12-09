"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Rolling numbers: every digit is a column 0–9 that rolls to its value when it
 * scrolls into view, and rolls again whenever the value changes (e.g. a filter count).
 * Screen readers get the plain value; the columns are decoration.
 */
export default function RollingNumber({ value, className = "" }: { value: string | number; className?: string }) {
  const text = String(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setRolled(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRolled(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const chars = text.split("");
  // Columns are keyed from the right, so "12" → "4" keeps the units column and rolls it.
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="roll" data-rolled={rolled ? "" : undefined}>
        {chars.map((ch, i) => {
          const fromRight = chars.length - i;
          if (!/\d/.test(ch)) return <span key={`s${fromRight}`}>{ch}</span>;
          return (
            <span key={`d${fromRight}`} className="roll-col" style={{ "--digit": ch, "--col": i } as React.CSSProperties}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          );
        })}
      </span>
    </span>
  );
}
