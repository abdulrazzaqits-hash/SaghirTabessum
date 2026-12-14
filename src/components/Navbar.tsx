import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ScriptMode } from '../data/poetProfile';

interface NavbarProps {
  scriptMode: ScriptMode;
}

export function Navbar({ scriptMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks =
    scriptMode === 'ur'
      ? [
          { href: '#biography', label: 'تعارف' },
          { href: '#portrait-archive', label: 'تصاویر' },
          { href: '#books', label: 'تصانیف (11)' },
          { href: '#poetry', label: 'پنجابی شاعری' },
          { href: '#awards', label: 'اعزازات' },
        ]
      : [
          { href: '#biography', label: 'Biography' },
          { href: '#portrait-archive', label: 'Archive' },
          { href: '#books', label: 'Books' },
          { href: '#poetry', label: 'Poetry' },
          { href: '#awards', label: 'Awards' },
        ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 backdrop-blur-sm border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#171614] hover:text-[#9A6B26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B26]"
        >
          Saghir Tabessum
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B4740]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 hover:text-[#171614] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#9A6B26] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A6B26] ${
                scriptMode === 'ur' ? 'font-nastaleeq-tight text-base' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#invitations"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FBF8F3] bg-[#171614] hover:bg-[#9A6B26] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B26]"
          >
            {scriptMode === 'ur' ? 'دعوتِ مشاعرہ' : 'Invite for Mushaira'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#171614] border border-[#E2D9C9] hover:border-[#9A6B26] transition-colors focus-visible:outline-2 focus-visible:outline-[#9A6B26]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2D9C9] bg-[#FBF8F3] px-5 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 text-base font-medium text-[#171614] border-b border-[#ECE4D5] hover:text-[#9A6B26] transition-colors ${
                  scriptMode === 'ur' ? 'font-nastaleeq-tight text-right text-lg' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#invitations"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#FBF8F3] bg-[#171614] hover:bg-[#9A6B26] transition-colors"
            >
              {scriptMode === 'ur' ? 'مشاعرہ یا ادبی تقریب کی دعوت' : 'Invite for Mushaira / Event'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
