import { createContext } from 'react';

export interface AppContextType {
  isFirstLoad: boolean;
  setFirstLoadComplete: () => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
