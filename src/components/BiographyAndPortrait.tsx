import { useRef } from 'react';
import { ExternalLink, Expand, RotateCcw, Upload } from 'lucide-react';
import { POET_PROFILE, type ScriptMode } from '../data/poetProfile';

interface BiographyAndPortraitProps {
  scriptMode: ScriptMode;
  portraitSrc: string;
  isCustomPortrait: boolean;
  portraitError: boolean;
  onPortraitUpload: (file: File) => void;
  onResetPortrait: () => void;
  onPortraitError: () => void;
  onOpenLightbox: () => void;
}

export function BiographyAndPortrait({
  scriptMode,
  portraitSrc,
  isCustomPortrait,
  portraitError,
  onPortraitUpload,
  onResetPortrait,
  onPortraitError,
  onOpenLightbox,
}: BiographyAndPortraitProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onPortraitUpload(file);
    }
    e.target.value = '';
  };

  return (
    <section id="biography" className="py-16 lg:py-24 border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2D9C9]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-2">
              01. Biography &amp; Authority Record
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171614]">
              Life, Letters &amp; Academic Calling
            </h2>
          </div>
          {scriptMode === 'ur' && (
            <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26]">
              سوانح، تدریسی خدمات اور علمی حوالہ جات
            </p>
          )}
        </div>

        {/* Asymmetric 70 / 30 Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Main Editorial Narrative Column (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {scriptMode === 'ur' ? (
              <div dir="rtl" className="space-y-6">
                {POET_PROFILE.biographyUr.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-nastaleeq text-xl sm:text-[1.4rem] text-[#171614] text-right"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-5 max-w-prose">
                {POET_PROFILE.biographyEn.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`text-[15.5px] sm:text-base leading-[1.82] text-[#2C2925] ${
                      idx === 0 ? 'editorial-dropcap' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* Editorial Pull Quote — Hairline Top/Bottom Dividers (No border-l-4) */}
            <blockquote className="py-7 border-y border-[#D8CEBC]">
              <p className="font-serif italic text-2xl sm:text-[1.7rem] leading-snug text-[#171614]">
                “Rooted in the soil of Bahawalnagar and the mystical pulse of Waris Shah and Bulleh Shah, his Punjabi verse speaks directly to human dignity across every border.”
              </p>
              <footer className="mt-3 text-xs text-[#6E685E]">
                Literary Monograph Note · Punjabi &amp; Urdu Encyclopedic Record
              </footer>
            </blockquote>

            {/* Academic & Career Chronology */}
            <div className="pt-2">
              <h3 className="font-serif text-2xl font-semibold text-[#171614] mb-5">
                Academic &amp; Professional Profile
              </h3>
              <dl className="divide-y divide-[#E2D9C9] border-y border-[#E2D9C9]">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#6E685E]">
                    Academic Appointment
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#171614]">
                    University &amp; College Educator (Since <span className="font-mono tabular-nums">2006</span>) · {POET_PROFILE.institution}
                    <span className="block text-xs text-[#6E685E] mt-1">
                      Employer: {POET_PROFILE.employer}
                    </span>
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#6E685E]">
                    Alma Mater
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#171614]">
                    {POET_PROFILE.education}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#6E685E]">
                    Birthplace &amp; Base
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#171614]">
                    Born {POET_PROFILE.birthDate} in {POET_PROFILE.placeOfBirth} · Based in {POET_PROFILE.contact.addressEn}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#6E685E]">
                    Languages
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#171614]">
                    {POET_PROFILE.languagesSpoken.join(' · ')} (published in Shahmukhi &amp; Gurmukhi)
                  </dd>
                </div>
              </dl>
            </div>

            {/* Multilingual Wikipedia Index */}
            <div className="pt-2">
              <div className="flex items-baseline justify-between gap-4 mb-4">
                <h3 className="font-serif text-2xl font-semibold text-[#171614]">
                  Cross-Linguistic Wikipedia Presence
                </h3>
                <span className="text-xs font-mono text-[#6E685E] tabular-nums">
                  5 Editions · 11 Linked Book Pages
                </span>
              </div>

              <div className="divide-y divide-[#E2D9C9] border-y border-[#E2D9C9]">
                {POET_PROFILE.wikipediaEntries.map((entry) => (
                  <a
                    key={entry.code}
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 flex items-center justify-between gap-4 group hover:bg-[#F3EDE2]/60 px-2 -mx-2 transition-colors"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs uppercase text-[#9A6B26] w-8 shrink-0">
                        {entry.code}
                      </span>
                      <span className="text-sm font-medium text-[#171614] group-hover:text-[#9A6B26] transition-colors truncate">
                        {entry.language}
                      </span>
                      <span className="hidden sm:inline text-xs text-[#6E685E]">
                        {entry.nativeLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={
                          entry.code === 'ur' || entry.code === 'pnb' || entry.code === 'fa'
                            ? 'font-nastaleeq-tight text-base text-[#171614]'
                            : 'text-sm text-[#4B4740]'
                        }
                      >
                        {entry.titleInScript}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#6E685E] group-hover:text-[#9A6B26] transition-colors" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Margin Column: Authority Identifiers & Portrait Studio Archive (5 cols) */}
          <aside className="lg:col-span-5 space-y-10">
            {/* Institutional Accession / Authority Metadata Block */}
            <div className="bg-[#F3EDE2]/75 border border-[#E2D9C9] p-6 sm:p-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-1">
                Archival Identifiers
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#171614] mb-5">
                Bibliographic Authority Record
              </h3>

              <dl className="divide-y divide-[#DFD5C5] text-sm">
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-xs text-[#6E685E]">Wikidata Item</dt>
                  <dd>
                    <a
                      href={POET_PROFILE.identifiers.wikidataUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#171614] hover:text-[#9A6B26] tabular-nums"
                    >
                      <span>{POET_PROFILE.identifiers.wikidataId}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-xs text-[#6E685E]">VIAF Cluster ID</dt>
                  <dd>
                    <a
                      href={POET_PROFILE.identifiers.viafUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#171614] hover:text-[#9A6B26] tabular-nums"
                    >
                      <span>{POET_PROFILE.identifiers.viafId}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-xs text-[#6E685E]">Library of Congress</dt>
                  <dd>
                    <a
                      href={POET_PROFILE.identifiers.locUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#171614] hover:text-[#9A6B26] tabular-nums"
                    >
                      <span>{POET_PROFILE.identifiers.locId}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-xs text-[#6E685E]">Digital Library</dt>
                  <dd>
                    <a
                      href={POET_PROFILE.identifiers.apnaorgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#171614] hover:text-[#9A6B26]"
                    >
                      <span>APNAORG.COM</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </dd>
                </div>

                <div className="pt-3.5">
                  <dt className="text-xs text-[#6E685E] mb-1.5">Catalogued Name Variants</dt>
                  <dd className="text-xs leading-relaxed text-[#4B4740]">
                    {POET_PROFILE.transliterationVariants.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Dedicated Portrait & Studio Archive Module */}
            <div
              id="portrait-archive"
              className="border border-[#E2D9C9] bg-[#FBF8F3] p-6 sm:p-7 scroll-mt-24"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-1">
                    Portrait &amp; Studio Archive
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171614]">
                    GNN News Studios Session
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onOpenLightbox}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B4740] hover:text-[#9A6B26] py-1.5 whitespace-nowrap shrink-0"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Full View</span>
                </button>
              </div>

              {/* Studio Portrait Frame */}
              <div className="aspect-[4/5] bg-[#ECE4D5] border border-[#D8CEBC] overflow-hidden mb-4">
                {!portraitError ? (
                  <img
                    src={portraitSrc}
                    alt="Saghir Tabessum portrait captured at GNN News Studios"
                    referrerPolicy="no-referrer"
                    onError={onPortraitError}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#1C1A17] text-[#FBF8F3]">
                    <p className="font-serif text-xl">Saghir Tabessum</p>
                    <p className="text-xs text-[#C99B49] mt-1">Portrait File Ready for Upload</p>
                  </div>
                )}
              </div>

              <p className="text-xs leading-relaxed text-[#4B4740]">
                {scriptMode === 'ur' ? (
                  <span dir="rtl" className="block font-nastaleeq-tight text-base text-right text-[#171614]">
                    {POET_PROFILE.portrait.captionUr}
                  </span>
                ) : (
                  POET_PROFILE.portrait.captionEn
                )}
              </p>

              {/* Provenance Metadata */}
              <div className="mt-4 pt-4 border-t border-[#E2D9C9] space-y-1.5 text-[11px] text-[#6E685E]">
                <p className="font-mono break-all text-[#4B4740]">
                  {POET_PROFILE.portrait.wikimediaFilename}
                </p>
                <p>
                  Master Resolution: <span className="font-mono tabular-nums">{POET_PROFILE.portrait.resolution}</span> · Creator Copyright Retained
                </p>
              </div>

              {/* Interactive Upload / Swap Portrait Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Upload or swap portrait image"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A6B26]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload / Swap Portrait Image</span>
                </button>

                {isCustomPortrait && (
                  <button
                    type="button"
                    onClick={onResetPortrait}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#4B4740] border border-[#D8CEBC] hover:border-[#171614] hover:text-[#171614] transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore GNN Portrait</span>
                  </button>
                )}

                <a
                  href={POET_PROFILE.portrait.wikimediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#9A6B26] hover:text-[#171614] underline underline-offset-2 whitespace-nowrap shrink-0"
                >
                  <span>Wikimedia Record</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
