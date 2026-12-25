import { useEffect } from 'react';

const decodedUrls = new Set<string>();

/**
 * Preloads and decodes image URLs during idle time so tab, component,
 * and slideshow switches paint with zero blank frames.
 */
export function useImagePreloader(urls: string[]) {
  const key = urls.filter(Boolean).join('|');

  useEffect(() => {
    const unique = Array.from(new Set(urls.filter(Boolean))).filter(
      (url) => !decodedUrls.has(url)
    );
    if (unique.length === 0) return;

    let cancelled = false;

    const preload = () => {
      for (const url of unique) {
        if (cancelled) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
        decodedUrls.add(url);
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {
            // Allow normal browser decoding fallback
          });
        }
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(preload, { timeout: 1500 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(preload, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [key]);
}
