import { useEffect, useState } from 'react';

/**
 * Manages global scroll progress indicator, scrolled navbar state, and
 * staggered IntersectionObserver scroll-reveal animations for `.rv` elements.
 */
export function useScrollReveal() {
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
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      { threshold: 0.1 }
    );

    elements.forEach((el, index) => {
      el.style.transitionDelay = `${(index % 3) * 90}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return { scrollProgress, isScrolled };
}
