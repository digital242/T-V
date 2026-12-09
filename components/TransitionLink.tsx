"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = React.ComponentProps<typeof Link> & { href: string };

/**
 * Shared element transition: the product photo and title in a tile fly into
 * the product page's opener photo and heading (View Transitions API).
 * Inside the link, mark the photo with data-vt="image" and the title with data-vt="title".
 * Browsers without view transitions, or users who ask for reduced motion, get a normal link.
 */
export default function TransitionLink({ href, onClick, ...rest }: Props) {
  const router = useRouter();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void> } };
        if (
          e.defaultPrevented ||
          !doc.startViewTransition ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        e.preventDefault();
        const a = e.currentTarget;
        // Only one element may carry each name: release them from the current page's opener first.
        document.querySelectorAll<HTMLElement>("[data-vt-name]").forEach((el) => (el.style.viewTransitionName = ""));
        const img = a.querySelector<HTMLElement>('[data-vt="image"]');
        const title = a.querySelector<HTMLElement>('[data-vt="title"]');
        if (img) img.style.viewTransitionName = "product-hero";
        if (title) title.style.viewTransitionName = "product-title";
        doc.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              // The product page announces itself once its opener is on screen ("vt-ready").
              const done = () => {
                window.removeEventListener("vt-ready", done);
                clearTimeout(t);
                resolve();
              };
              const t = window.setTimeout(done, 1500);
              window.addEventListener("vt-ready", done);
              router.push(href);
            })
        );
      }}
    />
  );
}
