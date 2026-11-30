import type { RegisterReveal } from "./page-motion";

export function registerDetailAnimations(main: HTMLElement, reveal: RegisterReveal) {
  main.querySelectorAll(".skill-meter > span").forEach((fill) => {
    if (!fill.parentElement) return;
    reveal(fill.parentElement, (timeline) => {
      timeline.fromTo(fill,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.85, clearProps: "transform,transformOrigin" });
    });
  });

  main.querySelectorAll(".education-list > li").forEach((entry) => {
    reveal(entry, (timeline) => {
      timeline.fromTo(entry.querySelectorAll(".timeline-line"),
        { scaleY: 0, transformOrigin: "top center" },
        { scaleY: 1, duration: 0.65, clearProps: "transform,transformOrigin" });
      timeline.fromTo(entry.querySelectorAll("p, h4"),
        { opacity: 0, x: 8 },
        { opacity: 1, x: 0, duration: 0.45, stagger: 0.05, clearProps: "opacity,transform" }, 0.1);
      timeline.fromTo(entry.querySelectorAll(".timeline-dot"),
        { scale: 0.5 },
        { scale: 1, duration: 0.3, clearProps: "transform" }, 0);
    });
  });
}
