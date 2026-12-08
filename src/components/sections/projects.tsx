"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitBranch, X } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { Reveal } from "@/components/ui/reveal";

const filters = [
  "All",
  "Shipping",
  "Fintech",
  "Platform",
  "Open Source",
] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) =>
      event.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="projects" className="section-shell">
      <Reveal>
        <p className="eyebrow">04 / Projects</p>
        <h2 className="section-title mt-4">
          Selected enterprise case studies.
        </h2>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setFilter(item)}
            className={`filter-button ${filter === item ? "filter-button-active" : ""}`}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 0.06}>
            <article className="project-card">
              <div className="flex items-start justify-between gap-4">
                <span className="tag">{project.category}</span>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="icon-button"
                  aria-label={`View ${project.title}`}
                >
                  <ArrowUpRight size={17} />
                </button>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{project.title}</h3>
              <p className="text-muted mt-3 min-h-12 text-sm leading-6">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.slice(0, 4).map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setSelected(null)
          }
        >
          <div className="bg-card max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{selected.category}</p>
                <h3 id="project-title" className="mt-3 text-2xl font-semibold">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="icon-button"
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-muted mt-5 text-sm leading-7">
              {selected.description}
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <h4 className="text-accent text-xs font-semibold tracking-wider uppercase">
                  My role
                </h4>
                <p className="text-muted mt-2 text-sm">{selected.role}</p>
              </div>
              <div>
                <h4 className="text-accent text-xs font-semibold tracking-wider uppercase">
                  Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.stack.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="text-accent text-xs font-semibold tracking-wider uppercase">
                Key challenges & decisions
              </h4>
              <ul className="mt-3 space-y-2">
                {selected.challenges.map((challenge) => (
                  <li key={challenge} className="text-muted text-sm leading-6">
                    • {challenge}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 rounded-xl border border-white/6 bg-white/[0.03] p-4">
              <h4 className="text-accent text-xs font-semibold tracking-wider uppercase">
                Outcome
              </h4>
              <p className="text-muted mt-2 text-sm leading-6">
                {selected.outcome}
              </p>
            </div>
            {selected.github && (
              <a
                href={selected.github}
                target="_blank"
                rel="noreferrer"
                className="button-secondary mt-6"
              >
                <GitBranch size={16} /> GitHub
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
