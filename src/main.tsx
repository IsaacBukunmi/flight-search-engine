import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// @ts-ignore
import '@fontsource-variable/inter';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import TanstackProvider from './providers/tanstack-provider.tsx';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider as CustomThemeProvider, useTheme } from './contexts/ThemeContext';

const AppWithTheme = () => {
  const { mode } = useTheme();

  const theme = createTheme({
    palette: {
      mode,
      primary: {
        main: '#098FA8',
        contrastText: '#ffffff',
      },
      background: {
        default: mode === 'light' ? '#F1F0F5' : '#121212',
        paper: mode === 'light' ? '#ffffff' : '#1e1e1e',
      },
      text: {
        primary: mode === 'light' ? '#000000' : '#ffffff',
        secondary: mode === 'light' ? '#666666' : '#b3b3b3',
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TanstackProvider>
        <CustomThemeProvider>
          <AppWithTheme />
        </CustomThemeProvider>
      </TanstackProvider>
    </BrowserRouter>
  </StrictMode>,
)
