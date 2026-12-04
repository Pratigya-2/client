import { useRef } from 'react';

/**
 * GPU-composited 3D perspective tilt wrapper using CSS custom properties + rAF
 * so pointer movement stays silky-smooth (zero React state re-renders per mouse move).
 * Automatically skips tilt on touch-only pointers and when reduced motion is preferred.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  as: Component = 'div',
  ...rest
}) {
  const cardRef = useRef(null);
  const rafRef = useRef(0);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const el = cardRef.current;
    if (!el) return;

    const clientX = event.clientX;
    const clientY = event.clientY;

    window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      const rx = ((0.5 - y) * maxTilt * 2).toFixed(2);
      const ry = ((x - 0.5) * maxTilt * 2).toFixed(2);

      el.style.setProperty('--tilt-rx', `${rx}deg`);
      el.style.setProperty('--tilt-ry', `${ry}deg`);
      el.style.setProperty('--glow-x', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--glow-y', `${(y * 100).toFixed(1)}%`);
    });
  };

  const handlePointerLeave = () => {
    window.cancelAnimationFrame(rafRef.current);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-card relative ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
