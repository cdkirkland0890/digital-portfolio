"use client";

import Image from "next/image";
import type { Project } from "./projects";

type ProjectCardProps = {
  project: Project;
  isActive: boolean;
  onOpen: (project: Project) => void;
};

export default function ProjectCard({
  project,
  isActive,
  onOpen,
}: ProjectCardProps) {
  return (
    <article
      data-active={isActive}
      className={`group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border bg-slate-950 transition duration-500 hover:-translate-y-1 ${
        isActive
          ? "scale-100 border-amber-100/60 shadow-[0_20px_70px_-25px_rgba(251,191,36,0.45)]"
          : "scale-[0.94] border-white/15 hover:border-amber-100/50"
      }`}
    >
      <div
        className="project-card-inner"
        data-centered={isActive}
      >
        <div
          aria-hidden={!isActive}
          className="project-card-face project-card-front"
        >
          <div className="absolute inset-0">
            <Image
              src={project.thumbnail}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover"
            />

            {isActive && project.previewVideo ? (
              <video
                src={project.previewVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}

            {isActive && !project.previewVideo ? (
              <div className="absolute inset-0 overflow-hidden bg-slate-950">
                <iframe
                  src={project.demoUrl}
                  title={`${project.title} live preview`}
                  tabIndex={-1}
                  sandbox="allow-scripts allow-popups"
                  className="pointer-events-none absolute left-1/2 top-0 h-[720px] w-[1280px] origin-top"
                  style={{ transform: "translateX(-50%) scale(0.3)" }}
                />
              </div>
            ) : null}
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="rounded-full border border-amber-100/30 bg-slate-950/55 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-50 backdrop-blur">
                {project.category}
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/65">
                {project.previewVideo ? "Video preview" : "Live preview"}
              </span>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-3 max-w-sm text-xs leading-5 text-slate-200 sm:text-sm sm:leading-6">
                  {project.description}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition group-hover:border-sky-200 group-hover:bg-sky-200 group-hover:text-slate-950"
              >
                ↗
              </span>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="project-card-face project-card-back flex flex-col items-center justify-center gap-4 px-5 text-center"
        >
          <span className="rounded-full border border-amber-100/30 bg-amber-100/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-50">
            {project.category}
          </span>
          <span className="max-w-[12ch] text-2xl font-semibold text-white sm:text-3xl">
            {project.title}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-amber-100/60">
            Scroll to center
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} project details`}
        className="absolute inset-0 z-20 cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
      >
        <span className="sr-only">View project details</span>
      </button>
    </article>
  );
}
