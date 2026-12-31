import { useState } from 'react';
import { ArrowRight, ArrowDownRight, Box } from 'lucide-react';
import { HERO_3D_IMAGE } from '../data/studioData';

interface HeroProps {
  onExploreWork: () => void;
  onStartProject: () => void;
}

export function Hero({ onExploreWork, onStartProject }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#08090D] border-b border-white/[0.06]"
    >
      {/* Subtle atmospheric ambient purple lighting */}
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full opacity-[0.18] blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, #815CFF 0%, rgba(167,139,250,0.35) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-160px] left-[-12%] w-[520px] h-[520px] rounded-full opacity-[0.11] blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #A78BFA 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Copy column */}
          <div className="lg:col-span-6 animate-fade-up">
            <p className="text-[13px] font-medium text-[#A78BFA] mb-5">
              Your vision. Our creation.
            </p>

            <h1 className="font-display font-bold text-[#F5F5FA] tracking-[-0.025em] leading-[1.06] text-[clamp(2.2rem,3.9vw,3.45rem)] max-w-[16ch]">
              WE BUILD DIGITAL EXPERIENCES THAT MOVE BUSINESSES FORWARD.
            </h1>

            <p className="mt-6 text-[16px] leading-[1.7] text-[#A1A1B5] max-w-[49ch]">
              From bold ideas to powerful digital experiences, we design and develop websites that help businesses stand out, connect and grow.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#815CFF] text-[#08090D] text-[14px] font-semibold cta-glow hover:bg-[#A78BFA] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#11131B] border border-white/[0.14] text-[#F5F5FA] text-[14px] font-medium hover:border-[#815CFF]/70 hover:bg-[#171922] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Work</span>
                <ArrowDownRight size={16} className="text-[#A78BFA]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#A1A1B5]">
              <span>Web Design</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>Development</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>E-commerce</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>India &amp; Worldwide</span>
            </div>
          </div>

          {/* Abstract 3D visual column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden bg-[#11131B] border border-white/[0.1] shadow-[0_32px_80px_-24px_rgba(129,92,255,0.28)]">
              <div className="aspect-[16/10] lg:aspect-[5/4] w-full animate-hero-float">
                {!imgFailed ? (
                  <img
                    src={HERO_3D_IMAGE}
                    alt="Abstract 3D geometric sculpture of matte obsidian monoliths, smoked glass planes, and orbital rings lit with electric violet light"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-[#11131B]">
                    <Box size={40} className="text-[#815CFF] mb-4" aria-hidden="true" />
                    <p className="font-display text-[20px] font-semibold text-[#F5F5FA]">
                      AETHRIXIA
                    </p>
                    <p className="mt-1 text-[13px] text-[#A1A1B5]">
                      Your vision. Our creation.
                    </p>
                  </div>
                )}
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
