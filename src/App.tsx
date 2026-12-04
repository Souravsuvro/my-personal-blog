import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import AppRouter from './router/AppRouter';

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AppRouter />
        <Toaster position="bottom-right" />
        <SpeedInsights />
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default App;
