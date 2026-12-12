import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Activate non-blocking preloaded Google Fonts stylesheet (CSP-safe without inline onload)
const fontSheet = document.getElementById('google-fonts-sheet') as HTMLLinkElement | null;
if (fontSheet) {
  fontSheet.media = 'all';
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
