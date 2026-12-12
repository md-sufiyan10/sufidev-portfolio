"use client";

import { useEffect } from "react";

export default function ProjectsScrollReset() {
  useEffect(() => {
    if (window.location.hash) return undefined;

    const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    scrollToTop();
    const frame = window.requestAnimationFrame(scrollToTop);

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return null;
}
