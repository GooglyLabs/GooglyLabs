import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LocaleDictionary } from '../locales/types';

interface FaqProps {
  copy: LocaleDictionary['faq'];
}

export function Faq({ copy }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-20 lg:py-28 border-t border-slate-100"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">
              {copy.kicker}
            </p>
            <h2
              id="faq-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              {copy.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {copy.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-answer-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#111827] bg-[#F8FAFC]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-semibold text-[#111827] sm:px-6 sm:py-5"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isOpen
                            ? 'bg-[#111827] text-[#39E600]'
                            : 'bg-slate-100 text-[#64748B]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    className={`px-5 pb-5 text-sm leading-relaxed text-[#64748B] sm:px-6 ${
                      isOpen ? 'block' : 'hidden'
                    }`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
