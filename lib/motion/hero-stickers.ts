import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export function registerHeroStickers(main: HTMLElement) {
  const hero = main.querySelector(".hero-visual");
  if (!hero) return;

  const floats = Array.from(hero.querySelectorAll(".hero-sticker"), (sticker) => {
    const star = sticker.classList.contains("star-sticker");
    return gsap.to(sticker, {
      y: star ? -5 : 4,
      rotation: star ? "+=4" : "-=5",
      duration: star ? 2.3 : 1.9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      paused: true,
    });
  });
  const update = (visible: boolean) => floats.forEach((float) => float.paused(document.hidden || !visible));
  const trigger: ScrollTrigger = ScrollTrigger.create({
    trigger: hero,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => update(self.isActive),
  });
  const onVisibilityChange = () => update(trigger.isActive);
  onVisibilityChange();
  document.addEventListener("visibilitychange", onVisibilityChange);
  return () => document.removeEventListener("visibilitychange", onVisibilityChange);
}
