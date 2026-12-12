import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Default theme typefaces, self-hosted from Fontsource: IBM Plex Sans (variable, 100–700, with
// italics) and IBM Plex Mono (static weights; there is no variable version).
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/ibm-plex-sans/wght-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/400-italic.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/ibm-plex-mono/700.css';
// Bricolage Grotesque for headings (variable, 200–800). opsz.css includes its optical sizes, which
// the browser picks by itself: plainer when small, more characterful when large.
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '../../src/styles/parley.scss';
import './playground.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
