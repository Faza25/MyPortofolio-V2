import { gsap } from "gsap";
import type { MotionScope } from "./types";

export function observePageReveals({ context, seen, animations }: MotionScope) {
  const style = getComputedStyle(document.documentElement);
  const duration = parseFloat(style.getPropertyValue("--motion-entrance")) || 560;
  const stagger = parseFloat(style.getPropertyValue("--motion-stagger")) || 90;
  const reveal = (element: Element, delay = 0) => {
    if (seen.has(element)) return;
    seen.add(element);
    context.add(() => {
      const animation = gsap.fromTo(element,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: duration / 1000, delay: delay / 1000,
          ease: "expo.out", clearProps: "opacity,transform",
          onComplete: () => { animations.delete(animation); },
        });
      animations.add(animation);
    });
  };
  // Only the identity introduction is staggered; the photograph stays anchored.
  const introduction = document.querySelector(".hero-copy");
  if (introduction && introduction.getBoundingClientRect().bottom > 0 && introduction.getBoundingClientRect().top < innerHeight) {
    introduction.querySelectorAll(".hero-greeting, h1, .profile-titles, .hero-tagline, .hero-description, .button-row").forEach((element, index) => reveal(element, index * stagger));
  }
  const sections = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal(entry.target);
      sections.unobserve(entry.target);
    }
  }, { threshold: 0.06 });
  document.querySelectorAll(".section-block > .page-container").forEach((element) => {
    // Avoid animating a parent and its skill/timeline children simultaneously.
    if (!element.querySelector(".skill-meter, .education-list")) sections.observe(element);
  });
  return sections;
}
