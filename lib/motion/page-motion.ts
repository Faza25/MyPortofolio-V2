import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { registerHeroStickers } from "./hero-stickers";
import { registerPageReveals } from "./page-reveals";
import { registerDetailAnimations } from "./detail-animations";
import { registerSkillMarquee } from "./skill-scroll";

export type RegisterReveal = (
  trigger: Element,
  build: (timeline: gsap.core.Timeline) => void,
) => void;

/** Owns the scroll effects and their cleanup for the current route. */
export function createPageMotion(seen: WeakSet<Element>) {
  gsap.registerPlugin(ScrollTrigger);
  const main = document.querySelector("main");
  if (!main) return;

  const active = new Set<gsap.core.Timeline>();
  const context = gsap.context(() => {}, main);
  const finishReveals = () => active.forEach((timeline) => timeline.progress(1));
  const onVisibilityChange = () => {
    if (document.hidden) finishReveals();
  };

  const registerReveal: RegisterReveal = (trigger, build) => {
    if (seen.has(trigger)) return;
    ScrollTrigger.create({
      trigger,
      start: "top bottom",
      once: true,
      onEnter: () => {
        if (seen.has(trigger)) return;
        const { top, bottom } = trigger.getBoundingClientRect();
        if (bottom <= 0 || top > window.innerHeight + 1) return;
        seen.add(trigger);
        if (document.hidden || trigger.contains(document.activeElement)) return;

        context.add(() => {
          const timeline = gsap.timeline({
            defaults: { ease: "expo.out" },
            onComplete: () => { active.delete(timeline); },
          });
          active.add(timeline);
          build(timeline);
        });
      },
    });
  };

  let disposeMarquee: (() => void) | undefined;
  let disposeStickers: (() => void) | undefined;
  context.add(() => {
    registerPageReveals(main, registerReveal);
    registerDetailAnimations(main, registerReveal);
    disposeStickers = registerHeroStickers(main);
    disposeMarquee = registerSkillMarquee(main);
  });

  let refreshFrame = 0;
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
  });
  observer.observe(main);
  document.addEventListener("visibilitychange", onVisibilityChange);
  document.addEventListener("focusin", finishReveals);

  return () => {
    document.removeEventListener("focusin", finishReveals);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    observer.disconnect();
    cancelAnimationFrame(refreshFrame);
    disposeMarquee?.();
    disposeStickers?.();
    context.revert();
  };
}
