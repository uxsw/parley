import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Parley's typefaces, self-hosted from Fontsource: Geist and Geist Mono (both variable, 100–900, with italics).
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist/wght-italic.css';
import '@fontsource-variable/geist-mono/wght.css';
import '@fontsource-variable/geist-mono/wght-italic.css';
import '../../src/styles/parley.scss';
import './playground.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
