"use client";

import { useState } from "react";
import { Skill, SkillCategory, SkillLevel } from "@/types";
import { cn, levelLabel } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

// UNION of an ENUM and a LITERAL type
type Filter = SkillCategory | "All";

const filters: Filter[] = ["All", ...Object.values(SkillCategory)];

export default function Skills({ skills }: { skills: Skill[] }) {
  const [active, setActive] = useState<Filter>("All");

  const visible = active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="bg-surface py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          subtitle="Loaded from the demo database. Filter by category."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                active === f ? "bg-ink text-white" : "border border-line bg-white text-body hover:border-brand hover:text-brand"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {visible.map((skill) => (
            <div key={skill.id} className="rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <p className="font-semibold text-ink">{skill.name}</p>
              <p className="mt-0.5 text-xs">{skill.category}</p>
              <div className="mt-4 flex gap-1.5" aria-label={levelLabel(skill.level)}>
                {[SkillLevel.Beginner, SkillLevel.Intermediate, SkillLevel.Advanced].map((lvl) => (
                  <span
                    key={lvl}
                    className={cn("h-1.5 flex-1 rounded-full", skill.level >= lvl ? "bg-brand" : "bg-line")}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs font-medium text-accent">{levelLabel(skill.level)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
