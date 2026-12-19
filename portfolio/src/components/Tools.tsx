"use client";
import { useState } from "react";
import { skillGroups } from "@/content/story";

export function Tools() {
  const [current, setCurrent] = useState(0);
  return (
    <section id="skills" aria-label="Skills" className="tools">
      <h3>Skills &amp; tools</h3>
      <div role="tablist" aria-label="Skill groups">
        {skillGroups.map(([name], i) => (
          <button
            type="button"
            role="tab"
            key={name}
            id={"skill-" + i}
            aria-selected={i === current}
            aria-controls={"panel-" + i}
            tabIndex={current === i ? 0 : -1}
            onClick={() => setCurrent(i)}
            onKeyDown={(event) => {
              const n = skillGroups.length;
              const keys: Record<string, number> = {
                Home: 0,
                End: n - 1,
                ArrowLeft: (i + n - 1) % n,
                ArrowRight: (i + 1) % n,
              };
              const next = keys[event.key];
              if (typeof next !== "number") return;
              event.preventDefault();
              setCurrent(next);
              document.getElementById("skill-" + next)?.focus();
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {skillGroups.map(([name, description], i) => (
        <p
          key={name}
          role="tabpanel"
          id={"panel-" + i}
          aria-labelledby={"skill-" + i}
          hidden={current !== i}
          tabIndex={0}
        >
          {description}
        </p>
      ))}
    </section>
  );
}
