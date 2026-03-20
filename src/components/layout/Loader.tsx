import { useLoader } from '../../hooks/useLoader';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const { overlayRef } = useLoader({ onComplete });

  return (
    <div
      id="loader-overlay"
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-white dark:bg-[#212529]"
      aria-busy="true"
      aria-label="Cargando"
    />
  );
}
