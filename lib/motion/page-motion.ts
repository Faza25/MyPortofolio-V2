import { gsap } from "gsap";
import { registerSkillScrollAnimation } from "./skill-scroll";
import { createHeroStickerAnimations } from "./hero-stickers";
import { observePageReveals } from "./page-reveals";
import { observeDetailAnimations } from "./detail-animations";

/** Sets up one page's animations and returns its complete disposal function. */
export function createPageMotion(seen: WeakSet<Element>) {
  const animations = new Set<gsap.core.Animation>();
  const context = gsap.context(() => {});
  const hero = document.querySelector<HTMLElement>(".hero-visual");
  let heroVisible = false;
  const options = { context, seen, animations };
  registerSkillScrollAnimation(options);
  const floats = createHeroStickerAnimations(context);
  const sections = observePageReveals(options);
  const details = observeDetailAnimations(options);
  const updateVisibility = () => {
    floats.forEach((animation) => {
      if (heroVisible && !document.hidden) animation.resume();
      else animation.pause();
    });
    if (document.hidden) animations.forEach((animation) => animation.progress(1));
    else document.querySelectorAll(".skill-meter, .education-list > li").forEach((element) => {
      if (!seen.has(element)) {
        details.unobserve(element);
        details.observe(element);
      }
    });
  };
  const stickers = new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    updateVisibility();
  });
  if (hero) stickers.observe(hero);
  const revealFocus = () => animations.forEach((animation) => animation.progress(1));
  document.addEventListener("visibilitychange", updateVisibility);
  document.addEventListener("focusin", revealFocus);
  return () => {
    sections.disconnect();
    details.disconnect();
    stickers.disconnect();
    context.revert();
    if (hero) delete hero.dataset.motion;
    document.removeEventListener("visibilitychange", updateVisibility);
    document.removeEventListener("focusin", revealFocus);
  };
}
