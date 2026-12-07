import Reveal from '@/components/Reveal';
import { MISSION, VISION } from '@/data/site';

export default function VisionMissionSection() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-800 to-navy py-24 md:py-32"
      aria-label="Vision and Mission"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(40,91,117,0.35),transparent_70%)]"
      />

      <div className="container-site relative">
        <Reveal>
          <h2 className="sr-only">Vision and Mission</h2>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Vision */}
          <Reveal>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-800/90 to-slateblue-dark/60 p-10 transition-colors duration-500 hover:border-teal-brand/40 md:p-14">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[11rem] font-extrabold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-teal-brand/10"
              >
                01
              </span>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-teal-brand">Vision</p>
              <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-white md:text-3xl">
                Unlocking Opportunity, Everywhere.
              </h3>
              <p className="mt-6 text-base leading-relaxed text-mist/80 md:text-lg">{VISION}</p>
              <div
                aria-hidden
                className="mt-10 h-px w-24 bg-gradient-to-r from-teal-brand to-transparent transition-all duration-500 group-hover:w-40"
              />
            </article>
          </Reveal>

          {/* Mission */}
          <Reveal delay={0.15}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slateblue-dark/70 to-navy-800/90 p-10 transition-colors duration-500 hover:border-teal-brand/40 md:p-14">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[11rem] font-extrabold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-teal-brand/10"
              >
                02
              </span>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-teal-brand">Mission</p>
              <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-white md:text-3xl">
                Solutions That Move Business Forward.
              </h3>
              <p className="mt-6 text-base leading-relaxed text-mist/80 md:text-lg">{MISSION}</p>
              <div
                aria-hidden
                className="mt-10 h-px w-24 bg-gradient-to-r from-teal-brand to-transparent transition-all duration-500 group-hover:w-40"
              />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
