import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist-mono/wght.css';
import '../src/styles/parley.scss';
import './search.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SearchPage } from './SearchPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SearchPage />
  </StrictMode>,
);
