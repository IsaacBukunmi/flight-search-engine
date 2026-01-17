import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import '@fontsource-variable/inter';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import TanstackProvider from './providers/tanstack-provider.tsx';
import { BrowserRouter } from 'react-router-dom';
// import { ThemeProvider } from '@mui/material';
// import { createMUITheme } from './styles/theme.ts';


const theme = createTheme({
  palette: {
    primary: {
      main: '#098FA8',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F1F0F5',
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <TanstackProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </TanstackProvider>
    </BrowserRouter>
  </StrictMode>,
)
