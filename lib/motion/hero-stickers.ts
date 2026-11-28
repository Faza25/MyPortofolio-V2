import { gsap } from "gsap";

export function createHeroStickerAnimations(context: gsap.Context) {
  const floats: gsap.core.Tween[] = [];
  context.add(() => {
    document.querySelectorAll(".hero-sticker").forEach((sticker) => {
      const isStar = sticker.classList.contains("star-sticker");
      floats.push(gsap.to(sticker, isStar ? {
        rotation: "+=360", transformOrigin: "50% 50%",
        duration: 16, repeat: -1, ease: "none", paused: true,
      } : {
        y: -4, rotation: 5,
        duration: 1.9, repeat: -1, yoyo: true,
        ease: "sine.inOut", paused: true,
      }));
    });
  });
  return floats;
}
