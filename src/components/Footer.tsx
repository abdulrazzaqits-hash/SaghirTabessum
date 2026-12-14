import { ArrowUp, ExternalLink } from 'lucide-react';
import { POET_PROFILE } from '../data/poetProfile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0C0A] text-[#CFC7BA] border-t border-[#D4AF6A]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-semibold text-[#FAF6EE]">
              {POET_PROFILE.primaryName}
            </p>
            <p dir="rtl" className="font-nastaleeq text-2xl text-[#D4AF6A] mt-1 w-fit">
              {POET_PROFILE.urduName}
            </p>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#9E9587] max-w-sm">
              Official literary portfolio of Punjabi poet, author, and educator Saghir Tabessum — Bahawalnagar, Punjab, Pakistan.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs sm:text-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF6A] mb-3">
              Navigation
            </p>
            <a href="#biography" className="block hover:text-[#FAF6EE] transition-colors">
              Biography &amp; Career
            </a>
            <a href="#books" className="block hover:text-[#FAF6EE] transition-colors">
              11 Published Books
            </a>
            <a href="#poetry" className="block hover:text-[#FAF6EE] transition-colors">
              The Diwan (Punjabi Poetry)
            </a>
            <a href="#awards" className="block hover:text-[#FAF6EE] transition-colors">
              National Awards
            </a>
            <a href="#invitations" className="block hover:text-[#FAF6EE] transition-colors">
              Invite for Mushaira
            </a>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs sm:text-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF6A] mb-3">
              Secretariat &amp; Digital Library
            </p>
            <a
              href={`mailto:${POET_PROFILE.contact.email}`}
              className="block font-mono text-xs hover:text-[#D4AF6A] transition-colors"
            >
              {POET_PROFILE.contact.email}
            </a>
            <a
              href={`tel:${POET_PROFILE.contact.phoneRaw}`}
              className="block font-mono text-xs tabular-nums hover:text-[#D4AF6A] transition-colors"
            >
              {POET_PROFILE.contact.phoneDisplay}
            </a>
            <p className="text-xs text-[#9E9587]">{POET_PROFILE.contact.addressEn}</p>
            <a
              href={POET_PROFILE.globalPresence.apnaorgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-1 inline-flex items-center gap-1.5 text-xs text-[#D4AF6A] hover:text-[#FAF6EE] transition-colors"
            >
              <span>Read Select Books on APNAORG.COM</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8679]">
          <p>
            © {year} {POET_PROFILE.primaryName} ({POET_PROFILE.urduName}) · All Rights Reserved
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#D4AF6A] hover:text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Return to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
