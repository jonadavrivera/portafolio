import React from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from '../src/contexts/LanguageContext';
import { AppProvider } from '../src/contexts/AppContext';

// Helper para renderizar componentes con todos los providers necesarios
export const renderWithProviders = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return (
      <BrowserRouter>
        <LanguageProvider>
          <AppProvider>
            {children}
          </AppProvider>
        </LanguageProvider>
      </BrowserRouter>
    );
  };

  return render(ui, { wrapper: Wrapper, ...options });
};

// Re-exportar utilidades necesarias de @testing-library/react
export { screen, waitFor, within, fireEvent, act } from '@testing-library/react';


