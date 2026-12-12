import { renderToString } from 'react-dom/server';
import App from './App';
import type { LocaleCode } from './config/seoConfig';

export function renderLocale(locale: LocaleCode): string {
  return renderToString(<App initialLocale={locale} />);
}
