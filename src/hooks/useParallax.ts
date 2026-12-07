import { useEffect, useRef, useState } from 'react';

/**
 * Sets a CSS custom property (--scroll-y-parallax) while the window scrolls,
 * for lightweight parallax effects. Returns a ref to attach to any element.
 */
export function useParallax(enabled = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return { ref, offset };
}
