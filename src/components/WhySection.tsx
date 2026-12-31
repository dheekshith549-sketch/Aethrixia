import {
  Sparkles,
  Smartphone,
  Gauge,
  ScanEye,
  MessageSquare,
  SlidersHorizontal,
} from 'lucide-react';
import { ADVANTAGES } from '../data/studioData';

const ICONS = [
  Sparkles,
  Smartphone,
  Gauge,
  ScanEye,
  MessageSquare,
  SlidersHorizontal,
];

export function WhySection() {
  return (
    <section
      id="why"
      className="bg-[#11131B] border-b border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#A78BFA] mb-3">Why AETHRIXIA</p>
            <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F5FA]">
              Why Choose AETHRIXIA?
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#A1A1B5]">
              Every project is approached with discipline—balancing visual polish with responsive engineering and direct communication.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div
                key={item.number}
                className="rounded-2xl bg-[#171922] border border-white/[0.08] p-7 transition-colors duration-200 hover:border-[#815CFF]/45"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#11131B] border border-white/[0.08] flex items-center justify-center text-[#A78BFA]">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[12px] text-[#A1A1B5] tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[19px] font-semibold text-[#F5F5FA] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#A1A1B5]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
