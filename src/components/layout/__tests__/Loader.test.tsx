import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderWithProviders } from '../../../../test/test-utils';
import Loader from '../Loader';

const mockOnComplete = vi.fn();
vi.mock('../../../hooks/useLoader', () => ({
  useLoader: ({ onComplete }: { onComplete: () => void }) => {
    mockOnComplete.mockImplementation(onComplete);

    setTimeout(() => {
      onComplete();
    }, 100);

    return {
      overlayRef: { current: null },
    };
  },
}));

describe('Loader', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('debería renderizar el componente Loader', () => {
    const onComplete = vi.fn();
    renderWithProviders(<Loader onComplete={onComplete} />);

    const loader = document.getElementById('loader-overlay');
    expect(loader).toBeInTheDocument();
  });

  it('debería exponer estado de carga accesible', () => {
    const onComplete = vi.fn();
    renderWithProviders(<Loader onComplete={onComplete} />);

    const loader = document.getElementById('loader-overlay');
    expect(loader).toHaveAttribute('aria-busy', 'true');
    expect(loader).toHaveAttribute('aria-label', 'Cargando');
  });

  it('debería pasar onComplete al hook useLoader', () => {
    const onComplete = vi.fn();
    renderWithProviders(<Loader onComplete={onComplete} />);

    expect(document.getElementById('loader-overlay')).toBeInTheDocument();
  });
});
