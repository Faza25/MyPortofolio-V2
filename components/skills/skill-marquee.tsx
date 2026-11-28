import { SkillCard } from "./skill-card";
import type { Skill } from "./types";

interface SkillMarqueeProps {
  skills: readonly Skill[];
}

export function SkillMarquee({ skills }: SkillMarqueeProps) {
  if (skills.length === 0) return null;

  return (
    <div className="skill-window" tabIndex={0} role="region" aria-label="Semua keahlian - fokus untuk menjeda animasi">
      <div className="skill-track">
        {/* A duplicate strip closes the loop without repeating accessible content. */}
        {[false, true].map((duplicate) => (
          <ul className="skill-strip" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {skills.map((skill) => <SkillCard key={skill.name} skill={skill} />)}
          </ul>
        ))}
      </div>
    </div>
  );
}
