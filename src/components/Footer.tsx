import { ArrowUp, ExternalLink } from 'lucide-react';
import { POET_PROFILE } from '../data/poetProfile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171614] text-[#DFD7CA] border-t border-[#2D2A25]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#2D2A25]">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF8F3]">
              {POET_PROFILE.primaryName}
            </p>
            <p dir="rtl" className="font-nastaleeq text-2xl text-[#C99B49] mt-1 text-right md:text-right w-fit">
              {POET_PROFILE.urduName}
            </p>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#A69E91] max-w-sm">
              Official literary portfolio and bibliographic archive of Pakistani Punjabi poet, author, and educator Saghir Tabessum — Bahawalnagar, Punjab, Pakistan.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#C99B49] mb-3">
              Portfolio Sections
            </p>
            <a href="#biography" className="block hover:text-[#FBF8F3] transition-colors">
              Biography &amp; Career
            </a>
            <a href="#portrait-archive" className="block hover:text-[#FBF8F3] transition-colors">
              Portrait &amp; Studio Archive
            </a>
            <a href="#books" className="block hover:text-[#FBF8F3] transition-colors">
              11-Book Bibliography
            </a>
            <a href="#poetry" className="block hover:text-[#FBF8F3] transition-colors">
              Punjabi Poetry (Nastaleeq)
            </a>
            <a href="#invitations" className="block hover:text-[#FBF8F3] transition-colors">
              Invite for Mushaira
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#C99B49] mb-3">
              Public Authority Records
            </p>
            <a
              href={POET_PROFILE.identifiers.urduWikiMainUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FBF8F3] transition-colors"
            >
              <span>Urdu Wikipedia Main Article (11 Linked Books)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={POET_PROFILE.identifiers.wikidataUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FBF8F3] transition-colors font-mono text-xs"
            >
              <span>Wikidata {POET_PROFILE.identifiers.wikidataId}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={POET_PROFILE.identifiers.viafUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FBF8F3] transition-colors font-mono text-xs"
            >
              <span>VIAF {POET_PROFILE.identifiers.viafId}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={POET_PROFILE.identifiers.locUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FBF8F3] transition-colors font-mono text-xs"
            >
              <span>Library of Congress {POET_PROFILE.identifiers.locId}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={POET_PROFILE.identifiers.apnaorgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FBF8F3] transition-colors"
            >
              <span>APNAORG.COM Digital Book Archive</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E867B]">
          <p>
            © {year} {POET_PROFILE.primaryName} ({POET_PROFILE.urduName}) · {POET_PROFILE.contact.addressEn}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#C99B49] hover:text-[#FBF8F3] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
