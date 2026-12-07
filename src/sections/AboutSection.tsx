import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceArtwork from '@/components/ServiceArtwork';
import BrandName from '@/components/BrandName';
import { COMPANY_DESCRIPTION } from '@/data/site';

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 md:py-32" aria-label="About Cre8tiveX">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_15%_30%,rgba(40,91,117,0.4),transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_30%_35%_at_90%_85%,rgba(36,184,166,0.08),transparent_70%)]"
      />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">
              About <BrandName xClassName="text-white" />
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              More Than Creative. <span className="text-gradient-teal">Built for What&rsquo;s Next.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist/80">{COMPANY_DESCRIPTION}</p>
          </Reveal>

          <Reveal delay={0.3}>
            <Link
              to="/about"
              data-cursor="Explore"
              className="group mt-10 inline-flex items-center gap-2 font-body text-sm font-semibold text-teal-brand transition-colors hover:text-teal-soft"
            >
              Explore About Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-5">
          <div className="relative mx-auto max-w-[420px]">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-full bg-slateblue/30 blur-3xl"
            />
            <ServiceArtwork art="automation" className="aspect-square w-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
