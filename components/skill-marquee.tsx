export interface Skill {
  readonly name: string;
  readonly logo: string;
}

interface SkillMarqueeProps {
  skills: readonly Skill[];
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li className="skill-poster">
      <img
        src={`https://cdn.simpleicons.org/${skill.logo}`}
        alt=""
        width={44}
        height={44}
        loading="lazy"
      />
      <strong>{skill.name}</strong>
    </li>
  );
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
