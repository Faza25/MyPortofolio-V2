import type { RegisterReveal } from "./page-motion";

export function registerPageReveals(main: HTMLElement, reveal: RegisterReveal) {
  main.querySelectorAll("h1, h2").forEach((heading) => {
    const words = heading.querySelectorAll(".motion-word");
    if (!words.length) return;

    reveal(heading, (timeline) => {
      timeline.fromTo(words,
        { opacity: 0, yPercent: 42 },
        { opacity: 1, yPercent: 0, duration: 0.56, stagger: 0.09, clearProps: "opacity,transform" });

      const intro = heading.closest(".hero-copy");
      if (intro && !intro.contains(document.activeElement)) {
        timeline.fromTo(
          intro.querySelectorAll(".profile-titles, .hero-tagline, .hero-description, .button-row"),
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.48, stagger: 0.07, clearProps: "opacity,transform" },
          0.22,
        );
      }
    });
  });

  main.querySelectorAll(".about-intro, .project-toolbar, .skill-window, .skills-footnote, .contact-form-panel").forEach((element) => {
    reveal(element, (timeline) => {
      timeline.fromTo(element,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, clearProps: "opacity,transform" });
    });
  });
}
