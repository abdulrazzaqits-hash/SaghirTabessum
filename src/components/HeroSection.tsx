import { ArrowRight, Expand, Mail } from 'lucide-react';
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
  const milestones = [
    {
      figure: '11',
      titleEn: 'Published Books',
      titleUr: 'مطبوعہ کتب',
      detail: 'Shahmukhi & Gurmukhi Editions · Pakistan & India',
    },
    {
      figure: '2026',
      titleEn: 'Rail Gaddi · Nov 2026',
      titleUr: 'ریل گڈی · خودنوشت',
      detail: 'Autobiography (Lahore) & Sakht Saza Ton Baad (India)',
    },
    {
      figure: '2024',
      titleEn: 'Syed Waris Shah Award',
      titleUr: 'سید وارث شاہ ایوارڈ',
      detail: 'Pakistan Academy of Letters · ISBN 978-627-7546-05-8',
    },
    {
      figure: '2006',
      titleEn: 'Educator & Mentor',
      titleUr: 'تدریسی خدمات',
      detail: 'Govt. Post Graduate College of Commerce, Bahawalnagar',
    },
  ];

  return (
    <section
      id="top"
      className="relative bg-[#0D0C0A] text-[#FAF6EE] obsidian-stage-glow border-b border-[#D4AF6A]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-14 lg:pt-12 lg:pb-20">
        {/* Top Editorial Ribbon — Location + Script Toggle (Zero Wikipedia/Wikidata clutter) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.12em] uppercase text-[#BFB6A7]">
            <span className="text-[#D4AF6A]">Bahawalnagar, Punjab</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>Official Literary Portfolio</span>
          </div>

          <div
            role="group"
            aria-label="Reading script preference"
            className="inline-flex items-center p-1 bg-white/[0.04] border border-[#D4AF6A]/25"
          >
            <button
              type="button"
              onClick={() => onChangeScriptMode('en')}
              className={`px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF6A] ${
                scriptMode === 'en'
                  ? 'bg-[#D4AF6A] text-[#0D0C0A]'
                  : 'text-[#CFC7BA] hover:text-[#FAF6EE]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeScriptMode('ur')}
              className={`px-3.5 py-1.5 text-sm font-nastaleeq-tight transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF6A] ${
                scriptMode === 'ur'
                  ? 'bg-[#D4AF6A] text-[#0D0C0A]'
                  : 'text-[#CFC7BA] hover:text-[#FAF6EE]'
              }`}
            >
              اردو / پنجابی
            </button>
          </div>
        </div>

        {/* Cinematic 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Typographic Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#D4AF6A] mb-5">
                {POET_PROFILE.roleEn}
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.85rem] font-semibold tracking-[-0.015em] leading-[0.98] text-[#FAF6EE]">
                {POET_PROFILE.primaryName}
              </h1>

              {/* Luminous Gold Nastaleeq Signature */}
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-white/12">
                <p
                  dir="rtl"
                  className="font-nastaleeq text-4xl sm:text-5xl text-[#D4AF6A]"
                >
                  {POET_PROFILE.urduName}
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#AFA698]">
                  <span>{POET_PROFILE.gurmukhiName}</span>
                  <span aria-hidden="true" className="text-[#D4AF6A]/40">
                    ·
                  </span>
                  <span>{POET_PROFILE.hindiName}</span>
                </div>
              </div>

              {/* Lead Statement */}
              {scriptMode === 'ur' ? (
                <p
                  dir="rtl"
                  className="mt-7 font-nastaleeq text-xl sm:text-2xl text-[#EFE9DD] max-w-2xl text-right"
                >
                  {POET_PROFILE.taglineUr}
                </p>
              ) : (
                <p className="mt-7 text-base sm:text-lg leading-[1.8] text-[#D8D0C3] tracking-[0.01em] max-w-2xl">
                  {POET_PROFILE.taglineEn}
                </p>
              )}

              {/* Gilded Signature Couplet */}
              <div className="mt-8 py-6 border-y border-[#D4AF6A]/25 relative">
                <p
                  dir="rtl"
                  className="font-nastaleeq text-xl sm:text-[1.65rem] text-[#FAF6EE] text-right"
                >
                  اُردو بولن والیے کُڑیے، تُوں کیہ جانیں — وارث شاہ دی ہیر کہانی، بُلھے شاہ دے پَیر دے گھنگرو
                </p>
                <p className="mt-2.5 text-xs tracking-wide text-[#AFA698]">
                  From the Syed Waris Shah National Award–winning book <em className="text-[#D4AF6A] not-italic">Urdu Bolan Waliye Kuriye</em> (2024)
                </p>
              </div>
            </div>

            {/* Primary & Secondary Action Suite */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#invitations"
                className="inline-flex items-center gap-2.5 px-7 py-4 text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase bg-[#D4AF6A] text-[#0D0C0A] hover:bg-[#E7C98A] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF6A]"
              >
                <Mail className="w-4 h-4" />
                <span>
                  {scriptMode === 'ur' ? 'مشاعرہ یا تقریب کی دعوت دیں' : 'Invite for Mushaira'}
                </span>
              </a>

              <a
                href="#books"
                className="group inline-flex items-center gap-2 py-2 text-sm font-medium text-[#FAF6EE] hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{scriptMode === 'ur' ? 'گیارہ مطبوعہ کتابیں' : 'Explore 11 Published Books'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#poetry"
                className="inline-flex items-center gap-1.5 py-2 text-sm text-[#B8AFA0] hover:text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{scriptMode === 'ur' ? 'پنجابی کلام پڑھیں' : 'Enter the Diwan'}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Gallery-Framed GNN News Studios Portrait (5 cols) */}
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="relative p-3 sm:p-4 border border-[#D4AF6A]/35 bg-[#151310] flex-1 flex flex-col">
              {/* Architectural Gold Corner Accents */}
              <span
                aria-hidden="true"
                className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-[#D4AF6A]"
              />
              <span
                aria-hidden="true"
                className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-[#D4AF6A]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-[#D4AF6A]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-[#D4AF6A]"
              />

              <div className="relative flex-1 min-h-[400px] sm:min-h-[480px] lg:min-h-0 overflow-hidden bg-[#1D1A16] group">
                {!portraitError ? (
                  <img
                    src={portraitSrc}
                    alt="Saghir Tabessum (صغیر تبسم), Pakistani Punjabi poet, official studio portrait"
                    referrerPolicy="no-referrer"
                    onError={onPortraitError}
                    className="w-full h-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full min-h-[440px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#1D1B17] to-[#0D0C0A]">
                    <p className="font-serif text-3xl text-[#FAF6EE]">Saghir Tabessum</p>
                    <p dir="rtl" className="font-nastaleeq text-3xl text-[#D4AF6A] mt-2">
                      صغیر تبسم
                    </p>
                    <p className="mt-4 text-xs text-[#AFA698] max-w-xs">
                      Official Portrait Frame · Upload a local portrait in the Press Gallery section below.
                    </p>
                  </div>
                )}

                {/* Measured Gradient Scrim for Legible Caption & Inspect Button */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-16 pb-4 px-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                      {POET_PROFILE.portrait.capturedAt}
                    </p>
                    <p className="text-xs text-[#EAE2D4] mt-0.5">
                      Official Editorial Portrait · {POET_PROFILE.portrait.dateCaptured}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenLightbox}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#FAF6EE] bg-black/60 hover:bg-[#D4AF6A] hover:text-[#0D0C0A] border border-white/25 hover:border-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            </div>

            <figcaption className="mt-3.5 flex items-center justify-between gap-4 text-xs text-[#9E9587]">
              <span className="font-serif italic text-[13px]">
                Saghir Tabessum photographed at GNN News Studios.
              </span>
              <a
                href="#portrait-archive"
                className="text-[#D4AF6A] hover:text-[#FAF6EE] transition-colors whitespace-nowrap shrink-0"
              >
                Press Gallery
              </a>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Full-Width 4-Column Prestigious Milestones Strip */}
      <div className="border-t border-[#D4AF6A]/20 bg-[#14120F]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {milestones.map((item) => (
            <div key={item.titleEn} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#D4AF6A] tabular-nums">
                  {item.figure}
                </span>
                <span className="text-sm font-medium text-[#FAF6EE] tracking-wide">
                  {item.titleEn}
                </span>
              </div>
              {scriptMode === 'ur' && (
                <p dir="rtl" className="font-nastaleeq-tight text-base text-[#D4AF6A] mt-0.5 text-right">
                  {item.titleUr}
                </p>
              )}
              <p className="mt-2 text-xs text-[#A9A091] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
