import { gsap } from "gsap";
import type { MotionScope } from "./types";

export function observeDetailAnimations({ context, seen, animations }: MotionScope) {
  const details = new IntersectionObserver((entries) => {
    let educationIndex = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting || document.hidden) continue;
      details.unobserve(entry.target);
      if (seen.has(entry.target)) continue;
      seen.add(entry.target);
      context.add(() => {
        const sequence = gsap.timeline({
          onComplete: () => { animations.delete(sequence); },
        });
        animations.add(sequence);
        if (entry.target.matches(".skill-meter")) {
          sequence.fromTo(entry.target.querySelector("span"),
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.85, ease: "power3.out", clearProps: "transform,transformOrigin" });
        } else {
          sequence.delay(Math.min(educationIndex++ * 0.12, 0.36));
          sequence.fromTo(entry.target.querySelector(".timeline-line"),
            { scaleY: 0, transformOrigin: "top center" },
            { scaleY: 1, duration: 0.65, ease: "power2.out", clearProps: "transform,transformOrigin" });
          sequence.fromTo(entry.target.querySelectorAll("p, h4"),
            { opacity: 0, x: 10 },
            { opacity: 1, x: 0, duration: 0.45, stagger: 0.06, ease: "power3.out", clearProps: "opacity,transform" }, 0.1);
          sequence.fromTo(entry.target.querySelector(".timeline-dot"),
            { scale: 0.5 },
            { scale: 1, duration: 0.3, ease: "power2.out", clearProps: "transform" }, 0);
        }
      });
    }
  }, { threshold: 0.15 });
  document.querySelectorAll(".skill-meter, .education-list > li").forEach((element) => details.observe(element));
  return details;
}
