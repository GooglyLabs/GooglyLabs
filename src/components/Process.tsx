import { useState } from 'react';
import { PROCESS_STEPS } from '../data/content';

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" aria-labelledby="process-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">OUR PROCESS</p>
            <h2
              id="process-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              From Idea to Launch.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64748B] sm:text-base">
            A transparent four-stage workflow designed to move your website from initial brief to
            dependable launch.
          </p>
        </div>

        {/* Interactive 4-Step Timeline */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#111827] bg-[#111827] text-white'
                    : 'border-slate-200 bg-[#F8FAFC] text-[#111827] hover:border-[#111827]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-2xl font-semibold tabular-nums ${
                        isActive ? 'text-[#39E600]' : 'text-[#111827]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-8 rounded-full transition-colors ${
                        isActive ? 'bg-[#39E600]' : 'bg-slate-300 group-hover:bg-[#111827]/40'
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight">{item.title}</h3>

                  <p
                    className={`mt-2 text-sm font-medium ${
                      isActive ? 'text-slate-200' : 'text-[#111827]/85'
                    }`}
                  >
                    {item.description}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
