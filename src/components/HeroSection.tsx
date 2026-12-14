import { ArrowDownRight, Expand, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { POET_PROFILE, type ScriptMode } from '../data/poetProfile';

interface HeroSectionProps {
  scriptMode: ScriptMode;
  onChangeScriptMode: (mode: ScriptMode) => void;
  portraitSrc: string;
  portraitError: boolean;
  onPortraitError: () => void;
  onOpenLightbox: () => void;
}

export function HeroSection({
  scriptMode,
  onChangeScriptMode,
  portraitSrc,
  portraitError,
  onPortraitError,
  onOpenLightbox,
}: HeroSectionProps) {
  const credentials = [
    {
      figure: '11',
      labelEn: 'Published Books',
      labelUr: 'مطبوعہ تخلیقی و تحقیقی کتب',
      detail: 'Shahmukhi & Gurmukhi · Pakistan & India',
    },
    {
      figure: '2006',
      labelEn: 'Educator Since',
      labelUr: 'تدریسی خدمات کا آغاز',
      detail: 'Govt. Post Graduate College of Commerce, Bahawalnagar',
    },
    {
      figure: '2024',
      labelEn: 'Syed Waris Shah Award',
      labelUr: 'سید وارث شاہ قومی ایوارڈ',
      detail: 'Pakistan Academy of Letters · ISBN 978-627-7546-05-8',
    },
    {
      figure: '5',
      labelEn: 'Wikipedia Editions',
      labelUr: 'پانچ زبانوں میں ویکیپیڈیا',
      detail: 'ur · pnb · pa · hi · fa · Wikidata Q136467967',
    },
  ];

  return (
    <section id="top" className="border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Script / Language Utility Bar — placed in hero rather than top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E2D9C9]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#6E685E]">
            <span>Bahawalnagar, Punjab, Pakistan</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#4B4740]">
              Wikidata {POET_PROFILE.identifiers.wikidataId}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline font-mono tabular-nums text-[#4B4740]">
              VIAF {POET_PROFILE.identifiers.viafId}
            </span>
          </div>

          <div
            role="group"
            aria-label="Reading script preference"
            className="inline-flex items-center p-1 bg-[#F3EDE2] border border-[#E2D9C9]"
          >
            <button
              type="button"
              onClick={() => onChangeScriptMode('en')}
              className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A6B26] ${
                scriptMode === 'en'
                  ? 'bg-[#171614] text-[#FBF8F3]'
                  : 'text-[#4B4740] hover:text-[#171614]'
              }`}
            >
              English Editorial
            </button>
            <button
              type="button"
              onClick={() => onChangeScriptMode('ur')}
              className={`px-3.5 py-1.5 text-sm font-nastaleeq-tight transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A6B26] ${
                scriptMode === 'ur'
                  ? 'bg-[#171614] text-[#FBF8F3]'
                  : 'text-[#4B4740] hover:text-[#171614]'
              }`}
            >
              اردو / پنجابی
            </button>
          </div>
        </div>

        {/* Balanced 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Monograph Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-1"
          >
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-4">
                {POET_PROFILE.roleEn}
              </p>

              <div className="flex flex-col gap-2">
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.02em] leading-[1.03] text-[#171614]">
                  {POET_PROFILE.primaryName}
                </h1>
                <div
                  dir="rtl"
                  className="font-nastaleeq text-4xl sm:text-5xl text-[#9A6B26] pt-1 pb-2"
                >
                  {POET_PROFILE.urduName}
                </div>
              </div>

              {/* Multilingual Name Script Line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#6E685E] pb-6 border-b border-[#E2D9C9]">
                <span>Ṣag̲h̲īr Tabassum</span>
                <span aria-hidden="true">/</span>
                <span>Sagheer Tabassum</span>
                <span aria-hidden="true">/</span>
                <span>{POET_PROFILE.gurmukhiName}</span>
                <span aria-hidden="true">/</span>
                <span>{POET_PROFILE.hindiName}</span>
              </div>

              {/* Lead Editorial Statement */}
              {scriptMode === 'ur' ? (
                <p
                  dir="rtl"
                  className="mt-6 font-nastaleeq text-xl sm:text-2xl text-[#171614] max-w-2xl"
                >
                  {POET_PROFILE.taglineUr}
                </p>
              ) : (
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4B4740] max-w-2xl">
                  {POET_PROFILE.taglineEn}
                </p>
              )}

              {/* Featured Signature Couplet */}
              <div className="mt-7 py-5 border-y border-[#E2D9C9]">
                <p
                  dir="rtl"
                  className="font-nastaleeq text-xl sm:text-2xl text-[#171614] text-right"
                >
                  اُردو بولن والیے کُڑیے، تُوں کیہ جانیں — وارث شاہ دی ہیر کہانی، بُلھے شاہ دے پَیر دے گھنگرو
                </p>
                <p className="mt-2 text-xs text-[#6E685E]">
                  Opening refrain from <em>Urdu Bolan Waliye Kuriye</em> (2024) · Syed Waris Shah National Award
                </p>
              </div>
            </div>

            {/* Action Row — Single Dominant Primary CTA + Quiet Secondary Link */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#invitations"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B26]"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {scriptMode === 'ur' ? 'مشاعرہ یا تقریب کی دعوت دیں' : 'Invite for Mushaira / Event'}
                </span>
              </a>

              <a
                href="#books"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#171614] hover:text-[#9A6B26] border-b border-[#171614]/30 hover:border-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{scriptMode === 'ur' ? 'گیارہ کتابوں کی فہرست دیکھیں' : 'Browse All 11 Books'}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#poetry"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#4B4740] hover:text-[#171614] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{scriptMode === 'ur' ? 'پنجابی شاعری پڑھیں' : 'Read Nastaleeq Poetry'}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: High-Craft GNN News Studios Portrait */}
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-0 bg-[#ECE4D5] border border-[#D8CEBC] overflow-hidden group">
              {!portraitError ? (
                <img
                  src={portraitSrc}
                  alt="Saghir Tabessum (صغیر تبسم), Pakistani Punjabi poet, portrait captured at GNN News Studios"
                  referrerPolicy="no-referrer"
                  onError={onPortraitError}
                  className="w-full h-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.015]"
                />
              ) : (
                <div className="w-full h-full min-h-[420px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#23211E] to-[#171614] text-[#FBF8F3]">
                  <svg
                    viewBox="0 0 120 120"
                    className="w-20 h-20 text-[#9A6B26] mb-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <circle cx="60" cy="44" r="20" />
                    <path d="M24 102c5-20 19-30 36-30s31 10 36 30" />
                    <rect x="10" y="10" width="100" height="100" strokeDasharray="3 3" opacity="0.4" />
                  </svg>
                  <p className="font-serif text-2xl font-medium">Saghir Tabessum</p>
                  <p dir="rtl" className="font-nastaleeq text-2xl text-[#C99B49] mt-1">
                    صغیر تبسم
                  </p>
                  <p className="mt-3 text-xs text-[#D8CEBC] max-w-xs">
                    GNN News Studios Studio Portrait Archive · Use the Portrait Archive uploader below to attach a local file.
                  </p>
                </div>
              )}

              {/* Subtle Measured Bottom Scrim with Inspect Trigger */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent pt-14 pb-4 px-5 flex items-end justify-between gap-4">
                <div className="text-[#FBF8F3]">
                  <p className="text-xs font-medium tracking-wide text-[#F3EDE2]">
                    {POET_PROFILE.portrait.capturedAt}
                  </p>
                  <p className="text-[11px] text-[#E2D9C9]">
                    {POET_PROFILE.portrait.dateCaptured} · Wikimedia Commons Archive
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenLightbox}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#FBF8F3] bg-black/55 hover:bg-[#9A6B26] border border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>
              </div>
            </div>

            <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#6E685E] italic font-serif">
              <span>
                Fig. 1 — Saghir Tabessum at GNN News Studios (cropped portrait edition).
              </span>
              <a
                href="#portrait-archive"
                className="not-italic font-sans text-[#9A6B26] hover:text-[#171614] underline underline-offset-2 whitespace-nowrap shrink-0"
              >
                Swap photo
              </a>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Full-Width 4-Column Archival Credentials Strip */}
      <div className="border-t border-[#E2D9C9] bg-[#F3EDE2]/65">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2D9C9]">
          {credentials.map((item) => (
            <div key={item.labelEn} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] tabular-nums">
                  {item.figure}
                </span>
                <span className="text-sm font-medium text-[#171614]">
                  {item.labelEn}
                </span>
              </div>
              {scriptMode === 'ur' && (
                <p dir="rtl" className="font-nastaleeq-tight text-base text-[#9A6B26] mt-0.5 text-right">
                  {item.labelUr}
                </p>
              )}
              <p className="mt-1.5 text-xs text-[#6E685E] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
