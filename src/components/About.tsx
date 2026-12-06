import { ArrowRight, Code2 } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface AboutProps {
  onContactClick: () => void;
}

export function About({ onContactClick }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Studio Visual */}
          <div className="flex items-stretch lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] lg:aspect-auto lg:min-h-[400px]">
              <ResilientImage
                src="/src/assets/images/about_studio_visual_1796292084111.jpg"
                alt="Minimalist digital product design workspace with laptop and architectural lighting"
                className="h-full w-full object-cover"
                fallbackTitle="GooglyLabs Studio"
                fallbackIcon={<Code2 className="h-6 w-6" />}
              />
            </div>
          </div>

          {/* Narrative Content */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">ABOUT US</p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              We Build More Than Websites.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#111827] sm:text-lg">
              GooglyLabs is a digital development brand focused on creating modern, functional and
              user-friendly websites. Our goal is to turn business ideas into meaningful digital
              experiences.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              We combine clean visual hierarchy, accessible interface design, and disciplined
              frontend engineering so businesses can launch digital platforms they feel proud to
              share with their customers.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#111827]">Intentional Craft</h3>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Thoughtful typography, balanced spacing, and purposeful user flows without visual
                  clutter.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#111827]">Direct Collaboration</h3>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Clear scope, honest timelines, and structured communication from discovery to
                  launch.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4 text-[#39E600]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
