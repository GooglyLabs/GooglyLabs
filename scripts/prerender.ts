import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { LOCALE_CONFIGS, type LocaleCode } from '../src/config/seoConfig';
import { getDictionary } from '../src/locales';
import { buildRobotsTxt, buildSeoHeadTagsHtml, buildSitemapXml } from '../src/lib/seoSchema';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

async function main() {
  const baseHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error(`Missing built client entry at ${baseHtmlPath}. Run vite build first.`);
  }

  const ssrJsPath = fs.existsSync(path.join(distSsrDir, 'entry-server.js'))
    ? path.join(distSsrDir, 'entry-server.js')
    : path.join(distSsrDir, 'entry-server.mjs');

  if (!fs.existsSync(ssrJsPath)) {
    throw new Error(`Missing built SSR entry in ${distSsrDir}. Run vite build --ssr first.`);
  }

  const templateHtml = fs.readFileSync(baseHtmlPath, 'utf-8');
  const ssrModule = (await import(pathToFileURL(ssrJsPath).href)) as {
    renderLocale: (locale: LocaleCode) => string;
  };

  if (typeof ssrModule.renderLocale !== 'function') {
    throw new Error('SSR entry module does not export renderLocale(locale).');
  }

  const seoBlockPattern = /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/;
  const htmlOpenPattern = /<html[^>]*>/;
  const rootDivPattern = /<div id="root"><\/div>/;

  if (!seoBlockPattern.test(templateHtml)) {
    throw new Error('Missing <!--SEO_HEAD_START-->...<!--SEO_HEAD_END--> markers in dist/index.html');
  }
  if (!rootDivPattern.test(templateHtml)) {
    throw new Error('Missing <div id="root"></div> in dist/index.html');
  }

  for (const loc of LOCALE_CONFIGS) {
    const dict = getDictionary(loc.code);
    const appHtml = ssrModule.renderLocale(loc.code);
    const seoHeadHtml = buildSeoHeadTagsHtml(loc.code, dict);

    const htmlOpenTag = loc.fontFamilyCss
      ? `<html lang="${loc.htmlLang}" dir="${loc.dir}" class="scroll-smooth" style="font-family: ${loc.fontFamilyCss.replace(/"/g, '&quot;')}">`
      : `<html lang="${loc.htmlLang}" dir="${loc.dir}" class="scroll-smooth">`;

    const localizedHtml = templateHtml
      .replace(htmlOpenPattern, htmlOpenTag)
      .replace(seoBlockPattern, seoHeadHtml)
      .replace(rootDivPattern, `<div id="root">${appHtml}</div>`);

    const outPath =
      loc.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, loc.path.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, localizedHtml, 'utf-8');
  }

  const todayIso = new Date().toISOString().split('T')[0];
  const sitemapXml = buildSitemapXml(todayIso);
  const robotsTxt = buildRobotsTxt();

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  }

  console.log(
    `Pre-rendered ${LOCALE_CONFIGS.length} localized HTML pages + sitemap.xml + robots.txt`,
  );
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
