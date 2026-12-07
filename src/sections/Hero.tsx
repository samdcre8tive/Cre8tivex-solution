import { motion, useReducedMotion } from 'framer-motion';
import CTAButton from '@/components/CTAButton';
import BrandName from '@/components/BrandName';
import ServiceArtwork from '@/components/ServiceArtwork';
import { useParallax } from '@/hooks/useParallax';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const { offset } = useParallax(!reduce);

  const scrollToSolutions = () => {
    document.getElementById('solutions')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-hero-radial bg-navy" aria-label="Introduction">
      {/* atmospheric layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_75%_45%,rgba(36,184,166,0.14),transparent_70%)]"
        style={reduce ? undefined : { transform: `translateY(${offset * 0.12}px)` }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(233,237,240,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(233,237,240,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-0 right-0 h-64 bg-gradient-to-t from-navy to-transparent" />

      <div className="container-site relative flex min-h-[calc(100vh-5rem)] flex-col justify-center py-20 lg:min-h-[calc(100vh-5rem)]">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <motion.div
            className="lg:col-span-7"
            variants={reduce ? undefined : container}
            initial={reduce ? undefined : 'hidden'}
            animate="show"
          >
            <motion.p
              variants={reduce ? undefined : item}
              className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-mist/80 sm:text-base"
            >
              <BrandName withSolutions className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-mist/80 sm:text-base" />
            </motion.p>

            <motion.h1
              variants={reduce ? undefined : item}
              className="mt-6 font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Your Vision.
              <br />
              <span className="text-gradient-teal">Our Solutions.</span>
            </motion.h1>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-7 max-w-xl text-base leading-relaxed text-mist/75 sm:text-lg"
            >
              We help businesses build stronger brand presence, create meaningful digital experiences and unlock new
              opportunities through technology.
            </motion.p>

            <motion.div variants={reduce ? undefined : item} className="mt-10 flex flex-wrap items-center gap-4">
              <CTAButton to="/contact" variant="primary" cursorLabel="Start">
                Start a Project
              </CTAButton>
              <CTAButton onClick={scrollToSolutions} variant="secondary" cursorLabel="Explore">
                Explore Our Solutions
              </CTAButton>
            </motion.div>
          </motion.div>

          {/* Right column: 3D-style artwork */}
          <motion.div
            className="relative lg:col-span-5"
            initial={reduce ? undefined : { opacity: 0, scale: 0.92, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={reduce ? undefined : { transform: `translateY(${offset * -0.05}px)` }}>
              <motion.div
                animate={reduce ? undefined : { y: [0, -14, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ServiceArtwork art="branding" className="mx-auto aspect-square w-full max-w-[520px]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
