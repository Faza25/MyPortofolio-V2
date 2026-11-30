"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";

export function ProfileTitles({ titles }: { titles: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState({ index: 0, length: titles[0]?.length ?? 0, deleting: false });
  const reducedMotion = useMotionPreference();
  const [visible, setVisible] = useState(false);
  const [tabActive, setTabActive] = useState(true);
  const title = titles[frame.index] ?? "";
  const running = titles.length > 1 && !reducedMotion && visible && tabActive;

  useEffect(() => {
    const container = containerRef.current;
    if (reducedMotion || !container) return;
    gsap.registerPlugin(ScrollTrigger);
    const updateVisibility = () => setTabActive(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => setVisible(self.isActive),
    });
    setVisible(trigger.isActive);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      trigger.kill();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!running) return;
    const delay = frame.deleting ? (frame.length === 0 ? 300 : 40) : (frame.length === title.length ? 2200 : 85);
    const timer = gsap.delayedCall(delay / 1000, () => {
      setFrame((current) => {
        if (current.deleting) {
          return current.length === 0
            ? { index: (current.index + 1) % titles.length, length: 0, deleting: false }
            : { ...current, length: current.length - 1 };
        }
        return current.length === title.length
          ? { ...current, deleting: true }
          : { ...current, length: current.length + 1 };
      });
    });
    return () => { timer.kill(); };
  }, [frame, running, title, titles.length]);

  return (
    <div className="profile-titles" ref={containerRef}>
      <span className="sr-only">{titles.join(" dan ")}</span>
      <span className="profile-titles-text" aria-hidden="true">
        <span className="profile-titles-reserve">{titles.map((item) => <span key={item}>{item}</span>)}</span>
        <span className="profile-titles-output">
          {reducedMotion || titles.length < 2 ? titles.join(" · ") : title.slice(0, frame.length)}
          {!reducedMotion && titles.length > 1 && <span className="typing-caret" data-running={running} />}
        </span>
      </span>
    </div>
  );
}
