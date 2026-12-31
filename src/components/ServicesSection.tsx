import {
  Palette,
  Code2,
  Building2,
  ShoppingBag,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (websiteType: string) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Palette> = {
  'website-design': Palette,
  'website-development': Code2,
  'business-websites': Building2,
  'ecommerce-websites': ShoppingBag,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-[#11131B] border-b border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#A78BFA] mb-3">Services</p>
            <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F5FA]">
              What We Create
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#A1A1B5]">
              Four core capabilities structured to take your business from an initial concept to a fast, responsive website built to grow with you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];

            return (
              <article
                key={service.id}
                className="group relative rounded-2xl bg-[#171922] border border-white/[0.08] p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#815CFF]/55 hover:shadow-[0_24px_60px_-28px_rgba(129,92,255,0.32)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#11131B] border border-white/[0.08] flex items-center justify-center text-[#A78BFA] group-hover:text-[#F5F5FA] group-hover:bg-[#815CFF] group-hover:border-[#815CFF] transition-colors duration-200">
                      <Icon size={21} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[13px] text-[#A1A1B5] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-[24px] font-semibold tracking-[-0.02em] text-[#F5F5FA]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#A1A1B5]">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#D8D8E6]">
                    {service.highlights.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-3">
                        <span>{item}</span>
                        {idx < service.highlights.length - 1 && (
                          <span aria-hidden="true" className="text-[#815CFF]/70">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.websiteTypeLabel)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#F5F5FA] border-b border-white/[0.18] pb-1 group-hover:border-[#815CFF] transition-colors cursor-pointer"
                  >
                    <span>Discuss {service.title.toLowerCase()}</span>
                    <ArrowUpRight size={15} className="text-[#A78BFA]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
