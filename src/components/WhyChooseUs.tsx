import { Code2, Compass, LifeBuoy, MonitorSmartphone } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/content';
import type { LocaleDictionary } from '../locales/types';

interface WhyChooseUsProps {
  copy: LocaleDictionary['whyUs'];
}

const ADVANTAGE_ICON_MAP = new Map(WHY_CHOOSE_US.map((item) => [item.id, item.iconName]));

function AdvantageIcon({ id }: { id: string }) {
  const name = ADVANTAGE_ICON_MAP.get(id) || 'Code2';
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (name) {
    case 'MonitorSmartphone':
      return <MonitorSmartphone {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'Code2':
      return <Code2 {...props} />;
    case 'LifeBuoy':
      return <LifeBuoy {...props} />;
  }
}

export function WhyChooseUs({ copy }: WhyChooseUsProps) {
  return (
    <section aria-labelledby="why-heading" className="bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">{copy.kicker}</p>
          <h2
            id="why-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#111827]/25"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-[#39E600]">
                <AdvantageIcon id={item.id} />
              </div>

              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#111827]">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
