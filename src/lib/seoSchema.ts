import {
  BRAND_LOGO_PATH,
  LOCALE_CONFIGS,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_URL,
  getAbsoluteLocaleUrl,
  getLocaleConfig,
  type LocaleCode,
} from '../config/seoConfig';
import { siteSettings } from '../config/siteSettings';
import type { LocaleDictionary } from '../locales/types';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildJsonLdSchemas(
  locale: LocaleCode,
  dict: LocaleDictionary,
): Record<string, unknown>[] {
  const config = getLocaleConfig(locale);
  const canonicalUrl = getAbsoluteLocaleUrl(locale);
  const homeUrl = getAbsoluteLocaleUrl('en');
  const activeSocialUrls = siteSettings.socialLinks
    .map((item) => item.url.trim())
    .filter((url) => url.length > 0);

  const organizationSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: siteSettings.brandName,
    url: homeUrl,
    logo: `${SITE_URL}${BRAND_LOGO_PATH}`,
    email: siteSettings.contact.email || 'Googlylabs.business@gmail.com',
    slogan: siteSettings.tagline,
    description: dict.seo.appDescription,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: siteSettings.contact.email || 'Googlylabs.business@gmail.com',
        availableLanguage: LOCALE_CONFIGS.map((loc) => loc.htmlLang),
      },
    ],
  };

  if (activeSocialUrls.length > 0) {
    organizationSchema.sameAs = activeSocialUrls;
  }

  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${canonicalUrl}#website`,
    name: siteSettings.brandName,
    url: canonicalUrl,
    inLanguage: config.htmlLang,
    description: dict.seo.description,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };

  const softwareAppSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${siteSettings.brandName} Web & AI Studio`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'All',
    inLanguage: config.htmlLang,
    url: canonicalUrl,
    description: dict.seo.appDescription,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    offers: {
      '@type': 'Offer',
      price: '6999',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `${canonicalUrl}#pricing`,
    },
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: config.htmlLang,
    mainEntity: dict.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbItems =
    locale === 'en'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: dict.seo.breadcrumbHome,
            item: homeUrl,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: dict.seo.breadcrumbHome,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: dict.seo.breadcrumbLocale,
            item: canonicalUrl,
          },
        ];

  const breadcrumbSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  return [
    organizationSchema,
    websiteSchema,
    softwareAppSchema,
    faqSchema,
    breadcrumbSchema,
  ];
}

