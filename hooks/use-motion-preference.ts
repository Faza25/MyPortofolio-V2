"use client";

import { useEffect, useState } from "react";

export function useMotionPreference() {
  // Keep server rendering and the first client render motion-free.
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return reduced;
}
