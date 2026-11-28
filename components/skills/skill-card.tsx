import type { Skill } from "./types";

export function SkillCard({ skill }: { skill: Skill }) {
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
