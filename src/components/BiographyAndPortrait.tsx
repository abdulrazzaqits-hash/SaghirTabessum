import { useRef } from 'react';
import { Expand, RotateCcw, Upload } from 'lucide-react';
import { motion } from 'motion/react';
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
    <section id="biography" className="py-20 lg:py-28 bg-[#FAF6EE] text-[#161412] border-b border-[#E3DAC8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-9 border-b border-[#DFD5C3]"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A6E28] mb-3">
              01 · The Poet &amp; Educator
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#161412]">
              A Voice Rooted in Punjab’s Earth
            </h2>
          </div>
          {scriptMode === 'ur' && (
            <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6E28]">
              شخصیت، تدریسی سفر اور ادبی پہچان
            </p>
          )}
        </motion.div>

        {/* Asymmetric Editorial Monograph Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative Essay (7 cols) */}
          <div className="lg:col-span-7 space-y-9">
            {scriptMode === 'ur' ? (
              <div dir="rtl" className="space-y-6">
                {POET_PROFILE.biographyUr.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-nastaleeq text-xl sm:text-[1.45rem] text-[#161412] text-right"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-6 max-w-prose">
                {POET_PROFILE.biographyEn.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#2D2924] ${
                      idx === 0 ? 'editorial-dropcap' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {/* Regal Centered Literary Pull Quote with Minimal Hairline Ornament */}
            <blockquote className="py-9 border-y border-[#D8CCB7] text-center">
              <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
                <span className="w-10 h-px bg-[#9A6E28]/50" />
                <span className="w-1.5 h-1.5 rotate-45 bg-[#9A6E28]" />
                <span className="w-10 h-px bg-[#9A6E28]/50" />
              </div>
              <p className="font-serif italic text-2xl sm:text-[1.85rem] leading-snug text-[#161412] max-w-2xl mx-auto">
                “He carries the ache of classical Punjabi mysticism into the pulse of the twenty-first century—writing with such tenderness that both sides of the Wagah recognize their own heartbeat.”
              </p>
              <footer className="mt-4 text-xs uppercase tracking-[0.16em] text-[#70685D]">
                Critical Appreciation · Contemporary Punjabi Letters
              </footer>
            </blockquote>

            {/* Academic & Global Presence Grid */}
            <div className="pt-2">
              <h3 className="font-serif text-3xl font-semibold text-[#161412] mb-6">
                Curriculum Vitae &amp; Global Reach
              </h3>
              <dl className="divide-y divide-[#E3DAC8] border-y border-[#E3DAC8]">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E28]">
                    Academic Chair
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#161412] leading-relaxed">
                    Educator since <span className="font-mono tabular-nums">2006</span> at {POET_PROFILE.institution}
                    <span className="block text-xs text-[#70685D] mt-1">
                      {POET_PROFILE.employer}
                    </span>
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E28]">
                    Higher Education
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#161412]">
                    {POET_PROFILE.education}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E28]">
                    Birth &amp; Residence
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#161412]">
                    Born {POET_PROFILE.birthDate} · {POET_PROFILE.contact.addressEn}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E28]">
                    International Holdings
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#161412]">
                    {POET_PROFILE.globalPresence.libraries.join(' · ')}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9A6E28]">
                    Stages &amp; Broadcasts
                  </dt>
                  <dd className="sm:col-span-2 text-sm text-[#161412]">
                    {POET_PROFILE.globalPresence.mediaAndStages.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Official Portrait & Press Dossier (5 cols) */}
          <aside className="lg:col-span-5 space-y-8">
            <div
              id="portrait-archive"
              className="bg-[#14120F] text-[#FAF6EE] p-6 sm:p-8 border border-[#2C2822] scroll-mt-24"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4AF6A] mb-1">
                    Official Press Portrait
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6EE]">
                    GNN News Studios
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onOpenLightbox}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF6A] hover:text-[#FAF6EE] py-1 transition-colors whitespace-nowrap shrink-0"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Full View</span>
                </button>
              </div>

              {/* Studio Portrait */}
              <div className="aspect-[4/5] overflow-hidden border border-[#D4AF6A]/30 bg-[#1D1A16] mb-5">
                {!portraitError ? (
                  <img
                    src={portraitSrc}
                    alt="Saghir Tabessum official portrait captured at GNN News Studios"
                    referrerPolicy="no-referrer"
                    onError={onPortraitError}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#1A1815]">
                    <p className="font-serif text-2xl text-[#FAF6EE]">Saghir Tabessum</p>
                    <p className="text-xs text-[#D4AF6A] mt-1">Portrait Ready</p>
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[#CFC7BA]">
                {scriptMode === 'ur' ? (
                  <span dir="rtl" className="block font-nastaleeq-tight text-lg text-right text-[#FAF6EE]">
                    {POET_PROFILE.portrait.captionUr}
                  </span>
                ) : (
                  POET_PROFILE.portrait.captionEn
                )}
              </p>

              {/* Clean Portrait Management Controls */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#D4AF6A] text-[#0D0C0A] hover:bg-[#E7C98A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Change Portrait</span>
                </button>

                {isCustomPortrait && (
                  <button
                    type="button"
                    onClick={onResetPortrait}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#FAF6EE] border border-white/20 hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Studio Photo</span>
                  </button>
                )}
              </div>
            </div>

            {/* Multilingual Literary Footprint Card */}
            <div className="bg-[#F2ECE0] border border-[#E0D6C4] p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A6E28] mb-2">
                Cross-Script Readership
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#161412]">
                Read Across Five Literary Traditions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A453D]">
                Saghir Tabessum’s poetry and biographical legacy circulate actively among readers of Western Punjabi (Shahmukhi), Eastern Punjabi (Gurmukhi), Urdu, Hindi, and Persian—uniting South Asian literary audiences across borders.
              </p>
              <div className="mt-5 pt-4 border-t border-[#DCD1BE] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#161412]">
                <span className="font-nastaleeq-tight text-lg text-[#9A6E28]">صغیر تبسم</span>
                <span aria-hidden="true" className="text-[#C4B8A3]">·</span>
                <span>ਸਗੀਰ ਤਬੱਸੁਮ</span>
                <span aria-hidden="true" className="text-[#C4B8A3]">·</span>
                <span>सगीर तबस्सुम</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
