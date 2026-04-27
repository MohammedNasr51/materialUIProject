import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App.jsx';
import './index.css';


const simpleTheme = createTheme({
  palette: {
    primary: {
      main: '#3b5d50',
    },
    secondary: {
      main: '#f9bf29',
    },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={simpleTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
