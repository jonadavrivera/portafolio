import { useState } from 'react';
import type { ReactNode } from 'react';
import { AppContext } from './appContextCore';

export function AppProvider({ children }: { children: ReactNode }) {
  const [isFirstLoad, setIsFirstLoad] = useState(() => {
    // Verificar si ya se cargó antes usando sessionStorage
    return !sessionStorage.getItem('app-loaded');
  });

  const setFirstLoadComplete = () => {
    setIsFirstLoad(false);
    sessionStorage.setItem('app-loaded', 'true');
  };

  return (
    <AppContext.Provider value={{ isFirstLoad, setFirstLoadComplete }}>
      {children}
    </AppContext.Provider>
  );
}

// Note: hook `useApp` moved to `src/contexts/useApp.ts` to keep this file exporting only components/providers.

