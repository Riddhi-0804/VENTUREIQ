import { useEffect, useRef, useState } from 'react';

interface AnimatedStatProps {
  /** Target numeric value to count up to */
  value: number;
  /** Optional prefix such as "$" or "+" */
  prefix?: string;
  /** Optional suffix such as "%", "+", " hrs", "×" */
  suffix?: string;
  /** Number of decimal places */
  decimals?: number;
  /** Animation duration in milliseconds */
  durationMs?: number;
  className?: string;
}

/**
 * Scroll-triggered count-up statistic using IntersectionObserver and requestAnimationFrame.
 * Honors prefers-reduced-motion by displaying the final value immediately.
 */
export function AnimatedStat({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  durationMs = 950,
  className = '',
}: AnimatedStatProps) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          // Smooth cubic ease-out
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(value * eased);
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };
        setDisplay(0);
        window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span
      ref={ref}
      className={`tabular-nums ${className}`}
      style={{ fontFamily: 'var(--font-mono-card)' }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
