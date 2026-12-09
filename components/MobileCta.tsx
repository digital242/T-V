"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Fitts's law: on phones, one large "Request a quote" target sits in thumb reach
 * once the visitor scrolls past the first screen.
 * Von Restorff effect: it is the only yellow button on the page, so it stands out.
 */
export default function MobileCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const hidden = pathname === "/rfq" || pathname === "/contact";

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 220;
      setShow(window.scrollY > window.innerHeight * 0.6 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden, pathname]);

  if (hidden) return null;
  return (
    <Link
      href="/rfq"
      data-show={show}
      tabIndex={show ? undefined : -1}
      aria-hidden={show ? undefined : true}
      className="mobile-cta squash fixed bottom-5 left-5 right-[88px] z-40 flex h-14 items-center justify-center gap-2 bg-yellow text-[16px] font-semibold text-navy shadow-[0_6px_20px_rgba(28,35,51,0.18)] md:hidden"
    >
      Request a quote
      <span aria-hidden="true">→</span>
    </Link>
  );
}
