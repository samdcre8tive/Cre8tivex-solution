import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { CLIENTS } from '@/data/clients';

const AUTO_INTERVAL_MS = 6000;
const TRANSITION_MS = 700;
const TICK_MS = 200;
const MAX_TICK_DELTA_MS = 1000;

type Direction = 'next' | 'prev';

/**
 * Self-contained "Our Clients & Collaborations" homepage section.
 *
 * Two independent pieces of state control rotation:
 * - `auto` — the visitor's Auto/Manual preference (the toggle switch).
 * - `paused` — a temporary condition (hover, keyboard focus, touch) that holds
 *   the countdown without changing the toggle state.
 */
export default function ClientsSection() {
  const reduce = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>('next');
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [animating, setAnimating] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef(AUTO_INTERVAL_MS);
  const autoRef = useRef(auto);
  const pausedRef = useRef(paused);
  const inViewRef = useRef(inView);
  const animatingRef = useRef(animating);
  const canHoverRef = useRef(false);
  const settleTimerRef = useRef<number>();

  autoRef.current = auto;
  pausedRef.current = paused;
  inViewRef.current = inView;
  animatingRef.current = animating;

  useEffect(() => {
    canHoverRef.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }, []);

  /* Visibility detection: only rotate while the section is on screen. */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const advance = useCallback((dir: Direction) => {
    setDirection(dir);
    setIndex((i) => (dir === 'next' ? (i + 1) % CLIENTS.length : (i - 1 + CLIENTS.length) % CLIENTS.length));
  }, []);

  const goTo = useCallback((target: number) => {
    if (target === index) return;
    setDirection(target > index ? 'next' : 'prev');
    setAuto(false); // selecting a specific review hands control to the visitor
    setIndex(target);
  }, [index]);

  /* Single rotation timer: the only interval in the component. It measures real
     elapsed time each tick (so browser throttling cannot stretch the display
     period) and accumulates only while auto mode is on, the section is visible,
     not temporarily paused, and no transition is running. Pausing preserves the
     remaining countdown; completing a cycle resets it to a fresh 6 seconds. */
  useEffect(() => {
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const delta = Math.min(now - last, MAX_TICK_DELTA_MS);
      last = now;
      if (!autoRef.current || pausedRef.current || !inViewRef.current || animatingRef.current) return;
      remainingRef.current -= delta;
      if (remainingRef.current <= 0) {
        remainingRef.current = AUTO_INTERVAL_MS;
        advance('next');
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [advance]);

  /* Track the layered transition so the countdown never runs mid-animation. */
  useEffect(() => {
    setAnimating(true);
    window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(
      () => setAnimating(false),
      reduce ? 60 : TRANSITION_MS
    );
    return () => window.clearTimeout(settleTimerRef.current);
  }, [index, reduce]);

  /* Manual navigation resets the countdown; re-enabling Auto starts a fresh cycle. */
  const handleToggle = () => {
    setAuto((v) => {
      if (!v) remainingRef.current = AUTO_INTERVAL_MS;
      return !v;
    });
  };

  const handleManualNav = (dir: Direction) => {
    setAuto(false);
    remainingRef.current = AUTO_INTERVAL_MS;
    advance(dir);
  };

  /* Temporary hover pause — desktop only, never changes the toggle state. */
  const onHoverStart = () => {
    if (canHoverRef.current) setPaused(true);
  };
  const onHoverEnd = () => {
    if (canHoverRef.current) setPaused(false);
  };

  /* Horizontal swipe: left = next, right = previous (switches to Manual). */
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    if (!canHoverRef.current) setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!canHoverRef.current) setPaused(false);
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      handleManualNav(dx < 0 ? 'next' : 'prev');
    }
  };

  const onFocusCapture = () => {
    if (autoRef.current) setPaused(true);
  };
  const onBlurCapture = (e: React.FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
  };

  const variants: Variants = {
    front: {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      zIndex: 30,
      transition: { duration: reduce ? 0.05 : TRANSITION_MS / 1000, ease: [0.22, 1, 0.36, 1] },
    },
    second: {
      x: 0,
      y: 20,
      scale: 0.95,
      opacity: 0.5,
      zIndex: 20,
      transition: { duration: reduce ? 0.05 : TRANSITION_MS / 1000, ease: [0.22, 1, 0.36, 1] },
    },
    third: {
      x: 0,
      y: 40,
      scale: 0.9,
      opacity: 0.25,
      zIndex: 10,
      transition: { duration: reduce ? 0.05 : TRANSITION_MS / 1000, ease: [0.22, 1, 0.36, 1] },
    },
    exitNext: { x: -90, y: 0, scale: 0.96, opacity: 0, zIndex: 0, transition: { duration: reduce ? 0.05 : TRANSITION_MS / 1000, ease: [0.22, 1, 0.36, 1] } },
    exitPrev: { x: 90, y: 0, scale: 0.96, opacity: 0, zIndex: 0, transition: { duration: reduce ? 0.05 : TRANSITION_MS / 1000, ease: [0.22, 1, 0.36, 1] } },
  };

  const layerFor = (offset: number) =>
    offset === 0 ? 'front' : offset === 1 ? 'second' : 'third';

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-navy-950 py-24 md:py-32"
      aria-label="Our Clients and Collaborations"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_15%_15%,rgba(40,91,117,0.28),transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_35%_35%_at_90%_90%,rgba(36,184,166,0.07),transparent_70%)]"
      />

      <div className="container-site relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* LEFT — section introduction */}
        <Reveal className="lg:col-span-5">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-teal-brand">
            Client Experiences
          </p>
          <h2 className="mt-5 max-w-md font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Creative Partnerships. <span className="text-gradient-teal">Meaningful Solutions.</span>
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-mist/75 md:text-lg">
            Explore some of the businesses we have worked with and the creative, digital and technology solutions we
            have delivered.
          </p>
        </Reveal>

        {/* RIGHT — interactive layered card showcase */}
        <Reveal delay={0.15} className="lg:col-span-7">
          <div
            ref={showcaseRef}
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
            onFocusCapture={onFocusCapture}
            onBlurCapture={onBlurCapture}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="relative select-none"
          >
            <div className="grid" style={{ perspective: '1200px' }}>
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                {CLIENTS.map((client, i) => {
                  const raw = (i - index + CLIENTS.length) % CLIENTS.length;
                  if (raw > 2) return null;
                  const offset = direction === 'next' ? raw : (3 - raw) % 3;
                  const isFront = offset === 0;

                  return (
                    <motion.article
                      key={client.company}
                      custom={direction}
                      variants={variants}
                      initial={reduce ? false : direction === 'next' ? 'third' : 'third'}
                      animate={layerFor(offset)}
                      exit={direction === 'next' ? 'exitNext' : 'exitPrev'}
                      className="col-start-1 row-start-1 rounded-2xl border p-7 sm:p-9"
                      style={{
                        gridColumn: 1,
                        gridRow: 1,
                        borderColor: isFront ? 'rgba(36,184,166,0.35)' : 'rgba(233,237,240,0.08)',
                        background: isFront
                          ? 'linear-gradient(160deg, #16263A 0%, #101C2C 70%)'
                          : offset === 1
                            ? '#0E1826'
                            : '#0A1420',
                        boxShadow: isFront
                          ? '0 30px 60px -25px rgba(0,0,0,0.65), 0 0 0 1px rgba(36,184,166,0.06)'
                          : '0 16px 36px -22px rgba(0,0,0,0.55)',
                        pointerEvents: isFront ? 'auto' : 'none',
                      }}
                      aria-hidden={!isFront}
                    >
                      {isFront ? (
                        <div className="flex h-full flex-col">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-display text-xs font-semibold tracking-[0.3em] text-teal-brand">
                                {String(index + 1).padStart(2, '0')} / {String(CLIENTS.length).padStart(2, '0')}
                              </p>
                              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                                {client.company}
                              </h3>
                            </div>
                            <Quote aria-hidden className="h-8 w-8 shrink-0 text-teal-brand/40" />
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {client.services.map((service) => (
                              <span
                                key={service}
                                className="rounded-full border border-slateblue/50 bg-slateblue/15 px-3 py-1 text-xs font-medium text-mist/80"
                              >
                                {service}
                              </span>
                            ))}
                          </div>

                          <p aria-live="polite" className="mt-6 flex-1 text-sm leading-relaxed text-mist/85 sm:text-base">
                            {client.review}
                          </p>

                          <div className="mt-7 border-t border-white/10 pt-5">
                            <p className="font-display text-base font-semibold text-white">{client.representative}</p>
                            <p className="mt-0.5 text-xs text-mist/55">{client.role}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-full flex-col justify-between p-1">
                          <div>
                            <p className="font-display text-xs font-semibold tracking-[0.3em] text-mist/30">
                              {String(((index + (offset === 1 ? 1 : 2)) % CLIENTS.length) + 1).padStart(2, '0')} /{' '}
                              {String(CLIENTS.length).padStart(2, '0')}
                            </p>
                            <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-mist/40 sm:text-2xl">
                              {CLIENTS[(index + (offset === 1 ? 1 : 2)) % CLIENTS.length].company}
                            </h3>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {CLIENTS[(index + (offset === 1 ? 1 : 2)) % CLIENTS.length].services.map((service) => (
                                <span
                                  key={service}
                                  className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium text-mist/35"
                                >
                                  {service}
                                </span>
                              ))}
                            </div>
                          </div>
                          <p className="font-body text-xs uppercase tracking-widest text-mist/25">
                            Client experience
                          </p>
                        </div>
                      )}
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-3" role="group" aria-label="Review navigation">
                <button
                  type="button"
                  onClick={() => handleManualNav('prev')}
                  data-cursor="Previous"
                  aria-label="Previous client review"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-mist transition-all duration-300 hover:border-teal-brand hover:text-teal-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleManualNav('next')}
                  data-cursor="Next"
                  aria-label="Next client review"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-mist transition-all duration-300 hover:border-teal-brand hover:text-teal-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={auto}
                aria-label={auto ? 'Automatic rotation on' : 'Automatic rotation off (manual mode)'}
                onClick={handleToggle}
                data-cursor={auto ? 'Auto on' : 'Auto off'}
                className="group inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand"
              >
                <span
                  aria-hidden
                  className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
                    auto ? 'bg-teal-brand' : 'bg-slateblue-dark'
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${
                      auto ? 'left-6' : 'left-1'
                    }`}
                  />
                </span>
                <span
                  className={`font-body text-xs font-semibold uppercase tracking-widest transition-colors duration-300 ${
                    auto ? 'text-teal-brand' : 'text-mist/50'
                  }`}
                >
                  {auto ? 'Auto' : 'Manual'}
                </span>
              </button>
            </div>

            {/* Progress indicator — eight positions, clickable (switches to Manual) */}
            <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Select a client review">
              {CLIENTS.map((client, i) => (
                <button
                  key={client.company}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`${client.company} — review ${i + 1} of ${CLIENTS.length}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand ${
                    i === index ? 'w-8 bg-teal-brand' : 'w-4 bg-white/15 hover:bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
