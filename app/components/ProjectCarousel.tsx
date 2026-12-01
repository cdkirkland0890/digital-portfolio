"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "./projects";
import type { Project } from "./projects";

export default function ProjectCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [yearsOfExperience, setYearsOfExperience] = useState(0);
  const step = 360 / projects.length;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setYearsOfExperience(Math.max(new Date().getFullYear() - 2025, 0));
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "100px 0px" },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    const track = trackRef.current;
    if (!scene || !track) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let frame: number | null = null;
    let snapTimer: number | null = null;
    let currentRotation = 0;
    let targetRotation = 0;
    let previousFrameTime = 0;
    const updateActiveProject = (rotation: number) => {
      const normalizedRotation = ((rotation % 360) + 360) % 360;
      const nextIndex =
        Math.round(normalizedRotation / step) % projects.length;

      if (nextIndex === activeIndexRef.current) {
        return;
      }

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    };

    const rotateTrack = (timestamp: number) => {
      frame = null;
      const elapsed = previousFrameTime
        ? Math.min(timestamp - previousFrameTime, 64)
        : 16;
      previousFrameTime = timestamp;
      const easing = reduceMotion
        ? 1
        : 1 - Math.exp(-elapsed / 120);
      currentRotation += (targetRotation - currentRotation) * easing;
      const isSettled = Math.abs(targetRotation - currentRotation) < 0.05;

      if (isSettled) {
        currentRotation = targetRotation;
      }

      track.style.transform = `rotateY(${-currentRotation}deg)`;
      updateActiveProject(currentRotation);

      if (!isSettled && !reduceMotion) {
        frame = requestAnimationFrame(rotateTrack);
      }
    };

    const scheduleFrame = () => {
      if (frame === null) {
        frame = requestAnimationFrame(rotateTrack);
      }
    };

    const onWheel = (event: WheelEvent) => {
      const target = event.target;
      const hoveredCard =
        target instanceof Element
          ? target.closest(".project-carousel-item")
          : null;

      if (!hoveredCard || !scene.contains(hoveredCard)) {
        return;
      }

      event.preventDefault();
      const deltaMultiplier =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? window.innerHeight
            : 1;
      targetRotation += event.deltaY * deltaMultiplier * 0.22;
      scheduleFrame();

      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
      }
      snapTimer = window.setTimeout(() => {
        targetRotation = Math.round(targetRotation / step) * step;
        scheduleFrame();
      }, 160);
    };

    scene.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
      if (snapTimer !== null) {
        window.clearTimeout(snapTimer);
      }
      scene.removeEventListener("wheel", onWheel);
    };
  }, [step]);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-title"
      className="relative bg-slate-950"
    >
      <div className="project-carousel-stage relative flex flex-col overflow-hidden bg-[#130e0b]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(180,112,54,0.2),transparent_62%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1b2145]/80 via-[#130e0b]/75 to-slate-950"
        />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-[90rem] flex-col px-5 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-8">
          <div
            data-reveal
            className="mb-8 flex flex-col gap-4"
          >
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.4em] text-amber-200/75">
                Selected work
              </p>
              <h2
                id="work-title"
                className="text-3xl font-semibold tracking-tight text-amber-50 sm:text-4xl"
              >
                Featured Projects
              </h2>
            </div>
            <div
              aria-label="Portfolio statistics"
              className="mx-auto grid w-full max-w-2xl grid-cols-3 place-items-stretch gap-2 text-center sm:gap-3"
            >
              <div className="rounded-xl border border-white/30 bg-white/[0.04] p-3 shadow-[0_4px_16px_rgba(255,255,255,0.12)] transition duration-300 hover:border-white/60 hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(255,255,255,0.28)] sm:p-4">
                <p className="text-2xl font-semibold tracking-tight text-amber-50 sm:text-3xl">
                  {String(projects.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-white/55 sm:text-[10px]">
                  Projects completed
                </p>
              </div>
              <div className="rounded-xl border border-white/30 bg-white/[0.04] p-3 shadow-[0_4px_16px_rgba(255,255,255,0.12)] transition duration-300 hover:border-white/60 hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(255,255,255,0.28)] sm:p-4">
                <p className="text-2xl font-semibold tracking-tight text-amber-50 sm:text-3xl">
                  03
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-white/55 sm:text-[10px]">
                  Clients
                </p>
              </div>
              <div className="rounded-xl border border-white/30 bg-white/[0.04] p-3 shadow-[0_4px_16px_rgba(255,255,255,0.12)] transition duration-300 hover:border-white/60 hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(255,255,255,0.28)] sm:p-4">
                <p className="text-2xl font-semibold tracking-tight text-amber-50 sm:text-3xl">
                  {yearsOfExperience}+
                </p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-white/55 sm:text-[10px]">
                  Years of Experience
                </p>
                <p className="mt-1 text-[9px] text-white/40">Since 2025</p>
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Featured project carousel"
            aria-roledescription="carousel"
            ref={sceneRef}
            className="project-carousel-scene relative flex min-h-0 flex-1 items-center justify-center"
          >
            <div
              ref={trackRef}
              role="list"
              aria-label="Featured projects"
              className="project-carousel-track relative h-full w-full"
            >
              {projects.map((project, index) => {
                const clockwiseDistance =
                  (index - activeIndex + projects.length) % projects.length;
                const counterClockwiseDistance =
                  (activeIndex - index + projects.length) % projects.length;
                const distance = Math.min(
                  clockwiseDistance,
                  counterClockwiseDistance,
                );

                return (
                  <div
                    key={project.id}
                    className="project-carousel-item"
                    role="listitem"
                    data-distance={distance}
                    aria-label={`${project.title}${index === activeIndex ? ", featured" : ""}`}
                    style={{
                      transform: `rotateY(${index * step}deg) translateZ(clamp(21rem, 40vw, 28rem))`,
                      zIndex: projects.length - distance,
                    }}
                  >
                    <ProjectCard
                      project={project}
                      isActive={isVisible && index === activeIndex}
                      onOpen={setSelectedProject}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.25em] text-amber-100/55">
            <span>Hover a project, then scroll to rotate</span>
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-lightbox-title"
        className="project-lightbox"
        onCancel={() => setSelectedProject(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setSelectedProject(null);
          }
        }}
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedProject(null);
          }
        }}
      >
        {selectedProject ? (
          <div className="project-lightbox-layout">
            <div className="project-lightbox-media">
              {selectedProject.previewVideo ? (
                <video
                  src={selectedProject.previewVideo}
                  poster={selectedProject.thumbnail}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              ) : (
                <Image
                  src={selectedProject.thumbnail}
                  alt={`${selectedProject.title} project preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 65vw"
                  className="object-cover"
                />
              )}
            </div>
            <div className="project-lightbox-details">
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="project-lightbox-close"
              >
                ×
              </button>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-200/75">
                {selectedProject.category}
              </p>
              <h2
                id="project-lightbox-title"
                className="text-3xl font-semibold tracking-tight text-amber-50 sm:text-4xl"
              >
                {selectedProject.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
                {selectedProject.description}
              </p>
              <a
                href={selectedProject.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-amber-100 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
              >
                Visit live site
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
