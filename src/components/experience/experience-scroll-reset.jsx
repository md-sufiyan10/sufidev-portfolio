"use client";

import { useEffect } from "react";

export default function ExperienceScrollReset() {
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  return null;
}
