"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createPageMotion } from "@/lib/motion/page-motion";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";

/** React owns route/preference changes; the helper owns animation resources. */
export function usePageMotion() {
  const pathname = usePathname();
  const reduced = useMotionPreference();
  const seen = useRef(new WeakSet<Element>());

  useEffect(() => {
    document.documentElement.dataset.motionPaused = String(reduced);
    return () => { delete document.documentElement.dataset.motionPaused; };
  }, [reduced]);

  useEffect(() => {
    if (reduced || !("IntersectionObserver" in window)) return;
    return createPageMotion(seen.current);
  }, [pathname, reduced]);
}
