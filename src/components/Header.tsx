import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onGetStarted: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onGetStarted }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#08090D]/80 backdrop-blur-xl border-white/[0.08]'
          : 'bg-[#08090D]/95 border-white/[0.05]'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#home');
          }}
          className="whitespace-nowrap shrink-0"
          aria-label="AETHRIXIA home"
        >
          <BrandMark />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#A1A1B5]"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollTo(item.href)}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F5F5FA] border-b border-transparent hover:border-[#815CFF] transition-colors duration-150 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single glowing primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGetStarted}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#815CFF] text-[#08090D] text-[13px] font-semibold cta-glow hover:bg-[#A78BFA] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/[0.12] bg-[#11131B] text-[#F5F5FA] hover:border-[#815CFF]/60 transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#11131B]/95 backdrop-blur-xl border-t border-white/[0.08] px-6 py-5">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollTo(item.href)}
                className="w-full text-left py-3.5 text-[15px] font-medium text-[#A1A1B5] hover:text-[#F5F5FA] border-b border-white/[0.06] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onGetStarted();
            }}
            className="mt-5 w-full min-h-[44px] inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#815CFF] text-[#08090D] text-[14px] font-semibold cta-glow hover:bg-[#A78BFA] transition-colors cursor-pointer"
          >
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}
