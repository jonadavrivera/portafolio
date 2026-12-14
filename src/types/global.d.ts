import type Lenis from 'lenis';

declare global {
  interface Window {
    /** Instancia Lenis del portfolio (no confundir con window.lenis de feature detection) */
    __portfolioLenis?: Lenis | null;
  }
}

export {};
