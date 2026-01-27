import { useContext } from 'react';
import { AppContext } from './appContextCore';
import type { AppContextType } from './appContextCore';

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
