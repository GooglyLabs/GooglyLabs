import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HeroCrystal3D } from './HeroCrystal3D';

interface HeroProps {
  onStartProject: () => void;
  onExploreWork: () => void;
}

export function Hero({ onStartProject, onExploreWork }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#111827] pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle Architectural Radial Green Lighting & Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 28%, rgba(57, 230, 0, 0.12), transparent 46%), radial-gradient(circle at 15% 85%, rgba(57, 230, 0, 0.06), transparent 40%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#39E600]">
              YOUR DIGITAL DEVELOPMENT PARTNER
            </p>

            <h1 className="mt-4 max-w-2xl text-[clamp(2.5rem,4.8vw,4.15rem)] leading-[1.06] font-bold tracking-tight text-white [text-wrap:balance]">
              Building Beyond <span className="text-[#39E600]">Digital.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We design and develop modern websites and digital experiences that help businesses
              establish a powerful online presence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#39E600] px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 text-[#111827] transition-all duration-150 hover:bg-[#4df218] active:scale-[0.99]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 text-white transition-colors duration-150 hover:border-[#39E600] hover:text-[#39E600]"
              >
                Explore Our Work
              </button>
            </div>

            {/* Clean unboxed discipline strip without fake stats */}
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span>Business Websites</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>E-commerce Storefronts</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>Landing Pages</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>UI/UX Systems</span>
            </div>
          </motion.div>

          {/* Right Interactive 3D Crystal Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-stretch lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[440px]">
              <HeroCrystal3D />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
