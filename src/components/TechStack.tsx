import { useState } from "react";
import { CS_FUNDAMENTALS, SKILL_GROUPS, SkillGroup } from "../data/portfolioData";

const SkillPanel = ({ group, revealDelay }: { group: SkillGroup; revealDelay?: number }) => {
  const [hoveredNote, setHoveredNote] = useState<string | null>(null);
  const [pinnedLabel, setPinnedLabel] = useState<string | null>(null);

  const pinnedNote = pinnedLabel
    ? group.skills.find((s) => s.label === pinnedLabel)?.note ?? null
    : null;
  const activeNote = hoveredNote ?? pinnedNote;

  return (
    <section
      className={`panel${group.wide ? " panel--wide" : ""}`}
      data-reveal
      style={revealDelay ? ({ "--d": revealDelay } as React.CSSProperties) : undefined}
      aria-labelledby={group.id}
    >
      <h3 className="panel__title" id={group.id}>
        <span className="mono">{group.index}</span> {group.title}
      </h3>
      <ul className="skillset" role="list">
        {group.skills.map((skill) => {
          const sizeClass =
            skill.size === "xl" ? " skill--xl" : skill.size === "lg" ? " skill--lg" : "";
          if (!skill.note) {
            return (
              <li key={skill.label}>
                <span className={`skill${sizeClass}`}>{skill.label}</span>
              </li>
            );
          }
          const isPressed = pinnedLabel === skill.label;
          return (
            <li key={skill.label}>
              <button
                type="button"
                className={`skill${sizeClass}`}
                aria-pressed={isPressed}
                onMouseEnter={() => setHoveredNote(skill.note!)}
                onFocus={() => setHoveredNote(skill.note!)}
                onMouseLeave={() => setHoveredNote(null)}
                onBlur={() => setHoveredNote(null)}
                onClick={() => setPinnedLabel(isPressed ? null : skill.label)}
              >
                {skill.label}
              </button>
            </li>
          );
        })}
      </ul>
      <p className={`panel__note${activeNote ? " is-context" : ""}`} aria-live="polite">
        {activeNote || group.defaultNote}
      </p>
    </section>
  );
};

const TechStack = () => {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <header className="section-head">
          <p className="section-index" data-reveal>
            <b>04</b> Toolkit
          </p>
          <h2 className="section-title" id="skills-title" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            Tools I reach for, <em>and why.</em>
          </h2>
          <p className="section-lede" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
            Hover, focus, or tap any highlighted skill to inspect where it ships in production.
          </p>
        </header>

        <div className="bento">
          {SKILL_GROUPS.map((group, idx) => (
            <SkillPanel key={group.id} group={group} revealDelay={idx === 0 ? undefined : (idx % 3)} />
          ))}

          <section className="panel panel--wide panel--fund" data-reveal aria-labelledby="sk-cs">
            <h3 className="panel__title" id="sk-cs">
              <span className="mono">06</span> Fundamentals
            </h3>
            <p className="fund">
              {CS_FUNDAMENTALS.map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < CS_FUNDAMENTALS.length - 1 && <i>/</i>}
                </span>
              ))}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
