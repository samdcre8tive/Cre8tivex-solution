import Reveal from '@/components/Reveal';
import CTAButton from '@/components/CTAButton';
import BrandName from '@/components/BrandName';

export default function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 md:py-36" aria-label="Start a project">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_110%,rgba(40,91,117,0.5),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_35%_30%_at_50%_115%,rgba(36,184,166,0.18),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-brand/40 to-transparent"
      />

      <div className="container-site relative text-center">
        <Reveal>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-teal-brand">
            <BrandName withSolutions />
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Let&rsquo;s Build <span className="text-gradient-teal">What&rsquo;s Next.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-mist/75">
            Have an idea or a project in mind? Let&rsquo;s bring it to life.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-11">
            <CTAButton to="/contact" variant="primary" cursorLabel="Start" className="px-9 py-4 text-base">
              Start a Project
            </CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
