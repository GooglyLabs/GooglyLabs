import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { resolveLocaleFromPath } from './config/seoConfig';
import './index.css';

const rootEl = document.getElementById('root')!;
const initialLocale = resolveLocaleFromPath(window.location.pathname);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App initialLocale={initialLocale} />);
} else {
  createRoot(rootEl).render(<App initialLocale={initialLocale} />);
}
