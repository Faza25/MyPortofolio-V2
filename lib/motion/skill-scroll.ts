import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

interface SkillScrollOptions {
  context: gsap.Context;
  seen: WeakSet<Element>;
  animations: Set<gsap.core.Animation>;
}

/** The caller owns cleanup through the supplied GSAP context. */
export function registerSkillScrollAnimation({ context, seen, animations }: SkillScrollOptions) {
  gsap.registerPlugin(ScrollTrigger);
  context.add(() => {
    document.querySelectorAll<HTMLElement>(".skill-showcase").forEach((section) => {
      if (seen.has(section)) return;
      const enter = () => {
        if (seen.has(section)) return;
        seen.add(section);
        context.add(() => {
          const sequence = gsap.timeline({
            defaults: { duration: 0.8, ease: "expo.out", clearProps: "opacity,transform" },
            onComplete: () => { animations.delete(sequence); },
          });
          animations.add(sequence);
          // Animate wrappers so the marquee and card hover retain their transforms.
          sequence.fromTo(section.querySelector(".skill-showcase-heading"),
            { opacity: 0, y: 24 }, { opacity: 1, y: 0 });
          sequence.fromTo(section.querySelector(".skill-window"),
            { opacity: 0, y: 36 }, { opacity: 1, y: 0 }, 0.12);
          sequence.fromTo(section.querySelector(".skills-footnote"),
            { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.3);
        });
      };
      ScrollTrigger.create({
        trigger: section,
        start: "top 85%",
        once: true,
        onEnter: enter,
      });
    });
  });
}
