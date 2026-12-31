import { PROCESS_STEPS } from '../data/studioData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#08090D] border-b border-white/[0.06] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="max-w-[640px] mb-16">
          <p className="text-[13px] font-medium text-[#A78BFA] mb-3">Our process</p>
          <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F5FA]">
            From first conversation to launch.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#A1A1B5]">
            A focused four-stage workflow designed to keep decisions clear and delivery dependable. Project completion time depends on the scope and complexity of the work.
          </p>
        </div>

        {/* Horizontal timeline on desktop, vertical timeline on mobile */}
        <div className="relative">
          {/* Desktop horizontal line */}
          <div
            className="hidden lg:block absolute top-[21px] left-6 right-6 h-px bg-gradient-to-r from-[#815CFF] via-white/[0.16] to-white/[0.08]"
            aria-hidden="true"
          />
          {/* Mobile vertical line */}
          <div
            className="lg:hidden absolute top-5 bottom-5 left-[19px] w-px bg-gradient-to-b from-[#815CFF] via-white/[0.16] to-white/[0.08]"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-7">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="relative pl-14 lg:pl-0 flex flex-col"
              >
                <div className="absolute left-0 top-0 lg:static w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-[#171922] border border-[#815CFF]/65 flex items-center justify-center font-mono text-[13px] font-medium text-[#F5F5FA] tabular-nums shadow-[0_0_24px_-8px_rgba(129,92,255,0.65)]">
                  {step.number}
                </div>

                <h3 className="lg:mt-7 font-display text-[22px] font-semibold text-[#F5F5FA]">
                  <span className="text-[#A78BFA] font-mono text-[14px] mr-2 tabular-nums">
                    {step.number} —
                  </span>
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#A1A1B5] max-w-[30ch]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
