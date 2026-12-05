import { useEffect, useRef, useState } from 'react';

/**
 * Manages global scroll progress indicator (via zero-re-render GPU transform ref),
 * scrolled navbar state (updating React state only when crossing threshold),
 * and resilient reveal logic for `.rv` elements — including pages mounted dynamically
 * by `React.lazy()` + `<Suspense>` on hard reloads (`Cmd+Shift+R`).
 *
 * @param {string} [routeKey=''] - Current route pathname + search to trigger fresh scans.
 */
export function useScrollReveal(routeKey = '') {
  const progressBarRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollIndicators = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      const nextScrolled = window.scrollY > 30;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollIndicators);
    };

    updateScrollIndicators();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [routeKey]);

  useEffect(() => {
    const observed = new WeakSet();
    const supportsIo = 'IntersectionObserver' in window;

    const revealElement = (el, observer) => {
      if (!el.classList.contains('in')) {
        el.classList.add('in');
      }
      if (observer) {
        observer.unobserve(el);
      }
    };

    const observer = supportsIo
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                revealElement(entry.target, observer);
              }
            });
          },
          { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
        )
      : null;

    const scanAndObserve = () => {
      const elements = document.querySelectorAll('.rv');
      const viewportHeight = window.innerHeight || 800;

      elements.forEach((el, index) => {
        if (el.classList.contains('in')) return;

        // Reveal anything inside or already above the current viewport immediately
        // (covers initial load + restored scroll positions on force reload)
        const rect = el.getBoundingClientRect();
        if (!observer || rect.top <= viewportHeight * 1.05) {
          revealElement(el, observer);
          return;
        }

        if (!observed.has(el)) {
          observed.add(el);
          el.style.transitionDelay = `${(index % 3) * 60}ms`;
          observer.observe(el);
        }
      });
    };

    // Run initial scan + re-scan automatically whenever Suspense mounts lazy route chunks
    scanAndObserve();

    const rootNode = document.getElementById('root') || document.body;
    const mutationObserver =
      'MutationObserver' in window && rootNode
        ? new MutationObserver(() => {
            window.requestAnimationFrame(scanAndObserve);
          })
        : null;

    if (mutationObserver && rootNode) {
      mutationObserver.observe(rootNode, { childList: true, subtree: true });
    }

    // Periodic & scroll safety catch so no element can ever get stranded at opacity: 0
    window.addEventListener('scroll', scanAndObserve, { passive: true });
    const safetyTimer = window.setTimeout(scanAndObserve, 400);

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener('scroll', scanAndObserve);
      mutationObserver?.disconnect();
      observer?.disconnect();
    };
  }, [routeKey]);

  return { progressBarRef, isScrolled };
}
