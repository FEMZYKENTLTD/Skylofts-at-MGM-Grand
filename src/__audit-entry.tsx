/**
 * Audit-only entry point.
 *
 * The shipping app code-splits secondary routes with React.lazy(). JSDOM has no
 * module loader, so the audit bundle resolves every page eagerly while importing
 * the exact same App, routes and components. Never part of the production build.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
