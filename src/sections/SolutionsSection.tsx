import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import ServiceArtwork from '@/components/ServiceArtwork';
import { SERVICES } from '@/data/site';

export default function SolutionsSection() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = SERVICES[active];

  return (
    <section id="solutions" className="relative scroll-mt-20 overflow-hidden bg-navy-950 py-24 md:py-32" aria-label="Our Solutions">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_15%,rgba(40,91,117,0.3),transparent_65%)]"
      />

      <div className="container-site relative">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">Our Solutions</p>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">What We Do</h2>
            <p className="mt-6 text-base leading-relaxed text-mist/75 md:text-lg">
              From building distinctive brand identities and growing digital presence to developing digital experiences
              and intelligent systems, we turn ideas into meaningful business solutions.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Service list */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {SERVICES.map((service, i) => {
                const selected = i === active;
                return (
                  <li key={service.slug}>
                    <Link
                      to={`/solutions/${service.slug}`}
                      data-cursor="View"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group relative block py-7 transition-colors md:py-8"
                      aria-current={selected ? 'true' : undefined}
                    >
                      <span
                        aria-hidden
                        className={`absolute left-0 top-0 h-full w-0.5 bg-teal-brand transition-transform duration-500 ${
                          selected ? 'scale-y-100' : 'scale-y-0'
                        } origin-top`}
                      />
                      <div className="flex items-center gap-6 pl-6">
                        <span
                          className={`font-display text-sm font-semibold tracking-widest transition-colors duration-300 ${
                            selected ? 'text-teal-brand' : 'text-mist/40'
                          }`}
                        >
                          {service.number}
                        </span>
                        <div className="flex-1">
                          <h3
                            className={`font-display text-xl font-semibold tracking-tight transition-all duration-300 sm:text-2xl md:text-3xl ${
                              selected ? 'translate-x-1 text-white' : 'text-mist/70 group-hover:text-white'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p
                            className={`mt-1.5 text-sm transition-all duration-300 ${
                              selected ? 'text-teal-soft' : 'text-mist/50'
                            }`}
                          >
                            {service.tagline}
                          </p>
                        </div>
                        <ArrowUpRight
                          className={`h-6 w-6 shrink-0 transition-all duration-300 ${
                            selected ? 'translate-x-0 text-teal-brand opacity-100' : '-translate-x-2 text-mist/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                          }`}
                        />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Live preview panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-navy-800 to-slateblue-dark/40 p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(36,184,166,0.1),transparent_70%)]"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug}
                    initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ServiceArtwork art={current.art} className="aspect-square w-full" />
                  </motion.div>
                </AnimatePresence>
                <div className="relative mt-6 flex items-end justify-between">
                  <div>
                    <p className="font-display text-xs font-semibold tracking-[0.3em] text-teal-brand">
                      {current.number}
                    </p>
                    <p className="mt-2 font-display text-lg font-semibold text-white">{current.shortTitle}</p>
                  </div>
                  <Link
                    to={`/solutions/${current.slug}`}
                    data-cursor="View"
                    className="inline-flex items-center gap-1.5 rounded-full border border-teal-brand/40 px-4 py-2 text-xs font-semibold text-teal-brand transition-colors hover:bg-teal-brand hover:text-navy"
                  >
                    View Service
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
