"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import Logo from "./Logo";
import Img from "./Img";
import { products } from "@/data/products";
import { brochureFileName, brochureHref, contact } from "@/data/site";

const NAV = [
  { href: "/engineering", label: "Engineering" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaId = useId();
  const megaBtn = useRef<HTMLButtonElement>(null);
  const megaPanel = useRef<HTMLDivElement>(null);
  const mobileBtn = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // Reading progress: share of the page scrolled (0 → 1), written to --progress for the yellow line.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        headerRef.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  // Close menus on navigation
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const closeMega = useCallback((returnFocus = false) => {
    setMegaOpen(false);
    if (returnFocus) megaBtn.current?.focus();
  }, []);

  // Escape + outside click for mega-menu
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMega(true);
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!megaPanel.current?.contains(t) && !megaBtn.current?.contains(t)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [megaOpen, closeMega]);

  // Mobile menu: lock scroll, Escape, simple focus trap
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = mobilePanel.current;
    panel?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        mobileBtn.current?.focus();
      }
      if (e.key === "Tab" && panel) {
        const els = Array.from(panel.querySelectorAll<HTMLElement>("a[href],button:not([disabled])"));
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const onMegaKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setMegaOpen(true);
      requestAnimationFrame(() => megaPanel.current?.querySelector<HTMLElement>("a")?.focus());
    }
  };

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    const links = Array.from(megaPanel.current?.querySelectorAll<HTMLElement>("a") ?? []);
    const i = links.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    const cols = 3;
    const rows = Math.ceil((links.length - 1) / cols);
    let next = -1;
    // Product links are laid out column-major in a 3-column grid; the last link is "All products".
    if (e.key === "ArrowDown") next = Math.min(i + 1, links.length - 1);
    if (e.key === "ArrowUp") next = Math.max(i - 1, 0);
    if (e.key === "ArrowRight") next = i + rows < links.length - 1 ? i + rows : i;
    if (e.key === "ArrowLeft") next = i - rows >= 0 ? i - rows : i;
    if (next >= 0) {
      e.preventDefault();
      links[next].focus();
    }
  };

  const productsActive = pathname.startsWith("/products");
  const colLen = Math.ceil(products.length / 3);
  const columns = [0, 1, 2].map((c) => products.slice(c * colLen, c * colLen + colLen));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3 focus:text-navy"
      >
        Skip to content
      </a>

      {/* Utility bar */}
      <div className="hidden border-b border-rule bg-white lg:block">
        <div className="wrap flex h-9 items-center justify-end gap-6 text-[13px] text-grey">
          <a href={contact.phoneHref} className="hover:text-navy">
            {contact.phoneDisplay}
          </a>
          <a href={`mailto:${contact.email}`} className="hover:text-navy">
            {contact.email}
          </a>
          <a href={brochureHref} download={brochureFileName} data-track="download_brochure" className="font-semibold text-navy hover:underline">
            Download brochure (PDF)
          </a>
        </div>
      </div>

      <header ref={headerRef} className="sticky top-0 z-50 border-b border-rule bg-white">
        <span aria-hidden="true" className="scroll-progress" />
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="THERMODRAIN Tanks & Vessels, home" className="shrink-0">
            <Logo width={156} />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[15px] font-medium">
              <li
                onMouseEnter={() => {
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => setMegaOpen(true), 80);
                }}
                onMouseLeave={() => {
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
                }}
              >
                <button
                  ref={megaBtn}
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls={megaId}
                  onClick={() => setMegaOpen((o) => !o)}
                  onKeyDown={onMegaKeyDown}
                  className={`flex h-[72px] items-center gap-1.5 px-3 transition-colors hover:text-navy ${
                    productsActive || megaOpen ? "text-navy" : "text-ink"
                  }`}
                >
                  Products
                  <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" className={`transition-transform duration-150 ${megaOpen ? "rotate-180" : ""}`}>
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>

                <div
                  id={megaId}
                  ref={megaPanel}
                  onKeyDown={onPanelKeyDown}
                  data-open={megaOpen}
                  inert={!megaOpen}
                  className="mega-panel absolute inset-x-0 top-full border-b border-rule bg-white"
                >
                  <div className="wrap py-8">
                    <div className="grid grid-cols-3 gap-x-6">
                      {columns.map((col, ci) => (
                        <ul key={ci} className="border-t border-navy">
                          {col.map((p, pi) => (
                            // --i staggers the rows: each one slides in a moment after the last.
                            <li key={p.slug} className="border-b border-rule" style={{ "--i": ci + pi * 3 } as React.CSSProperties}>
                              <Link
                                href={`/products/${p.slug}`}
                                aria-current={pathname === `/products/${p.slug}` ? "page" : undefined}
                                className="group flex items-center gap-4 py-3 pr-2 text-[15px] text-ink transition-colors hover:text-navy"
                              >
                                <span className="w-[72px] shrink-0">
                                  <Img file={p.thumb} alt="" sizes="72px" ratio="4/3" hover />
                                </span>
                                <span className="font-medium">{p.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <Link href="/products" className="text-link text-[15px]">
                        All products and materials
                      </Link>
                      <p className="caption">FRP, dual laminate and fluoropolymer-lined process equipment</p>
                    </div>
                  </div>
                </div>
              </li>
              {NAV.map((n) => {
                const active = pathname === n.href || pathname.startsWith(n.href + "/");
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex h-[72px] items-center px-3 transition-colors hover:text-navy ${active ? "text-navy" : "text-ink"}`}
                    >
                      {n.label}
                      {active && <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[2px] bg-yellow" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/rfq" data-magnetic className="btn btn-primary hidden sm:inline-flex">
              Request a quote
            </Link>
            <button
              ref={mobileBtn}
              type="button"
              className="flex h-12 w-12 items-center justify-center text-navy lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={(e) => {
                // Origin awareness: the menu grows out of this button.
                const r = e.currentTarget.getBoundingClientRect();
                mobilePanel.current?.style.setProperty("--ox", `${r.left + r.width / 2}px`);
                mobilePanel.current?.style.setProperty("--oy", `${r.top + r.height / 2}px`);
                setMobileOpen(true);
              }}
            >
              <MorphIcon open={false} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        ref={mobilePanel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-open={mobileOpen}
        inert={!mobileOpen}
        className="fixed inset-0 z-[60] overflow-y-auto bg-white lg:hidden"
      >
        <div className="wrap flex h-[72px] items-center justify-between border-b border-rule">
          <Link href="/" aria-label="THERMODRAIN Tanks & Vessels, home" onClick={() => setMobileOpen(false)}>
            <Logo width={148} />
          </Link>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center text-navy"
            aria-label="Close menu"
            onClick={() => {
              setMobileOpen(false);
              mobileBtn.current?.focus();
            }}
          >
            {/* Morph: the same three lines fold into a cross as the menu opens. */}
            <MorphIcon open={mobileOpen} />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap pb-28 pt-6">
          <p className="label mb-2">Products</p>
          <ul className="border-t border-navy">
            {products.map((p, i) => (
              <li key={p.slug} className="border-b border-rule" style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/products/${p.slug}`} className="flex min-h-12 items-center py-2 text-[16px] text-ink" onClick={() => setMobileOpen(false)}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 border-t border-navy">
            {[{ href: "/products", label: "All products" }, ...NAV, { href: "/site-services", label: "Site services" }, { href: "/emerging-markets", label: "Solar & semiconductor" }].map((n, i) => (
              <li key={n.href} className="border-b border-rule" style={{ "--i": i + 4 } as React.CSSProperties}>
                <Link href={n.href} className="flex min-h-12 items-center py-2 text-[18px] font-semibold text-navy" onClick={() => setMobileOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4">
            <Link href="/rfq" className="btn btn-primary w-full" onClick={() => setMobileOpen(false)}>
              Request a quote
            </Link>
            <a href={contact.phoneHref} className="text-link">
              {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="text-link break-all">
              {contact.email}
            </a>
            <a href={brochureHref} download={brochureFileName} data-track="download_brochure" className="text-link">
              Download brochure (PDF)
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

function MorphIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="morph-icon" data-open={open}>
      <span />
      <span />
      <span />
    </span>
  );
}
