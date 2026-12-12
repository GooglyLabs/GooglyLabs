import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { LOCALE_CONFIGS, getLocaleConfig, type LocaleCode } from '../config/seoConfig';
import { siteSettings } from '../config/siteSettings';
import type { LocaleDictionary } from '../locales/types';

interface NavbarProps {
  locale: LocaleCode;
  navCopy: LocaleDictionary['nav'];
  onNavigate?: (sectionId: string) => void;
  onLocaleChange: (nextLocale: LocaleCode) => void;
}

const SECTION_ANCHORS = [
  { key: 'home', href: '#home' },
  { key: 'services', href: '#services' },
  { key: 'work', href: '#work' },
  { key: 'process', href: '#process' },
  { key: 'pricing', href: '#pricing' },
  { key: 'faq', href: '#faq' },
  { key: 'about', href: '#about' },
  { key: 'contact', href: '#contact' },
] as const;

export function Navbar({ locale, navCopy, onNavigate, onLocaleChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('#home');
  const langDropdownRef = useRef<HTMLDivElement | null>(null);

  const currentLocale = getLocaleConfig(locale);

  useEffect(() => {
    const sectionIds = SECTION_ANCHORS.map((link) => link.href.replace('#', ''));

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      let current = '#home';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setLangMenuOpen(false);
    setActiveHash(href);
    const id = href.replace('#', '');
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
            <img
              src="/assets/aistudio/IMG-20261204-WA0001_00153a3c.jpg"
              alt="GooglyLabs logo"
              className="h-full w-full origin-[50%_40%] scale-[3.1] object-cover"
            />
          </span>
          <span className="text-2xl leading-none font-bold tracking-tight sm:text-[1.65rem]">
            {siteSettings.brandName}
          </span>
        </a>

        {/* Zone 2: Clean Text Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {SECTION_ANCHORS.map((item) => {
            const isActive = activeHash === item.href;
            const label = navCopy[item.key];
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative shrink-0 py-1 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 xl:text-sm ${
                  isActive ? 'text-[#39E600]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-[#39E600]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* Crawlable Language Dropdown */}
          <div ref={langDropdownRef} className="relative">
            <button
              type="button"
              aria-label={`${navCopy.languageLabel}: ${currentLocale.nativeLabel}`}
              aria-haspopup="true"
              aria-expanded={langMenuOpen}
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap text-slate-200 transition-colors hover:border-[#39E600] hover:text-[#39E600]"
            >
              <Globe className="h-3.5 w-3.5 text-[#39E600]" aria-hidden="true" />
              <span>{currentLocale.shortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`absolute end-0 top-full z-50 mt-2 w-56 rounded-xl border border-white/15 bg-[#0A1410] p-1.5 shadow-2xl ${
                langMenuOpen ? 'block' : 'hidden'
              }`}
              role="region"
              aria-label={navCopy.languageLabel}
            >
              <ul className="max-h-80 space-y-0.5 overflow-y-auto">
                {LOCALE_CONFIGS.map((loc) => {
                  const isCurrent = loc.code === locale;
                  return (
                    <li key={loc.code}>
                      <a
                        href={loc.path}
                        hrefLang={loc.hreflang}
                        lang={loc.htmlLang}
                        dir={loc.dir}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          setLangMenuOpen(false);
                          setMobileOpen(false);
                          onLocaleChange(loc.code);
                        }}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                          isCurrent
                            ? 'bg-[#39E600]/15 text-[#39E600]'
                            : 'text-slate-200 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span>{loc.nativeLabel}</span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {loc.shortLabel}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#contact');
            }}
            className="hidden min-h-[40px] shrink-0 items-center justify-center rounded-lg bg-[#39E600] px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#111827] transition-all duration-150 hover:bg-[#4df218] sm:inline-flex"
          >
            {navCopy.letsTalk}
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? navCopy.closeMenu : navCopy.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#39E600] hover:text-[#39E600] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#111827] px-4 pt-3 pb-6 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {SECTION_ANCHORS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-[#39E600]'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {navCopy[item.key]}
                </a>
              );
            })}

            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="px-3 text-xs font-semibold tracking-wider text-slate-400">
                {navCopy.languageLabel}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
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
                        setMobileOpen(false);
                        onLocaleChange(loc.code);
                      }}
                      className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#39E600]/15 text-[#39E600]'
                          : 'bg-white/5 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {loc.nativeLabel}
                    </a>
                  );
                })}
              </div>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="mt-4 flex min-h-[44px] items-center justify-center rounded-lg bg-[#39E600] px-4 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#4df218]"
            >
              {navCopy.letsTalk}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
