import { useEffect, useRef } from 'react';

const PHI = (1 + Math.sqrt(5)) / 2;

// 12 vertices of a regular icosahedron normalized to unit radius
const RAW_VERTICES = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

// 30 edges connecting adjacent vertices of the icosahedron
const EDGES = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [5, 9], [11, 4], [10, 2], [7, 6], [1, 8],
];

/**
 * Lightweight, 60fps HTML5 Canvas 3D wireframe icosahedron & orbital node visualizer.
 * Designed for zero-lag performance:
 * - Caps devicePixelRatio at 1.5
 * - Uses pointer refs without triggering React state re-renders
 * - Automatically pauses when scrolled offscreen or when tab is hidden
 * - Respects `prefers-reduced-motion: reduce`
 */
export default function TechMesh3D({ className = '', pointerRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let angleY = 0.4;
    let angleX = 0.25;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs) => {
      if (!width || !height) return;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.38;
      const fov = 3.2;

      const targetOffsetX = pointerRef?.current?.x || 0;
      const targetOffsetY = pointerRef?.current?.y || 0;

      if (!reducedMotion) {
        angleY += 0.0042;
        angleX = 0.28 + Math.sin(timeMs * 0.00055) * 0.14 + targetOffsetY * 0.35;
      }

      const rotY = angleY + targetOffsetX * 0.45;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Project 3D vertices to 2D canvas space
      const projected = RAW_VERTICES.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vz * cosY + vx * sinY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = z1 * cosX + vy * sinX;
        const scale = fov / (fov - z2);
        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
          scale,
        };
      });

      // Outer faint orbital ring
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        radius * 1.24,
        radius * 0.46,
        -0.32 + targetOffsetX * 0.08,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = isDark ? 'rgba(56, 225, 255, 0.16)' : 'rgba(22, 135, 127, 0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.restore();

      // Draw geodesic wireframe edges with depth-aware opacity
      for (let i = 0; i < EDGES.length; i += 1) {
        const [aIdx, bIdx] = EDGES[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.45, 0.22 + depth * 0.18));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isDark
          ? `rgba(88, 178, 255, ${alpha})`
          : `rgba(23, 78, 145, ${alpha * 0.72})`;
        ctx.lineWidth = depth > 0.2 ? 1.35 : 0.85;
        ctx.stroke();
      }

      // Draw crisp engineering vertices
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        const dotRadius = Math.max(1.8, 2.7 * p.scale);
        const alpha = Math.max(0.25, Math.min(0.9, 0.55 + p.z * 0.35));

        ctx.beginPath();
        ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(56, 225, 255, ${alpha})`
          : `rgba(22, 135, 127, ${alpha * 0.85})`;
        ctx.fill();
      }
    };

    const tick = (timeMs) => {
      if (!isVisible || document.hidden) return;
      drawFrame(timeMs);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(0);

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible && !reducedMotion) {
                window.cancelAnimationFrame(rafId);
                rafId = window.requestAnimationFrame(tick);
              }
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer) observer.observe(canvas);

    const handleVisibility = () => {
      if (!document.hidden && isVisible && !reducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      observer?.disconnect();
    };
  }, [pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
