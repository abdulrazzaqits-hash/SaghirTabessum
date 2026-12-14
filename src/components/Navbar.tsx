import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ScriptMode } from '../data/poetProfile';

interface NavbarProps {
  scriptMode: ScriptMode;
}

export function Navbar({ scriptMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks =
    scriptMode === 'ur'
      ? [
          { href: '#biography', label: 'تعارف' },
          { href: '#books', label: 'تصانیف' },
          { href: '#poetry', label: 'دیوانِ کلام' },
          { href: '#awards', label: 'اعزازات' },
          { href: '#invitations', label: 'رابطہ' },
        ]
      : [
          { href: '#biography', label: 'Biography' },
          { href: '#books', label: 'Works' },
          { href: '#poetry', label: 'Diwan' },
          { href: '#awards', label: 'Honours' },
          { href: '#invitations', label: 'Contact' },
        ];

  return (
    <header className="sticky top-0 z-40 bg-[#0D0C0A]/92 backdrop-blur-md border-b border-[#D4AF6A]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#FAF6EE] hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF6A]"
        >
          Saghir Tabessum
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.04em] text-[#CFC7BA]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1.5 hover:text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#D4AF6A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF6A] ${
                scriptMode === 'ur' ? 'font-nastaleeq-tight text-base tracking-normal' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Luxury Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#invitations"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#0D0C0A] bg-[#D4AF6A] hover:bg-[#E5C687] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
          >
            {scriptMode === 'ur' ? 'دعوتِ مشاعرہ' : 'Invite for Mushaira'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF6EE] border border-[#D4AF6A]/35 hover:border-[#D4AF6A] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Gold Reading Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#9A6E28] via-[#D4AF6A] to-[#F1D59B] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D4AF6A]/20 bg-[#12100E] px-5 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2.5 text-base font-medium text-[#FAF6EE] border-b border-white/10 hover:text-[#D4AF6A] transition-colors ${
                  scriptMode === 'ur' ? 'font-nastaleeq-tight text-right text-lg' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#invitations"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#0D0C0A] bg-[#D4AF6A] hover:bg-[#E5C687] transition-colors"
            >
              {scriptMode === 'ur' ? 'مشاعرہ یا ادبی تقریب کی دعوت' : 'Invite for Mushaira / Event'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
