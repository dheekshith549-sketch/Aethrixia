import { ArrowRight } from 'lucide-react';
import { TARGET_AUDIENCES } from '../data/studioData';

interface AboutSectionProps {
  onStartProject: () => void;
}

export function AboutSection({ onStartProject }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#11131B] border-b border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#A78BFA] mb-3">About AETHRIXIA</p>
            <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F5FA] max-w-[19ch]">
              Ideas Deserve Exceptional Digital Experiences.
            </h2>

            <p className="mt-6 text-[16px] leading-[1.75] text-[#C5C5D6] max-w-[58ch]">
              AETHRIXIA is a digital web design and development brand focused on transforming ideas into meaningful online experiences. We combine creative thinking, modern technology and thoughtful design to create websites that make businesses stand out.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#171922] border border-white/[0.14] text-[#F5F5FA] text-[13.5px] font-semibold hover:border-[#815CFF] hover:bg-[#1E212E] transition-colors cursor-pointer"
              >
                <span>Start a conversation</span>
                <ArrowRight size={15} className="text-[#A78BFA]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#171922] border border-white/[0.08] p-8">
            <h3 className="font-display text-[19px] font-semibold text-[#F5F5FA]">
              Who we build for
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#A1A1B5]">
              Thoughtful web platforms shaped around the practical needs of growing brands across sectors.
            </p>

            <ul className="mt-6 divide-y divide-white/[0.07] border-t border-white/[0.07]">
              {TARGET_AUDIENCES.map((audience) => (
                <li
                  key={audience}
                  className="py-3 text-[14px] text-[#E0E0EE] flex items-center justify-between"
                >
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
