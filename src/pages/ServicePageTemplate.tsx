import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import CTAButton from '@/components/CTAButton';
import ServiceArtwork from '@/components/ServiceArtwork';
import { SERVICES, type Service } from '@/data/site';
import { useSeo } from '@/hooks/useSeo';

interface Props {
  service: Service;
}

export default function ServicePageTemplate({ service }: Props) {
  const reduce = useReducedMotion();
  useSeo(
    `${service.title} — Cre8tiveX Solutions`,
    `${service.title}: ${service.tagline} Cre8tiveX Solutions delivers creative, digital and technology-based solutions for ambitious businesses.`
  );

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Service hero */}
      <section className="relative overflow-hidden bg-hero-radial bg-navy pb-20 pt-16 md:pb-28 md:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_80%_30%,rgba(36,184,166,0.12),transparent_70%)]"
        />
        <div className="container-site relative">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-12">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-mist/60">
              <li>
                <Link to="/" className="transition-colors hover:text-teal-brand">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link to="/#solutions" className="transition-colors hover:text-teal-brand">
                  Solutions
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-teal-soft">
                {service.shortTitle}
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              className="lg:col-span-7"
              initial={reduce ? undefined : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="flex items-center gap-4 font-display text-sm font-semibold tracking-[0.3em] text-teal-brand">
                <span className="h-px w-10 bg-teal-brand/60" aria-hidden />
                {service.number}
              </p>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 font-display text-xl text-teal-soft sm:text-2xl">{service.tagline}</p>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-mist/80 md:text-lg">
                {service.introduction}
              </p>
              <div className="mt-10">
                <CTAButton to="/contact" cursorLabel="Start">
                  Start a Project
                </CTAButton>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-5"
              initial={reduce ? undefined : { opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServiceArtwork art={service.art} className="mx-auto aspect-square w-full max-w-[460px]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What the service covers + capabilities */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-800 to-navy py-20 md:py-28">
        <div className="container-site relative grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">Overview</p>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                What This Service Covers
              </h2>
              <ul className="mt-8 space-y-4">
                {service.covers.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-mist/80">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">Capabilities</p>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Key Capabilities
              </h2>
            </Reveal>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {service.capabilities.map((capability, i) => (
                <Reveal key={capability} delay={0.05 * i}>
                  <div className="group flex h-full items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-all duration-300 hover:border-teal-brand/40 hover:bg-white/[0.06]">
                    <span className="font-display text-xs font-semibold tracking-widest text-teal-brand/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-mist/90">{capability}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
                <ServiceArtwork art={service.art} className="aspect-[2/1] w-full" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Explore Other Solutions */}
      <section className="relative overflow-hidden bg-navy-950 py-20 md:py-28" aria-label="Explore other solutions">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_15%_20%,rgba(40,91,117,0.3),transparent_65%)]"
        />
        <div className="container-site relative">
          <Reveal>
            <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">
              Continue Exploring
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Explore Other Solutions
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {others.map((other, i) => (
              <Reveal key={other.slug} delay={0.05 * i}>
                <Link
                  to={`/solutions/${other.slug}`}
                  data-cursor="Discover"
                  className="group flex items-center gap-6 py-6 md:py-7"
                >
                  <span className="font-display text-sm font-semibold tracking-widest text-teal-brand/70 transition-colors group-hover:text-teal-brand">
                    {other.number}
                  </span>
                  <span className="flex-1 font-display text-lg font-semibold text-mist/80 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white sm:text-2xl">
                    {other.shortTitle}
                  </span>
                  <span className="hidden rounded-full border border-white/15 px-4 py-1.5 text-xs text-mist/50 transition-colors duration-300 group-hover:border-teal-brand/50 group-hover:text-teal-brand sm:inline-block">
                    {other.tagline}
                  </span>
                  <ArrowRight className="h-5 w-5 text-mist/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-teal-brand" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Back to All Solutions */}
      <section className="relative overflow-hidden bg-navy py-20 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_120%,rgba(40,91,117,0.45),transparent_70%)]"
        />
        <div className="container-site relative text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Discover More of What We Do
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-mist/70">
              Explore the full range of creative, digital and technology solutions from Cre8tiveX.
            </p>
            <div className="mt-9">
              <Link
                to="/#solutions"
                data-cursor="Back"
                className="group inline-flex items-center gap-2.5 rounded-full border border-teal-brand/40 px-7 py-3.5 font-body text-sm font-semibold text-teal-brand transition-all duration-300 hover:bg-teal-brand hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back to All Solutions
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