export function buildSeoHeadTagsHtml(locale: LocaleCode, dict: LocaleDictionary): string {
  const config = getLocaleConfig(locale);
  const canonicalUrl = getAbsoluteLocaleUrl(locale);
  const defaultUrl = getAbsoluteLocaleUrl('en');
  const ogImageUrl = `${SITE_URL}${OG_IMAGE_PATH}`;
  const schemas = buildJsonLdSchemas(locale, dict);

  const lines: string[] = [
    `<title>${escapeHtmlText(dict.seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(dict.seo.description)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  ];

  for (const loc of LOCALE_CONFIGS) {
    lines.push(
      `<link rel="alternate" hreflang="${escapeHtmlAttr(loc.hreflang)}" href="${escapeHtmlAttr(getAbsoluteLocaleUrl(loc.code))}" />`,
    );
  }
  lines.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(defaultUrl)}" />`);

  if (config.fontHref) {
    lines.push(
      `<link rel="stylesheet" href="${escapeHtmlAttr(config.fontHref)}" data-seo-font="true" />`,
    );
  }

  lines.push(
    `<meta property="og:title" content="${escapeHtmlAttr(dict.seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(dict.seo.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="${escapeHtmlAttr(siteSettings.brandName)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(config.ogLocale)}" />`,
  );

  for (const loc of LOCALE_CONFIGS) {
    if (loc.code !== locale) {
      lines.push(
        `<meta property="og:locale:alternate" content="${escapeHtmlAttr(loc.ogLocale)}" />`,
      );
    }
  }

  lines.push(
    `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(dict.seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(dict.seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(dict.seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(dict.seo.ogImageAlt)}" />`,
  );

  for (const schema of schemas) {
    lines.push(
      `<script type="application/ld+json" data-seo-ld="true">${safeJsonLdStringify(schema)}</script>`,
    );
  }

  return lines.join('\n    ');
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function syncClientDocumentSeo(locale: LocaleCode, dict: LocaleDictionary): void {
  if (typeof document === 'undefined') return;

  const config = getLocaleConfig(locale);
  const canonicalUrl = getAbsoluteLocaleUrl(locale);
  const defaultUrl = getAbsoluteLocaleUrl('en');
  const ogImageUrl = `${SITE_URL}${OG_IMAGE_PATH}`;

  document.documentElement.lang = config.htmlLang;
  document.documentElement.dir = config.dir;
  document.documentElement.style.fontFamily = config.fontFamilyCss || '';

  document.title = dict.seo.title;

  upsertMetaTag('name', 'description', dict.seo.description);
  upsertMetaTag('property', 'og:title', dict.seo.title);
  upsertMetaTag('property', 'og:description', dict.seo.description);
  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:site_name', siteSettings.brandName);
  upsertMetaTag('property', 'og:locale', config.ogLocale);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  upsertMetaTag('property', 'og:image:width', String(OG_IMAGE_WIDTH));
  upsertMetaTag('property', 'og:image:height', String(OG_IMAGE_HEIGHT));
  upsertMetaTag('property', 'og:image:alt', dict.seo.ogImageAlt);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', dict.seo.title);
  upsertMetaTag('name', 'twitter:description', dict.seo.description);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);
  upsertMetaTag('name', 'twitter:image:alt', dict.seo.ogImageAlt);

  let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = canonicalUrl;

  // Replace alternate hreflang links cleanly
  document.head
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((node) => node.remove());

  for (const loc of LOCALE_CONFIGS) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = loc.hreflang;
    link.href = getAbsoluteLocaleUrl(loc.code);
    document.head.appendChild(link);
  }

  const xDefaultLink = document.createElement('link');
  xDefaultLink.rel = 'alternate';
  xDefaultLink.hreflang = 'x-default';
  xDefaultLink.href = defaultUrl;
  document.head.appendChild(xDefaultLink);

  // Sync og:locale:alternate
  document.head
    .querySelectorAll('meta[property="og:locale:alternate"]')
    .forEach((node) => node.remove());
  for (const loc of LOCALE_CONFIGS) {
    if (loc.code !== locale) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:locale:alternate');
      meta.setAttribute('content', loc.ogLocale);
      document.head.appendChild(meta);
    }
  }

  // Conditional script-specific Google Font link
  document.head.querySelectorAll('link[data-seo-font="true"]').forEach((node) => node.remove());
  if (config.fontHref) {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = config.fontHref;
    fontLink.setAttribute('data-seo-font', 'true');
    document.head.appendChild(fontLink);
  }

  // Replace JSON-LD scripts
  document.head.querySelectorAll('script[data-seo-ld="true"]').forEach((node) => node.remove());
  for (const schema of buildJsonLdSchemas(locale, dict)) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-ld', 'true');
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}

export function buildSitemapXml(lastmodDate: string): string {
  const defaultUrl = getAbsoluteLocaleUrl('en');
  const alternateLinksXml = [
    ...LOCALE_CONFIGS.map(
      (loc) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeHtmlAttr(loc.hreflang)}" href="${escapeHtmlAttr(getAbsoluteLocaleUrl(loc.code))}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(defaultUrl)}" />`,
  ].join('\n');

  const urlEntries = LOCALE_CONFIGS.map((loc) => {
    const locUrl = getAbsoluteLocaleUrl(loc.code);
    const priority = loc.code === 'en' ? '1.0' : '0.9';
    return [
      '  <url>',
      `    <loc>${escapeHtmlText(locUrl)}</loc>`,
      `    <lastmod>${escapeHtmlText(lastmodDate)}</lastmod>`,
      '    <changefreq>weekly</changefreq>',
      `    <priority>${priority}</priority>`,
      alternateLinksXml,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlEntries,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}
