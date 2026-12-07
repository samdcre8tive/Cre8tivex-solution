import { motion, useReducedMotion } from 'framer-motion';
import type { Service } from '@/data/site';

interface Props {
  art: Service['art'];
  className?: string;
}

/**
 * Bespoke abstract SVG artwork, individually art-directed per service.
 * No external imagery — pure geometry, gradients and controlled light.
 */
export default function ServiceArtwork({ art, className = '' }: Props) {
  const reduce = useReducedMotion();
  const float = (delay: number, distance = 10) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration: 7, delay, repeat: Infinity, ease: 'easeInOut' as const },
        };

  const gradId = `grad-${art}`;

  const defs = (
    <defs>
      <linearGradient id={`${gradId}-a`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3A7291" />
        <stop offset="100%" stopColor="#1E4358" />
      </linearGradient>
      <linearGradient id={`${gradId}-b`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#24B8A6" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#5ED4C5" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id={`${gradId}-metal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8FA8B8" />
        <stop offset="45%" stopColor="#3A5A74" />
        <stop offset="100%" stopColor="#16263A" />
      </linearGradient>
      <radialGradient id={`${gradId}-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#24B8A6" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#24B8A6" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  return (
    <div className={`relative ${className}`} aria-hidden>
      <svg viewBox="0 0 600 600" className="h-full w-full" fill="none">
        {defs}
        <circle cx="300" cy="300" r="280" fill={`url(#${gradId}-glow)`} />

        {art === 'branding' && (
          <>
            <motion.g {...float(0)}>
              <circle cx="250" cy="270" r="130" stroke={`url(#${gradId}-b)`} strokeWidth="1.5" />
              <circle cx="250" cy="270" r="130" fill={`url(#${gradId}-a)`} fillOpacity="0.35" />
            </motion.g>
            <motion.g {...float(1.2, 8)}>
              <rect x="300" y="230" width="180" height="180" rx="24" fill={`url(#${gradId}-metal)`} fillOpacity="0.85" transform="rotate(12 390 320)" />
              <rect x="300" y="230" width="180" height="180" rx="24" stroke="#5ED4C5" strokeOpacity="0.5" transform="rotate(12 390 320)" />
            </motion.g>
            <motion.g {...float(0.6, 12)}>
              <path d="M170 420 L330 420 L250 510 Z" fill={`url(#${gradId}-b)`} fillOpacity="0.55" />
            </motion.g>
            <circle cx="470" cy="160" r="26" fill="#24B8A6" fillOpacity="0.8" />
            <circle cx="130" cy="180" r="10" fill="#E9EDF0" fillOpacity="0.7" />
            <path d="M120 470 Q 300 380 500 460" stroke="#5ED4C5" strokeOpacity="0.4" strokeWidth="1.5" />
          </>
        )}

        {art === 'marketing' && (
          <>
            <motion.g {...float(0)}>
              <rect x="130" y="320" width="70" height="160" rx="10" fill={`url(#${gradId}-a)`} />
              <rect x="230" y="260" width="70" height="220" rx="10" fill={`url(#${gradId}-metal)`} fillOpacity="0.9" />
              <rect x="330" y="200" width="70" height="280" rx="10" fill={`url(#${gradId}-b)`} fillOpacity="0.7" />
              <rect x="430" y="130" width="70" height="350" rx="10" fill={`url(#${gradId}-a)`} fillOpacity="0.85" />
            </motion.g>
            <motion.g {...float(1, 12)}>
              <path d="M140 240 C 240 180, 320 220, 460 90" stroke="#24B8A6" strokeWidth="2.5" />
              <circle cx="460" cy="90" r="10" fill="#24B8A6" />
              <circle cx="140" cy="240" r="8" fill="#E9EDF0" fillOpacity="0.8" />
            </motion.g>
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx={200 + i * 100}
                cy="520"
                r="6"
                fill="#5ED4C5"
                fillOpacity={0.4 + i * 0.2}
                {...float(i * 0.7, 6)}
              />
            ))}
          </>
        )}

        {art === 'web' && (
          <>
            <motion.g {...float(0)}>
              <rect x="110" y="140" width="380" height="260" rx="18" fill={`url(#${gradId}-a)`} fillOpacity="0.9" />
              <rect x="110" y="140" width="380" height="48" rx="18" fill="#16263A" />
              <circle cx="140" cy="164" r="7" fill="#24B8A6" />
              <circle cx="164" cy="164" r="7" fill="#E9EDF0" fillOpacity="0.5" />
              <circle cx="188" cy="164" r="7" fill="#E9EDF0" fillOpacity="0.3" />
              <rect x="140" y="220" width="200" height="16" rx="8" fill="#E9EDF0" fillOpacity="0.75" />
              <rect x="140" y="252" width="300" height="10" rx="5" fill="#E9EDF0" fillOpacity="0.3" />
              <rect x="140" y="274" width="260" height="10" rx="5" fill="#E9EDF0" fillOpacity="0.3" />
              <rect x="140" y="310" width="120" height="36" rx="18" fill="#24B8A6" fillOpacity="0.9" />
            </motion.g>
            <motion.g {...float(1.4, 14)}>
              <rect x="300" y="330" width="220" height="150" rx="18" fill={`url(#${gradId}-metal)`} fillOpacity="0.95" stroke="#5ED4C5" strokeOpacity="0.4" />
              <rect x="325" y="358" width="90" height="12" rx="6" fill="#5ED4C5" fillOpacity="0.8" />
              <rect x="325" y="384" width="170" height="8" rx="4" fill="#E9EDF0" fillOpacity="0.3" />
              <rect x="325" y="402" width="140" height="8" rx="4" fill="#E9EDF0" fillOpacity="0.3" />
              <rect x="325" y="430" width="60" height="26" rx="13" fill="#24B8A6" fillOpacity="0.7" />
            </motion.g>
            <motion.g {...float(0.8, 10)}>
              <rect x="90" y="440" width="180" height="70" rx="14" fill="#16263A" stroke="#3A7291" />
              <rect x="110" y="462" width="140" height="8" rx="4" fill="#E9EDF0" fillOpacity="0.35" />
              <rect x="110" y="480" width="100" height="8" rx="4" fill="#24B8A6" fillOpacity="0.6" />
            </motion.g>
          </>
        )}

        {art === 'multimedia' && (
          <>
            <motion.g {...float(0)}>
              <circle cx="300" cy="280" r="150" fill={`url(#${gradId}-a)`} fillOpacity="0.5" />
              <circle cx="300" cy="280" r="150" stroke={`url(#${gradId}-b)`} strokeWidth="2" />
              <circle cx="300" cy="280" r="110" stroke="#E9EDF0" strokeOpacity="0.2" strokeDasharray="4 10" />
            </motion.g>
            <motion.g {...float(1, 10)}>
              <path d="M270 230 L370 280 L270 330 Z" fill="#24B8A6" fillOpacity="0.95" />
            </motion.g>
            <motion.g {...float(1.8, 8)}>
              <rect x="120" y="430" width="360" height="10" rx="5" fill="#3A7291" />
              <rect x="120" y="430" width="150" height="10" rx="5" fill="#24B8A6" fillOpacity="0.9" />
              <circle cx="120" cy="435" r="6" fill="#5ED4C5" />
              <circle cx="480" cy="435" r="6" fill="#E9EDF0" fillOpacity="0.6" />
            </motion.g>
            <motion.g {...float(0.5, 14)}>
              <rect x="430" y="120" width="110" height="70" rx="12" fill={`url(#${gradId}-metal)`} fillOpacity="0.9" transform="rotate(-8 485 155)" />
              <circle cx="485" cy="155" r="18" stroke="#5ED4C5" strokeWidth="2" transform="rotate(-8 485 155)" />
            </motion.g>
          </>
        )}

        {art === 'automation' && (
          <>
            <motion.g {...float(0)}>
              <circle cx="300" cy="280" r="60" fill={`url(#${gradId}-b)`} fillOpacity="0.85" />
              <circle cx="300" cy="280" r="90" stroke="#24B8A6" strokeOpacity="0.5" strokeWidth="1.5" />
            </motion.g>
            {[
              { cx: 300, cy: 100 },
              { cx: 470, cy: 250 },
              { cx: 430, cy: 440 },
              { cx: 170, cy: 440 },
              { cx: 130, cy: 250 },
            ].map((n, i) => (
              <motion.g key={i} {...float(i * 0.8, 8)}>
                <line x1="300" y1="280" x2={n.cx} y2={n.cy} stroke="#3A7291" strokeWidth="1.5" strokeDasharray="3 6" />
                <circle cx={n.cx} cy={n.cy} r="22" fill={`url(#${gradId}-metal)`} stroke="#5ED4C5" strokeOpacity="0.5" />
                <circle cx={n.cx} cy={n.cy} r="6" fill="#24B8A6" />
              </motion.g>
            ))}
            <motion.g {...float(2, 6)}>
              <path d="M255 280 l30 30 l60 -60" stroke="#0A1420" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
          </>
        )}
      </svg>
    </div>
  );
}
