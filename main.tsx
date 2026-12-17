import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App, { PUBLIC_ONLY } from './App.tsx';
import { initAnalytics } from './analytics';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);

// Pages are prerendered to static HTML at build time (prerender.mjs) from the
// public-only app. In that build we hydrate the existing HTML. The full build
// (admin + certificate pages, StackCP) has a different component tree, so it
// renders from scratch over the prerendered HTML instead of hydrating it.
if (PUBLIC_ONLY && container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

// Inert until an analytics provider and id are set in siteConfig.ts.
initAnalytics();
