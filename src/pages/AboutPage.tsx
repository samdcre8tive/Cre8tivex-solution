import { Compass, Target } from 'lucide-react';
import Reveal from '@/components/Reveal';
import CTAButton from '@/components/CTAButton';
import ServiceArtwork from '@/components/ServiceArtwork';
import { COMPANY_DESCRIPTION, CORE_VALUES, MISSION, VISION } from '@/data/site';
import { useSeo } from '@/hooks/useSeo';

export default function AboutPage() {
  useSeo(
    'About Us — Cre8tiveX Solutions',
    'Learn about Cre8tiveX Solutions: our mission, vision and the values that drive our creative, digital and technology solutions.'
  );

  return (
    <>
      {/* Intro hero */}
      <section className="relative overflow-hidden bg-hero-radial bg-navy py-24 md:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_35%_30%_at_85%_20%,rgba(36,184,166,0.12),transparent_70%)]"
        />
        <div className="container-site relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">About Us</p>
              <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Creative at Heart.
                <br />
                <span className="text-gradient-teal">Technological by Design.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist/80">{COMPANY_DESCRIPTION}</p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <ServiceArtwork art="branding" className="mx-auto aspect-square w-full max-w-[400px]" />
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-800 to-navy py-24 md:py-28">
        <div className="container-site relative grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <article className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-navy-800/90 to-slateblue-dark/60 p-10 md:p-12">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal-brand/15 text-teal-brand">
                  <Compass className="h-5 w-5" />
                </span>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-teal-brand">Vision</p>
              </div>
              <p className="mt-7 text-base leading-relaxed text-mist/85 md:text-lg">{VISION}</p>
            </article>
          </Reveal>
          <Reveal delay={0.15}>
            <article className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-slateblue-dark/70 to-navy-800/90 p-10 md:p-12">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal-brand/15 text-teal-brand">
                  <Target className="h-5 w-5" />
                </span>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-teal-brand">Mission</p>
              </div>
              <p className="mt-7 text-base leading-relaxed text-mist/85 md:text-lg">{MISSION}</p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Core values */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_20%_80%,rgba(40,91,117,0.3),transparent_65%)]"
        />
        <div className="container-site relative">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">What Drives Us</p>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Our Core Values</h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.title} delay={0.06 * i}>
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-teal-brand/40 hover:bg-white/[0.05]">
                  <span className="font-display text-sm font-semibold tracking-widest text-teal-brand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white transition-colors duration-300 group-hover:text-teal-soft">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-mist/70">{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-950 py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_120%,rgba(40,91,117,0.5),transparent_70%)]"
        />
        <div className="container-site relative text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&rsquo;s Build What&rsquo;s Next.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-mist/70">
              Have an idea or a project in mind? Let&rsquo;s bring it to life.
            </p>
            <div className="mt-9">
              <CTAButton to="/contact" cursorLabel="Start">
                Start a Project
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
