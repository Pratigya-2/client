import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages transient toast notification banners (`type: 'info' | 'success' | 'error'`)
 * with automatic timeout cleanup to avoid state updates on unmounted components.
 */
export function useToast(durationMs = 4000) {
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' });
  const timeoutRef = useRef(null);

  const showToast = useCallback(
    (message, type = 'info') => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }

      setToast({ visible: true, message, type });

      timeoutRef.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, durationMs);
    },
    [durationMs]
  );

  const hideToast = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { toast, showToast, hideToast };
}
