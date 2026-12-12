import { ArrowUpRight, Mail } from 'lucide-react';
import { LOCALE_CONFIGS, type LocaleCode } from '../config/seoConfig';
import { buildMailtoUrl, siteSettings } from '../config/siteSettings';
import { SERVICES } from '../data/content';
import type { LocaleDictionary } from '../locales/types';

interface FooterProps {
  locale: LocaleCode;
  navCopy: LocaleDictionary['nav'];
  servicesCopy: LocaleDictionary['services'];
  copy: LocaleDictionary['footer'];
  onSelectService?: (canonicalServiceName: string) => void;
  onLocaleChange: (nextLocale: LocaleCode) => void;
}

const CANONICAL_SERVICE_BY_ID = new Map(SERVICES.map((s) => [s.id, s.title]));

export function Footer({
  locale,
  navCopy,
  servicesCopy,
  copy,
  onSelectService,
  onLocaleChange,
}: FooterProps) {
  const activeSocials = siteSettings.socialLinks.filter((item) => item.url.trim().length > 0);

  const quickLinks = [
    { label: navCopy.home, href: '#home' },
    { label: navCopy.services, href: '#services' },
    { label: navCopy.work, href: '#work' },
    { label: navCopy.pricing, href: '#pricing' },
    { label: navCopy.faq, href: '#faq' },
    { label: navCopy.about, href: '#about' },
    { label: navCopy.contact, href: '#contact' },
  ];

  const footerServices = servicesCopy.items.slice(0, 4).map((svc) => ({
    label: svc.title,
    match: CANONICAL_SERVICE_BY_ID.get(svc.id) || svc.title,
  }));

  const handleAnchor = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#111827] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleAnchor('#home');
              }}
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                <img
                  src="/assets/aistudio/IMG-20261204-WA0001_00153a3c.jpg"
                  alt="GooglyLabs logo"
                  className="h-full w-full origin-[50%_40%] scale-[3.1] object-cover"
                />
              </span>
              <span>{siteSettings.brandName}</span>
            </a>

            <p className="mt-3 text-base font-medium text-[#39E600]">{copy.tagline}</p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">{copy.summary}</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">
              {copy.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchor(item.href);
                    }}
                    className="text-sm text-slate-300 transition-colors hover:text-[#39E600]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">
              {copy.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.match}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onSelectService) {
                        onSelectService(service.match);
                      } else {
                        handleAnchor('#services');
                      }
                    }}
                    className="text-sm text-slate-300 transition-colors hover:text-[#39E600]"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Email */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">
              {copy.connectTitle}
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={
                  buildMailtoUrl('Project Inquiry - GooglyLabs') ||
                  'mailto:Googlylabs.business@gmail.com?subject=Project%20Inquiry%20-%20GooglyLabs'
                }
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-sm break-all text-slate-300 transition-colors hover:text-[#39E600]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#39E600]" aria-hidden="true" />
                <span>{siteSettings.contact.email || 'Googlylabs.business@gmail.com'}</span>
              </a>

              {activeSocials.length > 0 ? (
                <ul className="space-y-2.5 pt-1">
                  {activeSocials.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-[#39E600]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="pt-1">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchor('#contact');
                    }}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#39E600] transition-colors hover:text-[#4df218]"
                  >
                    <span>{copy.startInquiry}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Crawlable Multilingual Internal Links Strip */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">
            {copy.languagesTitle}
          </h3>
          <nav aria-label={copy.languagesTitle} className="mt-3 flex flex-wrap gap-2">
            {LOCALE_CONFIGS.map((loc) => {
              const isCurrent = loc.code === locale;
              return (
                <a
                  key={loc.code}
                  href={loc.path}
                  hrefLang={loc.hreflang}
                  lang={loc.htmlLang}
                  dir={loc.dir}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    onLocaleChange(loc.code);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isCurrent
                      ? 'border-[#39E600]/60 bg-[#39E600]/15 text-[#39E600]'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#39E600]/40 hover:text-white'
                  }`}
                >
                  {loc.nativeLabel}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>{copy.copyright}</p>
          <p>{copy.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
