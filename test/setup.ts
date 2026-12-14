import '@testing-library/jest-dom';
import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Debe existir antes de importar módulos: GSAP ScrollTrigger llama matchMedia al registrarse
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Limpiar después de cada test
afterEach(() => {
  cleanup();
});

// Extender expect con matchers de jest-dom
expect.extend({
  // Puedes agregar matchers personalizados aquí si es necesario
});

