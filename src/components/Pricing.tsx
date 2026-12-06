import { ArrowRight, Check } from 'lucide-react';
import { PRICING_PACKAGES, type PricingPackage } from '../data/content';

interface PricingProps {
  onChoosePlan: (pkg: PricingPackage) => void;
}

export function Pricing({ onChoosePlan }: PricingProps) {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">
            PACKAGES &amp; PRICING
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
          >
            Transparent Starting Packages
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B] sm:text-lg">
            Affordable, clear starting rates tailored for growing businesses.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => {
            const isHighlighted = Boolean(pkg.highlighted);

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 sm:p-8 ${
                  isHighlighted
                    ? 'border-[#39E600]/40 bg-[#0A1410] text-white'
                    : 'border-slate-200 bg-white text-[#111827] hover:border-[#0A1410]/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        isHighlighted ? 'text-white' : 'text-[#111827]'
                      }`}
                    >
                      {pkg.name}
                    </h3>

                    {pkg.badge && (
                      <span className="inline-flex shrink-0 items-center rounded-full bg-[#39E600] px-3 py-1 text-xs font-bold whitespace-nowrap text-[#0A1410]">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div
                    className={`mt-6 border-b pb-6 ${
                      isHighlighted ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <p
                      className={`text-xs font-medium ${
                        isHighlighted ? 'text-[#39E600]' : 'text-[#64748B]'
                      }`}
                    >
                      Starting at
                    </p>
                    <p
                      className={`mt-1 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
                        isHighlighted ? 'text-white' : 'text-[#111827]'
                      }`}
                    >
                      {pkg.price}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                            isHighlighted
                              ? 'bg-[#39E600]/15 text-[#39E600]'
                              : 'bg-[#0A1410] text-[#39E600]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className={isHighlighted ? 'text-slate-200' : 'text-[#64748B]'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onChoosePlan(pkg)}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-150 ${
                      isHighlighted
                        ? 'bg-[#39E600] text-[#0A1410] hover:bg-[#4df218]'
                        : 'bg-[#0A1410] text-white hover:bg-[#14261f]'
                    }`}
                  >
                    <span>Choose Plan</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-[#64748B] sm:text-sm">
          Note: Domain &amp; hosting charges are separate. Final pricing may vary based on custom
          features.
        </p>
      </div>
    </section>
  );
}
