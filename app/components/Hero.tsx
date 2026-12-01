"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;

    if (
      !section ||
      !video ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame: number | null = null;
    let currentProgress = 0;
    let targetProgress = 0;
    let previousFrameTime = 0;
    let pendingSeek = false;

    const seekVideo = (timestamp: number) => {
      frame = null;
      const elapsed = previousFrameTime
        ? Math.min(timestamp - previousFrameTime, 64)
        : 16;
      previousFrameTime = timestamp;
      const easing = 1 - Math.exp(-elapsed / 95);
      currentProgress += (targetProgress - currentProgress) * easing;
      const isSettled = Math.abs(targetProgress - currentProgress) < 0.001;

      if (isSettled) {
        currentProgress = targetProgress;
      }

      if (
        !pendingSeek &&
        video.readyState >= HTMLMediaElement.HAVE_METADATA &&
        Number.isFinite(video.duration)
      ) {
        const targetTime = video.duration * currentProgress;
        if (Math.abs(video.currentTime - targetTime) > 0.03) {
          pendingSeek = true;
          video.currentTime = targetTime;
        }
      }

      if (!isSettled) {
        frame = requestAnimationFrame(seekVideo);
      }
    };

    const scheduleFrame = () => {
      if (frame === null) {
        frame = requestAnimationFrame(seekVideo);
      }
    };

    const onSeeked = () => {
      pendingSeek = false;
      scheduleFrame();
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = section.getBoundingClientRect();
      targetProgress = Math.min(
        Math.max((event.clientX - bounds.left) / Math.max(bounds.width, 1), 0),
        1,
      );
      scheduleFrame();
    };

    const onPointerLeave = () => {
      targetProgress = 0.5;
      scheduleFrame();
    };

    video.addEventListener("loadedmetadata", scheduleFrame);
    video.addEventListener("seeked", onSeeked);
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
      video.removeEventListener("loadedmetadata", scheduleFrame);
      video.removeEventListener("seeked", onSeeked);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative h-[50vh] min-h-[18rem] bg-slate-950"
    >
      <div className="relative h-full min-h-[18rem] overflow-hidden">
        <video
          ref={videoRef}
          aria-hidden="true"
          muted
          playsInline
          preload="metadata"
          poster="/mountain-clouds-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover brightness-75 saturate-75"
        >
          <source src="/mountain-clouds.mp4" type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/30 to-slate-950/90"
        />

        <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-12">
          <a href="#" className="text-sm font-semibold tracking-[0.2em] text-white">
            PORTFOLIO
          </a>
          <div className="flex gap-6 text-sm text-white/80">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </div>
        </nav>

        <div className="hero-content relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-center gap-4 px-6 pt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-12">
          <div className="hero-copy max-w-3xl">
            <p className="hero-eyebrow mb-5 text-xs font-medium uppercase tracking-[0.35em] text-sky-200">
              Design · Development · Experience
            </p>
            <h1
              id="hero-title"
              className="hero-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Building digital
              <br />
              <span className="text-sky-200">experiences.</span>
            </h1>
            <p className="hero-description mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
              Thoughtful, distinctive websites shaped around the people and
              ideas behind them.
            </p>
            <a
              href="#work"
              className="hero-cta mt-9 inline-flex w-fit items-center gap-3 rounded-full border border-white/30 px-5 py-3 text-sm text-white transition hover:border-sky-200 hover:bg-white/10"
            >
              Explore selected work
              <span aria-hidden="true">↓</span>
            </a>
            <p className="hero-cursor-hint mt-3 text-xs text-white/60">
              Move your cursor left or right to guide the clouds.
            </p>
          </div>

          <div
            role="img"
            aria-label="Profile picture placeholder"
            className="profile-frame relative grid aspect-[4/5] w-24 shrink-0 place-items-center overflow-hidden rounded-[1.75rem] border border-amber-100/25 bg-slate-950/45 p-2 shadow-[0_0_70px_-20px_rgba(251,191,36,0.45)] backdrop-blur sm:w-32 md:w-40 lg:w-52"
          >
            <div className="absolute inset-2 rounded-[1.35rem] border border-white/10 bg-gradient-to-b from-white/10 to-slate-950/40" />
            <div className="relative z-10 flex flex-col items-center gap-3 text-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="size-12 text-amber-100/75 sm:size-16"
                fill="currentColor"
              >
                <circle cx="32" cy="22" r="12" />
                <path d="M8 58c2-14 10-22 24-22s22 8 24 22H8Z" />
              </svg>
              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/55 sm:text-[10px]">
                Profile photo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
