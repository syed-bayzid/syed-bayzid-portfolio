"use client";

import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { ProjectRecord, ProjectStatus } from "@/types";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

type Filter = ProjectStatus | "all";

const filterLabels: Record<Filter, string> = {
  all: "All projects",
  live: "Live",
  "in-progress": "In progress",
};

const statusStyle: Record<ProjectStatus, string> = {
  live: "bg-accent-soft text-accent",
  "in-progress": "bg-amber-50 text-amber-700",
};

export default function Projects({ projects }: { projects: ProjectRecord[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Projects"
          title="Things I have built"
          subtitle="Full-stack and frontend projects — from authentication and dashboards to e-commerce."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {(Object.keys(filterLabels) as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                filter === f ? "bg-ink text-white" : "border border-line bg-white text-body hover:border-brand hover:text-brand"
              )}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative flex h-40 items-end bg-gradient-to-br from-ink via-brand-dark to-brand p-5">
                <span className="font-display text-2xl font-extrabold text-white">{project.title}</span>
                {project.featured && (
                  <span className="absolute top-4 right-4 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
                    Featured
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className={cn("w-fit rounded-full px-2.5 py-1 text-xs font-semibold", statusStyle[project.status])}>
                  {filterLabels[project.status]}
                </span>
                <p className="mt-3 flex-1 text-sm leading-relaxed">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-md bg-surface px-2 py-1 text-xs font-medium text-ink">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-4 border-t border-line pt-4 text-sm font-semibold">
                  {/* OPTIONAL CHAINING: links may not exist */}
                  {project.links?.github && (
                    <a href={project.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-ink hover:text-brand">
                      <Github size={16} /> Code
                    </a>
                  )}
                  {project.links?.live ? (
                    <a href={project.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark">
                      <ExternalLink size={16} /> Live demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-body/60">
                      <ExternalLink size={16} /> Demo soon
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
