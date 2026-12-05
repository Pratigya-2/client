import { useEffect, useRef } from 'react';

/**
 * Interactive Fish-in-Water Wake Canvas optimized for smooth performance:
 * - Steers a translucent sea-glass fish along pointer motion with bow waves,
 *   V-shaped Kelvin side streamlines, and tail-beat vortices.
 * - Automatically suspends `requestAnimationFrame` whenever the pointer settles idle
 *   and wakes fade out, consuming 0% CPU/GPU while scrolling or reading.
 * - Gracefully skips continuous trailing on low-power / `saveData` / touch-only devices
 *   and respects `prefers-reduced-motion: reduce`.
 */
export default function WaterSurfaceCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    const lowCpu =
      typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

    if (reducedMotion || coarsePointer || saveData || lowCpu) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const SEGMENTS = 10;
    const SEG_LEN = 5.4;
    const BODY_RADII = [4.5, 7.6, 8.2, 7.1, 5.5, 4.1, 3.0, 2.2, 1.5, 0.9];

    const spine = Array.from({ length: SEGMENTS }, (_, i) => ({
      x: -200 - i * SEG_LEN,
      y: -200,
    }));

    const target = { x: -200, y: -200 };
    const head = { x: -200, y: -200, angle: 0, speed: 0 };
    let swimPhase = 0;
    let pointerActive = false;
    let pointerVisibility = 0;
    let lastMoveTime = 0;
    let lastWakeAt = 0;
    let lastRibAt = 0;

    const wakes = [];
    const trailRibbons = [];
    const bubbles = [];

    let seaFooterEl = null;
    let inSeaFooter = false;
    let diveFactor = 0;
    let lastDipBurstAt = 0;

    const getSeaWaterline = () => {
      if (!seaFooterEl || !seaFooterEl.isConnected) {
        seaFooterEl = document.querySelector('[data-sea-footer]');
      }
      if (!seaFooterEl) return null;
      const rect = seaFooterEl.getBoundingClientRect();
      // Top wavy edge sits across [rect.top, rect.top + 76]
      return {
        top: rect.top,
        waterlineY: rect.top + 38,
        bottom: rect.bottom,
      };
    };

    const syncSeaFooterZone = (clientX, clientY, nowMs = performance.now()) => {
      const seaZone = getSeaWaterline();
      const enteringZone = Boolean(
        seaZone && clientY >= seaZone.waterlineY - 14 && seaZone.bottom > 0
      );

      if (enteringZone && !inSeaFooter) {
        inSeaFooter = true;
        if (nowMs - lastDipBurstAt > 180) {
          lastDipBurstAt = nowMs;
          const dipY = Math.max(seaZone.top + 20, Math.min(clientY, seaZone.waterlineY + 18));
          window.dispatchEvent(
            new CustomEvent('pratigya:sea-dip', {
              detail: { x: clientX, y: dipY, burst: true },
            })
          );
        }
        ensureLoopRunning();
      } else if (!enteringZone && inSeaFooter) {
        inSeaFooter = false;
        // Re-emerge gracefully right above the wave crest
        if (seaZone) {
          head.x = clientX;
          head.y = Math.min(clientY, seaZone.waterlineY - 14);
          head.angle = -Math.PI / 3;
          for (let i = 0; i < SEGMENTS; i += 1) {
            spine[i].x = head.x;
            spine[i].y = head.y + i * SEG_LEN * 0.65;
          }
          window.dispatchEvent(
            new CustomEvent('pratigya:sea-dip', {
              detail: { x: clientX, y: seaZone.waterlineY, burst: false },
            })
          );
        }
        ensureLoopRunning();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ensureLoopRunning = () => {
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const spawnWakeArc = (x, y, angle, boost = 1) => {
      if (wakes.length >= 28) wakes.shift();
      wakes.push({
        x,
        y,
        angle,
        radius: 9,
        maxRadius: (46 + Math.random() * 18) * boost,
        speed: 1.15 + boost * 0.4,
        alpha: 0.34 * Math.min(boost, 1.25),
        spread: 0.85 + Math.random() * 0.25,
      });
    };

    const spawnBubble = (x, y, angle, kick = 1) => {
      if (bubbles.length >= 24) bubbles.shift();
      const scatter = angle + Math.PI + (Math.random() - 0.5) * 1.4;
      bubbles.push({
        x,
        y,
        vx: Math.cos(scatter) * (0.45 + Math.random() * 0.9) * kick,
        vy: Math.sin(scatter) * (0.45 + Math.random() * 0.9) * kick - 0.2,
        radius: 1.3 + Math.random() * 2.1,
        life: 0,
        maxLife: 32 + Math.random() * 22,
      });
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const nowMs = performance.now();
      const firstEntry = !pointerActive;
      target.x = event.clientX;
      target.y = event.clientY;
      pointerActive = true;
      lastMoveTime = nowMs;

      if (firstEntry) {
        head.x = event.clientX;
        head.y = event.clientY;
        for (let i = 0; i < SEGMENTS; i += 1) {
          spine[i].x = head.x - i * SEG_LEN;
          spine[i].y = head.y;
        }
      }
      syncSeaFooterZone(event.clientX, event.clientY, nowMs);
      if (!inSeaFooter || diveFactor < 1) {
        ensureLoopRunning();
      }
    };

    const handleScroll = () => {
      if (!pointerActive) return;
      syncSeaFooterZone(target.x, target.y, performance.now());
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') return;
      const nowMs = performance.now();
      target.x = event.clientX;
      target.y = event.clientY;
      pointerActive = true;
      lastMoveTime = nowMs;
      syncSeaFooterZone(event.clientX, event.clientY, nowMs);

      if (!inSeaFooter) {
        spawnWakeArc(event.clientX, event.clientY, head.angle, 1.5);
        spawnWakeArc(event.clientX, event.clientY, head.angle + Math.PI * 0.12, 1.15);
        for (let i = 0; i < 5; i += 1) {
          spawnBubble(
            spine[SEGMENTS - 1].x,
            spine[SEGMENTS - 1].y,
            head.angle,
            1.35
          );
        }
        ensureLoopRunning();
      }
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      ensureLoopRunning();
    };

    const drawFishBody = (isDark, visibility) => {
      if (visibility < 0.02) return;

      const bodyStroke = isDark
        ? `rgba(94, 234, 212, ${0.42 * visibility})`
        : `rgba(15, 93, 168, ${0.34 * visibility})`;
      const bodyFill = isDark
        ? `rgba(56, 189, 248, ${0.18 * visibility})`
        : `rgba(14, 133, 153, ${0.14 * visibility})`;
      const finFill = isDark
        ? `rgba(125, 211, 252, ${0.22 * visibility})`
        : `rgba(56, 189, 248, ${0.22 * visibility})`;

      const leftPts = [];
      const rightPts = [];

      for (let i = 0; i < SEGMENTS; i += 1) {
        const curr = spine[i];
        const prev = i > 0 ? spine[i - 1] : curr;
        const next = i < SEGMENTS - 1 ? spine[i + 1] : curr;
        const tx = i === 0 ? curr.x - next.x : prev.x - next.x;
        const ty = i === 0 ? curr.y - next.y : prev.y - next.y;
        const len = Math.hypot(tx, ty) || 1;
        const nx = -ty / len;
        const ny = tx / len;
        const r = BODY_RADII[i];

        leftPts.push({ x: curr.x + nx * r, y: curr.y + ny * r });
        rightPts.push({ x: curr.x - nx * r, y: curr.y - ny * r });
      }

      const pBase = spine[2];
      const pPrev = spine[1];
      const pAngle = Math.atan2(pPrev.y - pBase.y, pPrev.x - pBase.x);
      const finFlutter = Math.sin(swimPhase * 0.9) * 0.14;

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(pBase.x, pBase.y);
        ctx.rotate(pAngle + side * (1.15 + finFlutter));
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(8, side * 5, 13, side * 12);
        ctx.quadraticCurveTo(3, side * 10, -2, 0);
        ctx.fillStyle = finFill;
        ctx.fill();
        ctx.restore();
      }

      const tailRoot = spine[SEGMENTS - 2];
      const tailTip = spine[SEGMENTS - 1];
      const tailAngle = Math.atan2(tailTip.y - tailRoot.y, tailTip.x - tailRoot.x);
      ctx.save();
      ctx.translate(tailTip.x, tailTip.y);
      ctx.rotate(tailAngle);
      ctx.beginPath();
      ctx.moveTo(-1, 0);
      ctx.quadraticCurveTo(7, -8, 14, -10);
      ctx.quadraticCurveTo(9, 0, 14, 10);
      ctx.quadraticCurveTo(7, 8, -1, 0);
      ctx.fillStyle = finFill;
      ctx.strokeStyle = bodyStroke;
      ctx.lineWidth = 0.9;
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.moveTo(spine[0].x + Math.cos(head.angle) * 4, spine[0].y + Math.sin(head.angle) * 4);
      for (let i = 0; i < SEGMENTS; i += 1) {
        ctx.lineTo(leftPts[i].x, leftPts[i].y);
      }
      for (let i = SEGMENTS - 1; i >= 0; i -= 1) {
        ctx.lineTo(rightPts[i].x, rightPts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = bodyFill;
      ctx.strokeStyle = bodyStroke;
      ctx.lineWidth = 1.15;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(spine[1].x, spine[1].y);
      for (let i = 2; i < SEGMENTS - 2; i += 1) {
        ctx.lineTo(spine[i].x, spine[i].y);
      }
      ctx.strokeStyle = isDark
        ? `rgba(224, 242, 254, ${0.42 * visibility})`
        : `rgba(255, 255, 255, ${0.72 * visibility})`;
      ctx.lineWidth = 1.25;
      ctx.lineCap = 'round';
      ctx.stroke();
    };

    function drawFrame() {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const now = performance.now();
      const isDark = document.documentElement.classList.contains('dark');
      const idleMs = now - lastMoveTime;
      const seaZone = getSeaWaterline();

      if (inSeaFooter) {
        diveFactor = Math.min(1, diveFactor + 0.085);
      } else {
        diveFactor = Math.max(0, diveFactor - 0.11);
      }

      const desiredVis = pointerActive && !inSeaFooter && idleMs < 2200 ? 1 : 0;
      pointerVisibility += (desiredVis - pointerVisibility) * 0.12;

      const fishAlpha = inSeaFooter
        ? Math.max(0, (1 - diveFactor) * (1 - diveFactor))
        : pointerVisibility;

      if (fishAlpha > 0.02) {
        const diveGoalX = inSeaFooter
          ? head.x + (target.x - head.x) * 0.18
          : target.x;
        const diveGoalY =
          inSeaFooter && seaZone
            ? seaZone.waterlineY + 26 * diveFactor
            : target.y;

        const dx = diveGoalX - head.x;
        const dy = diveGoalY - head.y;
        const dist = Math.hypot(dx, dy);

        head.x += dx * 0.32;
        head.y += dy * 0.32;
        head.speed = dist;

        if (inSeaFooter) {
          // Pitch smoothly nose-down like diving head-first into ocean water
          const diveAngleDiff = Math.atan2(
            Math.sin(Math.PI / 2 - head.angle),
            Math.cos(Math.PI / 2 - head.angle)
          );
          head.angle += diveAngleDiff * 0.28;
        } else if (dist > 0.45) {
          const desiredAngle = Math.atan2(dy, dx);
          const angleDiff = Math.atan2(
            Math.sin(desiredAngle - head.angle),
            Math.cos(desiredAngle - head.angle)
          );
          head.angle += angleDiff * 0.32;
        }

        swimPhase += 0.11 + Math.min(0.32, dist * 0.022);

        spine[0].x = head.x;
        spine[0].y = head.y;

        const swayFactor = Math.min(3.4, 0.45 + dist * 0.08);
        for (let i = 1; i < SEGMENTS; i += 1) {
          const prev = spine[i - 1];
          const curr = spine[i];
          const segDx = curr.x - prev.x;
          const segDy = curr.y - prev.y;
          const segAngle = Math.atan2(segDy, segDx);
          const sway = Math.sin(swimPhase - i * 0.65) * (i / SEGMENTS) * swayFactor;

          const baseX = prev.x + Math.cos(segAngle) * SEG_LEN;
          const baseY = prev.y + Math.sin(segAngle) * SEG_LEN;
          curr.x = baseX + Math.cos(segAngle + Math.PI / 2) * sway * 0.45;
          curr.y = baseY + Math.sin(segAngle + Math.PI / 2) * sway * 0.45;
        }

        if (!inSeaFooter && dist > 3.5 && now - lastWakeAt > 56) {
          const boost = Math.min(1.35, 0.72 + dist / 95);
          spawnWakeArc(spine[1].x, spine[1].y, head.angle, boost);
          if (Math.random() < 0.6) {
            spawnBubble(spine[SEGMENTS - 1].x, spine[SEGMENTS - 1].y, head.angle, boost);
          }
          lastWakeAt = now;
        }

        if (!inSeaFooter && dist > 2 && now - lastRibAt > 22) {
          if (trailRibbons.length >= 34) trailRibbons.shift();
          trailRibbons.push({
            x: spine[SEGMENTS - 1].x,
            y: spine[SEGMENTS - 1].y,
            nx: Math.cos(head.angle + Math.PI / 2),
            ny: Math.sin(head.angle + Math.PI / 2),
            spread: 5 + Math.min(10, dist * 0.18),
            age: 0,
            maxAge: 26,
          });
          lastRibAt = now;
        }
      }

      if (trailRibbons.length > 1) {
        for (let s = -1; s <= 1; s += 2) {
          ctx.beginPath();
          let started = false;
          for (let i = 0; i < trailRibbons.length; i += 1) {
            const p = trailRibbons[i];
            const prog = p.age / p.maxAge;
            if (prog >= 1) continue;
            const offset = p.spread * (0.6 + prog * 1.9) * s;
            const px = p.x + p.nx * offset;
            const py = p.y + p.ny * offset;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.strokeStyle = isDark
            ? 'rgba(56, 189, 248, 0.16)'
            : 'rgba(14, 133, 153, 0.16)';
          ctx.lineWidth = 1.25;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      for (let i = trailRibbons.length - 1; i >= 0; i -= 1) {
        trailRibbons[i].age += 1;
        if (trailRibbons[i].age >= trailRibbons[i].maxAge) {
          trailRibbons.splice(i, 1);
        }
      }

      for (let i = wakes.length - 1; i >= 0; i -= 1) {
        const w = wakes[i];
        w.radius += w.speed;
        const progress = w.radius / w.maxRadius;
        if (progress >= 1) {
          wakes.splice(i, 1);
          continue;
        }
        const fade = (1 - progress) * (1 - progress) * w.alpha;
        const centerAngle = w.angle + Math.PI;

        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, centerAngle - w.spread, centerAngle + w.spread);
        ctx.strokeStyle = isDark
          ? `rgba(94, 234, 212, ${fade})`
          : `rgba(14, 133, 153, ${fade * 0.9})`;
        ctx.lineWidth = Math.max(0.65, 1.6 * (1 - progress * 0.5));
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      for (let i = bubbles.length - 1; i >= 0; i -= 1) {
        const b = bubbles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.96;
        b.vy *= 0.96;
        b.life += 1;
        const progress = b.life / b.maxLife;
        if (progress >= 1) {
          bubbles.splice(i, 1);
          continue;
        }
        const alpha = (1 - progress) * 0.45;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(186, 230, 253, ${alpha})`
          : `rgba(15, 93, 168, ${alpha})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      drawFishBody(isDark, fishAlpha);

      // Pause loop completely once settled or submerged inside footer to keep CPU/GPU idle
      const hasWork =
        fishAlpha >= 0.02 ||
        (inSeaFooter && diveFactor < 1) ||
        wakes.length > 0 ||
        trailRibbons.length > 0 ||
        bubbles.length > 0;

      if (hasWork) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    }

    const handleVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && (pointerActive || wakes.length > 0)) {
        ensureLoopRunning();
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] block h-full w-full"
    />
  );
}
