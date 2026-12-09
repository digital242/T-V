"use client";

import { useLayoutEffect } from "react";

/** Tells a waiting shared-element transition (TransitionLink) that this page is on screen. */
export default function VtReady() {
  useLayoutEffect(() => {
    window.dispatchEvent(new Event("vt-ready"));
  }, []);
  return null;
}
