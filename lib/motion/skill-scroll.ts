import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export function registerSkillMarquee(main: HTMLElement) {
  const viewport = main.querySelector<HTMLElement>(".skill-window");
  const track = viewport?.querySelector(".skill-track");
  if (!viewport || !track) return;

  const animation = gsap.to(track, {
    xPercent: -50,
    duration: 48,
    repeat: -1,
    ease: "none",
    paused: true,
  });
  const update = (visible: boolean) => {
    const focused = viewport.matches(":focus-within");
    const manuallyScrolled = viewport.scrollLeft !== 0;
    animation.paused(!visible || document.hidden || viewport.matches(":hover") || focused || manuallyScrolled);
    if (focused || manuallyScrolled) animation.progress(0);
  };
  const trigger = ScrollTrigger.create({
    trigger: viewport,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => update(self.isActive),
  });
  let frame = 0;
  const scheduleUpdate = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => update(trigger.isActive));
  };
  const events = ["pointerenter", "pointerleave", "focusin", "focusout", "scroll"] as const;
  events.forEach((event) => viewport.addEventListener(event, scheduleUpdate));
  document.addEventListener("visibilitychange", scheduleUpdate);
  update(trigger.isActive);

  return () => {
    cancelAnimationFrame(frame);
    events.forEach((event) => viewport.removeEventListener(event, scheduleUpdate));
    document.removeEventListener("visibilitychange", scheduleUpdate);
  };
}
