import { useState } from 'react';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { CONCEPT_PROJECTS, type ConceptProject } from '../data/studioData';

interface PortfolioSectionProps {
  onOpenProject: (project: ConceptProject) => void;
}

export function PortfolioSection({ onOpenProject }: PortfolioSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="portfolio"
      className="bg-[#08090D] border-b border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[13px] font-medium text-[#A78BFA] mb-3">Portfolio</p>
            <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F5FA]">
              Selected Creations
            </h2>
          </div>
          <p className="text-[14px] leading-[1.65] text-[#A1A1B5] max-w-[46ch]">
            All entries below are <span className="text-[#F5F5FA] font-medium">demonstration concept projects</span> created to showcase visual direction and interface craft—not commissioned client work.
          </p>
        </div>

        <div className="space-y-8">
          {CONCEPT_PROJECTS.map((project, idx) => {
            const reverseLayout = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#171922] border border-white/[0.08] hover:border-[#815CFF]/55 transition-colors duration-200 items-stretch"
              >
                {/* Large preview media */}
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className={`relative block lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#11131B] text-left cursor-pointer ${
                    reverseLayout ? 'lg:order-2' : 'lg:order-1'
                  }`}
                  aria-label={`View concept project ${project.name}`}
                >
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-[#11131B]">
                      <Monitor size={30} className="text-[#815CFF] mb-3" aria-hidden="true" />
                      <p className="font-display text-[22px] font-semibold text-[#F5F5FA]">
                        {project.name}
                      </p>
                      <p className="mt-1 text-[13px] text-[#A1A1B5]">{project.industry}</p>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/60 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </button>

                {/* Project details */}
                <div
                  className={`lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between ${
                    reverseLayout ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#A1A1B5]">
                      <span className="text-[#A78BFA] font-medium">Concept Project</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span>{project.industry}</span>
                    </div>

                    <h3 className="mt-4 font-display text-[32px] font-bold tracking-[0.04em] text-[#F5F5FA] leading-none">
                      {project.name}
                    </h3>

                    <p className="mt-4 text-[15px] font-medium text-[#E5E5F0] leading-[1.5]">
                      {project.headline}
                    </p>

                    <p className="mt-3 text-[14px] leading-[1.65] text-[#A1A1B5]">
                      {project.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap gap-x-3 gap-y-2 text-[12.5px] text-[#D2D2E2]">
                      {project.highlights.map((item, i) => (
                        <span key={item} className="inline-flex items-center gap-3">
                          <span>{item}</span>
                          {i < project.highlights.length - 1 && (
                            <span aria-hidden="true" className="text-white/25">/</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#11131B] border border-white/[0.14] text-[#F5F5FA] text-[13px] font-semibold hover:bg-[#815CFF] hover:text-[#08090D] hover:border-[#815CFF] transition-all duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
