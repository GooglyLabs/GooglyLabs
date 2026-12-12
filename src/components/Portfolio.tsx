import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, LayoutGrid, X } from 'lucide-react';
import {
  DEMO_PROJECTS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from '../data/content';
import type { LocaleDictionary, LocalizedProjectItem } from '../locales/types';
import { ResilientImage } from './ResilientImage';

interface PortfolioProps {
  copy: LocaleDictionary['portfolio'];
  onSelectConcept: (project: LocalizedProjectItem) => void;
}

const IMAGE_URL_MAP = new Map(DEMO_PROJECTS.map((p) => [p.id, p.imageUrl]));

export function Portfolio({ copy, onSelectConcept }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<LocalizedProjectItem | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? copy.items
      : copy.items.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section id="work" aria-labelledby="work-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#15803D]">{copy.kicker}</p>
            <h2
              id="work-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl [text-wrap:balance]"
            >
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={copy.kicker}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-1.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const label =
                category === 'All' ? copy.allLabel : copy.categories[category] || category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                    isSelected
                      ? 'bg-[#0A1410] text-[#39E600]'
                      : 'text-[#64748B] hover:text-[#111827]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const imageUrl = IMAGE_URL_MAP.get(project.id) || '';
            return (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#0A1410]/35"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC]">
                  <ResilientImage
                    src={imageUrl}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackTitle={project.title}
                    fallbackIcon={<LayoutGrid className="h-6 w-6" />}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
                      <span className="font-semibold text-[#15803D]">{project.conceptLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#111827] transition-colors group-hover:text-[#15803D]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs text-[#64748B]">{project.focusArea}</span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(project);
                      }}
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-[#111827] transition-colors group-hover:text-[#15803D]"
                    >
                      <span>{copy.viewConcept}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1410]/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#39E600]/25 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dark Green Header + Preview Image */}
            <div className="relative bg-[#0A1410]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src={IMAGE_URL_MAP.get(activeProject.id) || ''}
                  alt={activeProject.imageAlt}
                  className="h-full w-full object-cover"
                  darkSurface
                  fallbackTitle={activeProject.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1410]/80 via-transparent to-black/25"
                />
              </div>

              {/* Category Badge & Close Button */}
              <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1410]/90 px-3.5 py-1.5 text-xs font-semibold text-[#39E600] ring-1 ring-[#39E600]/40 backdrop-blur-sm">
                  {activeProject.categoryLabel}
                </span>

                <button
                  type="button"
                  aria-label={copy.backToConcepts}
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A1410]/90 text-white ring-1 ring-white/20 transition-colors hover:bg-[#0A1410] hover:text-[#39E600]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
                <span className="font-semibold text-[#15803D]">{activeProject.conceptLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.focusArea}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#111827]"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {activeProject.detailedOverview}
              </p>

              {/* Key Features Built */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h4 className="text-sm font-semibold text-[#111827]">{copy.featuresLabel}</h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#64748B]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#0A1410] text-[#39E600]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal Business Use-Case */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="text-xs font-semibold text-[#111827]">{copy.idealUseCaseLabel}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#64748B]">
                  {activeProject.idealUseCase}
                </p>
              </div>

              {/* Primary Select & Inquire CTA */}
              <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-[#64748B] transition-colors hover:border-slate-300 hover:text-[#111827]"
                >
                  {copy.backToConcepts}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const selected = activeProject;
                    setActiveProject(null);
                    onSelectConcept(selected);
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#39E600] px-5 py-2.5 text-sm font-semibold text-[#0A1410] transition-colors hover:bg-[#4df218]"
                >
                  <span>{copy.selectAndInquire}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
