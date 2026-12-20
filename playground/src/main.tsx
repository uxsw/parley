import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Default theme typefaces, self-hosted from Fontsource: Geist (variable, 100–900, with italics)
// and IBM Plex Mono (static weights; there is no variable version).
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist/wght-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/400-italic.css';
import '@fontsource/ibm-plex-mono/600.css';
import '../../src/styles/parley.scss';
import './playground.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
