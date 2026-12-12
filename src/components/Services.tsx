import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Layers,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { SERVICES } from '../data/content';
import type { LocaleDictionary, LocalizedServiceItem } from '../locales/types';

interface ServicesProps {
  copy: LocaleDictionary['services'];
  onSelectService: (canonicalServiceTitle: string) => void;
}

const SERVICE_ICON_MAP = new Map(SERVICES.map((s) => [s.id, s.iconName]));
const CANONICAL_TITLE_MAP = new Map(SERVICES.map((s) => [s.id, s.title]));

function ServiceIcon({ serviceId }: { serviceId: string }) {
  const name = SERVICE_ICON_MAP.get(serviceId) || 'Building2';
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (name) {
    case 'Building2':
      return <Building2 {...props} />;
    case 'ShoppingBag':
      return <ShoppingBag {...props} />;
    case 'Rocket':
      return <Rocket {...props} />;
    case 'RefreshCw':
      return <RefreshCw {...props} />;
    case 'Layers':
      return <Layers {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
  }
}

export function Services({ copy, onSelectService }: ServicesProps) {
  const [activeService, setActiveService] = useState<LocalizedServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeService]);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">{copy.kicker}</p>
            <h2
              id="services-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              {copy.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64748B] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#111827]/25"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827] text-[#39E600] transition-transform duration-200 group-hover:scale-105">
                  <ServiceIcon serviceId={service.id} />
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#111827]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#111827] transition-colors group-hover:text-[#15803D]"
                >
                  <span>{copy.learnMore}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#39E600]">
                  <ServiceIcon serviceId={activeService.id} />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#64748B]">{copy.scopeLabel}</p>
                  <h3
                    id="service-modal-title"
                    className="text-xl font-bold tracking-tight text-[#111827]"
                  >
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label={copy.closeLabel}
                onClick={() => setActiveService(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#64748B] transition-colors hover:border-[#111827] hover:text-[#111827]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
              {activeService.shortDescription}
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h4 className="text-sm font-semibold text-[#111827]">{copy.deliverablesLabel}</h4>
              <ul className="mt-3 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#111827] text-[#39E600]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl bg-[#F8FAFC] p-4">
              <p className="text-xs font-semibold text-[#111827]">{copy.idealFitLabel}</p>
              <p className="mt-1 text-sm text-[#64748B]">{activeService.idealFor}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="min-h-[42px] rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-[#64748B] transition-colors hover:border-slate-300 hover:text-[#111827]"
              >
                {copy.closeLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const canonical = CANONICAL_TITLE_MAP.get(activeService.id) || activeService.title;
                  setActiveService(null);
                  onSelectService(canonical);
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#39E600] px-5 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#4df218]"
              >
                <span>{copy.inquireCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
