export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-reveal
      className="border-t border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(14,116,144,0.18),transparent_65%)] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-sky-300">
            Get in touch
          </p>
          <h2
            id="contact-title"
            className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-6xl"
          >
            Have an idea?
            <br />
            Let&apos;s make it real.
          </h2>
        </div>
        <div className="flex flex-col items-start gap-3">
          <a
            href="mailto:cd.kirkland@yahoo.com"
            className="rounded-full bg-sky-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white"
          >
            Start a conversation
          </a>
          <a
            href="mailto:cd.kirkland@yahoo.com"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            cd.kirkland@yahoo.com
          </a>
        </div>
      </div>
      <p className="mx-auto mt-20 max-w-7xl border-t border-white/10 pt-5 text-xs text-slate-500">
        Built with intention.
      </p>
    </section>
  );
}
