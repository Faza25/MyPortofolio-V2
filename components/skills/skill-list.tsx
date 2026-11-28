import skills from "@/data/skills.json";
import { SkillMarquee } from "@/components/skills/skill-marquee";

export function SkillList({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="skill" className="skill-showcase" aria-labelledby="skill-title">
      <div className="page-container">
        <header className="skill-showcase-heading">
          <Heading id="skill-title">Keahlian</Heading>
          <p>Bahasa, framework, dan perangkat yang saya gunakan dalam proses belajar dan pengembangan proyek.</p>
        </header>
        <SkillMarquee skills={skills} />
        <p className="skills-footnote"><span className="status-dot" />Terus belajar, terus berkembang.</p>
      </div>
    </section>
  );
}
