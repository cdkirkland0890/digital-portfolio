"use client";

import type { Project } from "./projects";
import { projects } from "./projects";

type InteractivePreviewProps = {
  project: Project;
  onSelect: (project: Project) => void;
};

export default function InteractivePreview({
  project,
  onSelect,
}: InteractivePreviewProps) {
  return (
    <section
      id="preview"
      aria-labelledby="preview-title"
      data-reveal
      className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32"
    >
      <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-sky-300">
            Interactive preview
          </p>
          <h2
            id="preview-title"
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Step inside the work.
          </h2>
        </div>
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-slate-200 transition hover:border-sky-300/60 hover:text-white"
        >
          Open {project.title}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-[0_30px_100px_-50px_rgba(56,189,248,0.5)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-rose-400/80" />
          <span className="size-2.5 rounded-full bg-amber-300/80" />
          <span className="size-2.5 rounded-full bg-emerald-300/80" />
          <p className="ml-3 truncate text-xs text-slate-400">
            {project.title} · live local preview
          </p>
        </div>
        <iframe
          key={project.id}
          src={project.demoUrl}
          title={`${project.title} interactive preview`}
          loading="lazy"
          sandbox="allow-scripts allow-popups"
          className="h-[28rem] w-full bg-white sm:h-[36rem]"
        />
      </div>

      <div
        aria-label="Choose a project to preview"
        className="mt-5 flex gap-2 overflow-x-auto pb-2"
      >
        {projects.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === project.id}
            onClick={() => onSelect(option)}
            className={`preview-choice relative isolate shrink-0 rounded-full border px-4 py-2 text-sm transition ${
              option.id === project.id
                ? "border-sky-300 bg-sky-300/10 text-sky-100"
                : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
            }`}
          >
            <span aria-hidden="true" className="preview-choice-sheen" />
            <span className="relative z-10">{option.title}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        Previews run in a restricted frame. Forms and other external submissions
        are disabled.
      </p>
    </section>
  );
}
