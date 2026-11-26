import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { STACK_LIST, TECH_ICONS } from '../data/portfolioData';

export function StackMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !trackRef.current) return;

    tweenRef.current = gsap.to(trackRef.current, {
      xPercent: -33.3333,
      duration: 30,
      ease: 'none',
      repeat: -1,
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const items = [...STACK_LIST, ...STACK_LIST, ...STACK_LIST];

  return (
    <div
      className="stack-strip"
      aria-label="Tecnologias utilizadas"
      onMouseEnter={() => tweenRef.current?.timeScale(0.3)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
    >
      <div ref={trackRef} className="stack-track">
        {items.map((tech, i) => {
          const icon = TECH_ICONS[tech];
          return (
            <span key={`${tech}-${i}`} className="stack-item">
              {icon && (
                <img
                  src={icon.src}
                  alt=""
                  data-icon-invert={icon.invertOnDark ? 'true' : undefined}
                />
              )}
              <span>{tech}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
