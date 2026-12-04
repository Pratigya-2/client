import { useEffect, useState } from 'react';

/**
 * Manages global scroll progress indicator, scrolled navbar state, and
 * staggered IntersectionObserver scroll-reveal animations for `.rv` elements
 * across multi-page route transitions.
 *
 * @param {string} [routeKey=''] - Current route pathname to re-run reveal observer on page change.
 */
export function useScrollReveal(routeKey = '') {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      setIsScrolled(window.scrollY > 30);
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [routeKey]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.rv'));
    if (!elements.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el, index) => {
      if (!el.classList.contains('in')) {
        el.style.transitionDelay = `${(index % 3) * 75}ms`;
        observer.observe(el);
      }
    });

    // Safety fallback: reveal elements already visible on initial route mount
    const rafId = window.requestAnimationFrame(() => {
      const viewportHeight = window.innerHeight || 800;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportHeight * 0.96) {
          el.classList.add('in');
          observer.unobserve(el);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [routeKey]);

  return { scrollProgress, isScrolled };
}
