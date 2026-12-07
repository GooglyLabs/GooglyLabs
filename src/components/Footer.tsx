import { ArrowUpRight, Mail } from 'lucide-react';
import { buildMailtoUrl, siteSettings } from '../config/siteSettings';

interface FooterProps {
  onSelectService?: (serviceName: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_SERVICES = [
  { label: 'Website Development', match: 'Business Website Development' },
  { label: 'E-commerce', match: 'E-commerce Website Development' },
  { label: 'UI/UX Design', match: 'UI/UX Design' },
  { label: 'Website Redesign', match: 'Website Redesign' },
];

export function Footer({ onSelectService }: FooterProps) {
  const activeSocials = siteSettings.socialLinks.filter((item) => item.url.trim().length > 0);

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
          <div className="lg:col-span-5">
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

            <p className="mt-3 text-base font-medium text-[#39E600]">{siteSettings.tagline}</p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Website development, e-commerce storefronts, and user-focused digital design crafted
              for clarity and dependable performance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">QUICK LINKS</h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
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
            <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">SERVICES</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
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
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-slate-400">CONNECT</h3>
            <div className="mt-4 space-y-3">
              <a
                href={
                  buildMailtoUrl('Project Inquiry - GooglyLabs') ||
                  'mailto:Googlylabs.business@gmail.com?subject=Project%20Inquiry%20-%20GooglyLabs'
                }
                className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-[#39E600] break-all"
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
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                    <span>Start an Inquiry</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {siteSettings.copyrightYear} {siteSettings.brandName}. All Rights Reserved.
          </p>
          <p>{siteSettings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
