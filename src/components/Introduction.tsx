import type { LocaleDictionary } from '../locales/types';

interface IntroductionProps {
  copy: LocaleDictionary['intro'];
}

export function Introduction({ copy }: IntroductionProps) {
  return (
    <section aria-labelledby="intro-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">
              {copy.kicker}
            </p>
            <h2
              id="intro-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              {copy.heading}
            </h2>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-base leading-relaxed text-[#64748B] sm:text-lg">
              {copy.paragraph1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              {copy.paragraph2}
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-slate-200 pt-10 md:grid-cols-3">
          {copy.pillars.map((pillar) => (
            <div key={pillar.title}>
              <h3 className="text-base font-semibold text-[#111827]">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
