import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

// Small IntersectionObserver-based reveal used ONLY on section headings
// (per design guidance: restrained, not applied to every element).
// Returns a ref to attach and a boolean for whether the element is visible.
// When the user prefers reduced motion, it reports visible immediately and
// skips the observer entirely.
export function useScrollReveal({ threshold = 0.2 } = {}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, threshold]);

  return { ref, visible };
}
