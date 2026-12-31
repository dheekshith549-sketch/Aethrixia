import { BrandMark } from './BrandMark';
import { CONTACT_INFO, SERVICES } from '../data/studioData';

export function Footer() {
  const scrollTo = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#08090D] border-t border-white/[0.08] pt-16 pb-10">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandMark size="sm" />
            <p className="mt-4 text-[14px] text-[#F5F5FA] font-medium">
              Your vision. Our creation.
            </p>
            <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#A1A1B5] max-w-[34ch]">
              Web design and development crafted to help modern businesses stand out online.
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[14px] font-semibold text-[#F5F5FA] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#A1A1B5]">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Services', id: 'services' },
                { label: 'Portfolio', id: 'portfolio' },
                { label: 'About', id: 'about' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-[#F5F5FA] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[14px] font-semibold text-[#F5F5FA] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#A1A1B5]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo('services')}
                    className="hover:text-[#F5F5FA] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & social placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[14px] font-semibold text-[#F5F5FA] mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-[13.5px] text-[#A1A1B5]">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#F5F5FA] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="hover:text-[#F5F5FA] transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>{CONTACT_INFO.location}</li>
            </ul>

            <p className="mt-5 text-[12px] text-[#7F8196]">
              Social links: Instagram · LinkedIn · X (placeholders)
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-[#8A8B9F]">
          <p>© 2026 AETHRIXIA. All rights reserved.</p>
          <p>Concept portfolio items displayed for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
