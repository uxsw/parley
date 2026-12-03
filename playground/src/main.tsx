import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Default theme typefaces, self-hosted from Fontsource (variable, 200–800, with italics).
import '@fontsource-variable/atkinson-hyperlegible-next/wght.css';
import '@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css';
import '@fontsource-variable/atkinson-hyperlegible-mono/wght.css';
import '@fontsource-variable/atkinson-hyperlegible-mono/wght-italic.css';
import '../../src/styles/pilotlight.scss';
import './playground.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
