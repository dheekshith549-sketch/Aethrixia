import { useState } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';
import { CONTACT_INFO, WEBSITE_TYPE_OPTIONS } from '../data/studioData';

interface ContactSectionProps {
  selectedWebsiteType: string;
  onWebsiteTypeChange: (value: string) => void;
}

export function ContactSection({
  selectedWebsiteType,
  onWebsiteTypeChange,
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback silently when clipboard API is unavailable
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((curr) => (curr === field ? null : curr));
    }, 1800);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `AETHRIXIA Project Inquiry — ${selectedWebsiteType}`
  )}`;
  const whatsappHref = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hi AETHRIXIA, I'm interested in a ${selectedWebsiteType}.`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#08090D] py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -bottom-44 right-[-10%] w-[520px] h-[520px] rounded-full opacity-[0.12] blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #815CFF 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial lead */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#A78BFA] mb-3">Contact</p>
            <h2 className="font-display text-[clamp(1.95rem,3.1vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#F5F5FA]">
              Have an Idea? Let&apos;s Create Something Exceptional.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#A1A1B5]">
              Reach out directly by email, phone, or WhatsApp to discuss your website. Project completion time depends on the scope and complexity of the work.
            </p>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center gap-3 text-[14px] text-[#E0E0EE]">
              <MapPin size={17} className="text-[#A78BFA] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.location}</span>
            </div>
          </div>

          {/* Right direct contact options */}
          <div className="lg:col-span-7 space-y-5">
            {/* Optional topic picker to pre-fill email/WhatsApp subject */}
            <div className="rounded-2xl bg-[#11131B] border border-white/[0.08] p-5 sm:p-6">
              <p className="text-[12.5px] font-medium text-[#A1A1B5] mb-3">
                What are you looking to build?
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Select website type">
                {WEBSITE_TYPE_OPTIONS.map((option) => {
                  const isActive = selectedWebsiteType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onWebsiteTypeChange(option)}
                      className={`px-3.5 py-2 rounded-lg text-[13px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#815CFF] text-[#08090D] border-[#815CFF]'
                          : 'bg-[#171922] text-[#A1A1B5] border-white/[0.08] hover:text-[#F5F5FA] hover:border-white/[0.2]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Email card */}
              <div className="rounded-2xl bg-[#171922] border border-white/[0.08] hover:border-[#815CFF]/50 transition-colors p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#11131B] border border-white/[0.08] flex items-center justify-center text-[#A78BFA]">
                      <Mail size={19} aria-hidden="true" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', CONTACT_INFO.email)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12px] text-[#A1A1B5] hover:text-[#F5F5FA] hover:bg-[#11131B] transition-colors cursor-pointer"
                      aria-label="Copy email address"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check size={13} className="text-[#A78BFA]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-5 text-[12.5px] text-[#A1A1B5]">Email</p>
                  <p className="mt-1 font-display text-[17px] font-semibold text-[#F5F5FA] break-all">
                    {CONTACT_INFO.email}
                  </p>
                </div>

                <a
                  href={mailtoHref}
                  className="mt-6 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#815CFF] text-[#08090D] text-[13.5px] font-semibold cta-glow hover:bg-[#A78BFA] transition-all duration-150 whitespace-nowrap"
                >
                  <span>Send an Email</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              {/* Phone card */}
              <div className="rounded-2xl bg-[#171922] border border-white/[0.08] hover:border-[#815CFF]/50 transition-colors p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#11131B] border border-white/[0.08] flex items-center justify-center text-[#A78BFA]">
                      <Phone size={19} aria-hidden="true" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', CONTACT_INFO.phone)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12px] text-[#A1A1B5] hover:text-[#F5F5FA] hover:bg-[#11131B] transition-colors cursor-pointer"
                      aria-label="Copy phone number"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check size={13} className="text-[#A78BFA]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-5 text-[12.5px] text-[#A1A1B5]">Phone</p>
                  <p className="mt-1 font-display text-[19px] font-semibold text-[#F5F5FA] tabular-nums">
                    {CONTACT_INFO.phone}
                  </p>
                </div>

                <a
                  href={CONTACT_INFO.phoneHref}
                  className="mt-6 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#11131B] border border-white/[0.14] text-[#F5F5FA] text-[13.5px] font-semibold hover:border-[#815CFF] hover:bg-[#1E212E] transition-colors whitespace-nowrap"
                >
                  <span>Call Now</span>
                  <ArrowUpRight size={15} className="text-[#A78BFA]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* WhatsApp row */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-[#171922] border border-white/[0.08] hover:border-[#815CFF]/55 transition-colors p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#11131B] border border-white/[0.08] flex items-center justify-center text-[#A78BFA] shrink-0 group-hover:bg-[#815CFF] group-hover:text-[#08090D] group-hover:border-[#815CFF] transition-colors">
                  <MessageCircle size={19} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-[17px] font-semibold text-[#F5F5FA]">
                    Chat on WhatsApp
                  </p>
                  <p className="text-[13.5px] text-[#A1A1B5] tabular-nums">
                    {CONTACT_INFO.phone} · Pre-filled for {selectedWebsiteType}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#F5F5FA] whitespace-nowrap shrink-0">
                <span>Open WhatsApp</span>
                <ArrowUpRight size={16} className="text-[#A78BFA]" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
