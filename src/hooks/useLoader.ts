import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface UseLoaderProps {
  onComplete: () => void;
}

/** Tope de seguridad si algo no resuelve nunca */
const MAX_WAIT_MS = 8000;

export function useLoader({ onComplete }: UseLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    let cancelled = false;
    gsap.set(overlay, { opacity: 1, display: 'block' });

    const waitForFonts = document.fonts
      ? document.fonts.ready.catch(() => {
          console.warn('[loader] Error en fonts.ready, continuando.');
        })
      : Promise.resolve();

    function waitForCriticalImages() {
      const imgs = Array.from(
        document.querySelectorAll('img[data-priority="high"]')
      );

      if (imgs.length === 0) return Promise.resolve();

      return Promise.allSettled(
        imgs.map(
          (img) =>
            new Promise<void>((resolve) => {
              if ((img as HTMLImageElement).complete) return resolve();
              const done = () => resolve();
              img.addEventListener('load', done, { once: true });
              img.addEventListener('error', done, { once: true });
            })
        )
      );
    }

    const waitImages = waitForCriticalImages();
    const w = window as Window & { __INITIAL_DATA_PROMISE__?: Promise<unknown> };
    const waitForData = w.__INITIAL_DATA_PROMISE__ ?? Promise.resolve();

    const allReady = Promise.allSettled([
      waitForFonts,
      waitImages,
      waitForData,
    ]);

    const timeout = new Promise<void>((resolve) => {
      setTimeout(() => {
        console.warn('[loader] Tiempo máximo alcanzado, mostrando app.');
        resolve();
      }, MAX_WAIT_MS);
    });

    Promise.race([allReady, timeout]).then(() => {
      if (cancelled) return;
      // Un frame es suficiente y reduce la sensación de parpadeo.
      requestAnimationFrame(() => {
        if (cancelled) return;
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.2,
          ease: 'power1.out',
          onComplete: () => {
            if (cancelled) return;
            overlay.style.display = 'none';
            onComplete();
          },
        });
      });
    });

    return () => {
      cancelled = true;
      gsap.killTweensOf(overlay);
    };
  }, [onComplete]);

  return { overlayRef };
}
