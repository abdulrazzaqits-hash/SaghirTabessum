import { useEffect, useMemo, useState } from 'react';
import { BookOpenText, Check, ChevronLeft, ChevronRight, Copy, Moon, Sun, X } from 'lucide-react';
import { motion } from 'motion/react';
import { POETRY_ANTHOLOGY, type PoemCategory, type PoemEntry } from '../data/poetry';
import type { ScriptMode } from '../data/poetProfile';

interface PoetryAnthologyProps {
  scriptMode: ScriptMode;
}

type FontScale = 'standard' | 'large' | 'xlarge';
type SalonAtmosphere = 'ivory' | 'candlelight';

const FONT_SIZE_CLASS: Record<FontScale, string> = {
  standard: 'text-xl sm:text-2xl',
  large: 'text-2xl sm:text-[1.8rem]',
  xlarge: 'text-[1.8rem] sm:text-[2.25rem]',
};

export function PoetryAnthology({ scriptMode }: PoetryAnthologyProps) {
  const [category, setCategory] = useState<'All' | PoemCategory>('All');
  const [fontScale, setFontScale] = useState<FontScale>('large');
  const [atmosphere, setAtmosphere] = useState<SalonAtmosphere>('ivory');
  const [showNotes, setShowNotes] = useState(true);
  const [activePoem, setActivePoem] = useState<PoemEntry | null>(null);
  const [stanzaIndex, setStanzaIndex] = useState<number | null>(null); // null = full poem; number = Mushaira single-stanza focus
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: ('All' | PoemCategory)[] = [
    'All',
    'Long Nazm',
    'Ghazal & Lyric',
    'Social & Cultural Voice',
  ];

  const filteredPoems = useMemo(() => {
    if (category === 'All') return POETRY_ANTHOLOGY;
    return POETRY_ANTHOLOGY.filter((p) => p.category === category);
  }, [category]);

  useEffect(() => {
    if (!activePoem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePoem(null);
        setStanzaIndex(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePoem]);

  const handleCopyPoem = async (poem: PoemEntry) => {
    const text = [
      poem.titleUr,
      `— ${poem.collectionUr} (صغیر تبسم)`,
      '',
      ...poem.stanzasUr.map((stanza) => stanza.join('\n')),
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(poem.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard restricted fallback
    }
  };

  const openReader = (poem: PoemEntry) => {
    setActivePoem(poem);
    setStanzaIndex(null);
  };

  const navigateModalPoem = (delta: number) => {
    if (!activePoem) return;
    const idx = POETRY_ANTHOLOGY.findIndex((p) => p.id === activePoem.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + POETRY_ANTHOLOGY.length) % POETRY_ANTHOLOGY.length;
    setActivePoem(POETRY_ANTHOLOGY[nextIdx]);
    setStanzaIndex(null);
  };

  const isDarkSalon = atmosphere === 'candlelight';

  return (
    <section
      id="poetry"
      className={`py-20 lg:py-28 border-b transition-colors duration-300 ${
        isDarkSalon
          ? 'bg-[#0F1512] text-[#FAF6EE] border-[#D4AF6A]/20'
          : 'bg-[#FAF6EE] text-[#161412] border-[#E3DAC8]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 border-b ${
            isDarkSalon ? 'border-white/12' : 'border-[#DFD5C3]'
          }`}
        >
          <div className="max-w-2xl">
            <p
              className={`text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${
                isDarkSalon ? 'text-[#D4AF6A]' : 'text-[#9A6E28]'
              }`}
            >
              03 · The Diwan · Jameel Noori Nastaleeq
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">
              Punjabi Poetry Salon
            </h2>
            <p
              className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
                isDarkSalon ? 'text-[#C6BEB0]' : 'text-[#4A453D]'
              }`}
            >
              Immerse yourself in Saghir Tabessum’s Shahmukhi Punjabi verse set in traditional calligraphic Nastaleeq—switch between sunlit archival paper and candlelit Mushaira ambiance, adjust reading scale, or open stanza-by-stanza Recitation View.
            </p>
          </div>

          <p
            dir="rtl"
            className={`font-nastaleeq text-2xl sm:text-3xl shrink-0 ${
              isDarkSalon ? 'text-[#D4AF6A]' : 'text-[#9A6E28]'
            }`}
          >
            دیوانِ صغیر تبسم — جمیل نوری نستعلیق
          </p>
        </motion.div>

        {/* Salon Controls Toolbar */}
        <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          {/* Form Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter poetry by literary form"
            className={`flex flex-wrap items-center gap-1 p-1 border ${
              isDarkSalon
                ? 'bg-white/[0.04] border-white/12'
                : 'bg-[#F2ECE0] border-[#DFD5C3]'
            }`}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? isDarkSalon
                      ? 'bg-[#D4AF6A] text-[#0D0C0A]'
                      : 'bg-[#161412] text-[#FAF6EE]'
                    : isDarkSalon
                      ? 'text-[#CFC7BA] hover:text-[#FAF6EE]'
                      : 'text-[#4A453D] hover:text-[#161412]'
                }`}
              >
                {cat === 'All' ? 'All Verses' : cat}
              </button>
            ))}
          </div>

          {/* Reading Atmosphere, Font Scale & Notes */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Atmosphere Switch */}
            <button
              type="button"
              onClick={() => setAtmosphere((prev) => (prev === 'ivory' ? 'candlelight' : 'ivory'))}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                isDarkSalon
                  ? 'border-[#D4AF6A]/45 text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0D0C0A]'
                  : 'border-[#D8CCB7] text-[#161412] hover:border-[#9A6E28] hover:text-[#9A6E28]'
              }`}
            >
              {isDarkSalon ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDarkSalon ? 'Archival Ivory Folio' : 'Mushaira Night Mode'}</span>
            </button>

            {/* Nastaleeq Size Controls */}
            <div
              role="group"
              aria-label="Adjust Nastaleeq calligraphy size"
              className={`inline-flex items-center p-1 border ${
                isDarkSalon
                  ? 'bg-white/[0.04] border-white/12'
                  : 'bg-[#F2ECE0] border-[#DFD5C3]'
              }`}
            >
              {(
                [
                  { id: 'standard', label: 'Standard' },
                  { id: 'large', label: 'Large' },
                  { id: 'xlarge', label: 'Extra Large' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontScale(opt.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    fontScale === opt.id
                      ? isDarkSalon
                        ? 'bg-[#D4AF6A] text-[#0D0C0A]'
                        : 'bg-[#161412] text-[#FAF6EE]'
                      : isDarkSalon
                        ? 'text-[#CFC7BA] hover:text-[#FAF6EE]'
                        : 'text-[#4A453D] hover:text-[#161412]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              aria-pressed={showNotes}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                showNotes
                  ? isDarkSalon
                    ? 'border-[#D4AF6A]/50 text-[#D4AF6A]'
                    : 'border-[#9A6E28] text-[#9A6E28]'
                  : isDarkSalon
                    ? 'border-white/15 text-[#BFB6A7]'
                    : 'border-[#D8CCB7] text-[#4A453D]'
              }`}
            >
              {showNotes ? 'Hide Notes' : 'Show Notes'}
            </button>
          </div>
        </div>

        {/* Poetry Folios */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPoems.map((poem) => {
            const isFeatured = Boolean(poem.featured && category === 'All');
            return (
              <article
                key={poem.id}
                className={`border transition-colors flex flex-col justify-between relative ${
                  isFeatured ? 'lg:col-span-2' : ''
                } ${
                  isDarkSalon
                    ? isFeatured
                      ? 'bg-[#151E1A] border-[#D4AF6A]/40'
                      : 'bg-[#141B17] border-white/12'
                    : isFeatured
                      ? 'bg-[#F5EFE3] border-[#D4C3A3]'
                      : 'bg-[#FAF6EE] border-[#E0D6C4]'
                }`}
              >
                <div className="p-7 sm:p-10">
                  {/* Top Folio Header */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 pb-5 border-b ${
                      isDarkSalon ? 'border-white/10' : 'border-[#E3DAC8]'
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
                        isDarkSalon ? 'text-[#B2A99A]' : 'text-[#70685D]'
                      }`}
                    >
                      <span
                        className={`font-semibold ${
                          isDarkSalon ? 'text-[#D4AF6A]' : 'text-[#9A6E28]'
                        }`}
                      >
                        {poem.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{poem.collectionEn}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopyPoem(poem)}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors whitespace-nowrap shrink-0 ${
                          isDarkSalon
                            ? 'text-[#CFC7BA] hover:text-[#D4AF6A]'
                            : 'text-[#4A453D] hover:text-[#9A6E28]'
                        }`}
                      >
                        {copiedId === poem.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#3F8C68]" />
                            <span className="text-[#3F8C68]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => openReader(poem)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                          isDarkSalon
                            ? 'bg-[#D4AF6A] text-[#0D0C0A] hover:bg-[#E7C98A]'
                            : 'bg-[#161412] text-[#FAF6EE] hover:bg-[#9A6E28]'
                        }`}
                      >
                        <BookOpenText className="w-3.5 h-3.5" />
                        <span>Recitation View</span>
                      </button>
                    </div>
                  </div>

                  {/* Title Pair */}
                  <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-serif text-3xl font-semibold">{poem.titleEn}</h3>
                    <p
                      dir="rtl"
                      className={`font-nastaleeq text-2xl sm:text-3xl text-right ${
                        isDarkSalon ? 'text-[#D4AF6A]' : 'text-[#9A6E28]'
                      }`}
                    >
                      {poem.titleUr}
                    </p>
                  </div>

                  {/* Calligraphic Punjabi Verses */}
                  <div
                    dir="rtl"
                    className={`mt-8 space-y-6 text-right ${
                      isFeatured ? 'grid grid-cols-1 lg:grid-cols-2 lg:gap-12 lg:space-y-0' : ''
                    }`}
                  >
                    {poem.stanzasUr.map((stanza, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        {stanza.map((line, lIdx) => (
                          <p
                            key={lIdx}
                            className={`font-nastaleeq ${FONT_SIZE_CLASS[fontScale]}`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Optional Transliteration & Editorial Note */}
                  {showNotes && (
                    <div
                      className={`mt-8 pt-6 border-t space-y-3 ${
                        isDarkSalon ? 'border-white/10' : 'border-[#E3DAC8]'
                      }`}
                    >
                      <p
                        className={`text-xs italic font-serif leading-relaxed ${
                          isDarkSalon ? 'text-[#A9A091]' : 'text-[#70685D]'
                        }`}
                      >
                        Transliteration: {poem.transliterationSnippet}
                      </p>
                      {scriptMode === 'ur' ? (
                        <p
                          dir="rtl"
                          className={`font-nastaleeq-tight text-base text-right ${
                            isDarkSalon ? 'text-[#CFC7BA]' : 'text-[#4A453D]'
                          }`}
                        >
                          {poem.editorialNoteUr}
                        </p>
                      ) : (
                        <p
                          className={`text-sm leading-relaxed max-w-3xl ${
                            isDarkSalon ? 'text-[#CFC7BA]' : 'text-[#4A453D]'
                          }`}
                        >
                          {poem.editorialNoteEn}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Folio Footer */}
                <div
                  className={`px-7 sm:px-10 py-3.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
                    isDarkSalon
                      ? 'border-white/8 bg-black/20 text-[#9E9587]'
                      : 'border-[#E6DDCC] bg-[#F2ECE0]/55 text-[#70685D]'
                  }`}
                >
                  <span>{poem.themeEn}</span>
                  <span>{poem.sourceNote}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Calligraphic Recitation Modal */}
      {activePoem && (
        <div
          className="fixed inset-0 z-50 bg-black/86 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-poem-title"
          onClick={() => {
            setActivePoem(null);
            setStanzaIndex(null);
          }}
        >
          <div
            className="bg-[#121614] text-[#FAF6EE] border border-[#D4AF6A]/40 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Reader Top Bar */}
            <div className="sticky top-0 z-10 bg-[#121614]/95 backdrop-blur-xs px-6 sm:px-8 py-4 border-b border-white/12 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#BFB6A7]">
                <span className="text-[#D4AF6A] font-semibold">{activePoem.category}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activePoem.collectionEn}</span>
              </div>

              <div className="flex items-center gap-2">
                {activePoem.stanzasUr.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setStanzaIndex((prev) => (prev === null ? 0 : null))}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      stanzaIndex !== null
                        ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0D0C0A]'
                        : 'border-white/20 text-[#FAF6EE] hover:border-[#D4AF6A] hover:text-[#D4AF6A]'
                    }`}
                  >
                    {stanzaIndex !== null ? 'Full Poem' : 'Stanza Spotlight'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCopyPoem(activePoem)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-white/20 text-[#FAF6EE] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedId === activePoem.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#6FD09E]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePoem(null);
                    setStanzaIndex(null);
                  }}
                  aria-label="Close poetry reader"
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/20 text-[#FAF6EE] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Candlelit Diwan Centerpiece */}
            <div className="px-6 sm:px-12 py-10">
              <div className="text-center pb-8 border-b border-white/12">
                <h3
                  id="reader-poem-title"
                  dir="rtl"
                  className="font-nastaleeq text-3xl sm:text-5xl text-[#D4AF6A]"
                >
                  {activePoem.titleUr}
                </h3>
                <p className="mt-2 font-serif text-xl sm:text-2xl text-[#FAF6EE]">
                  {activePoem.titleEn}
                </p>
                <p className="mt-1 text-xs tracking-wider uppercase text-[#9E9587]">
                  Saghir Tabessum · {activePoem.year}
                </p>

                <div className="mt-5 inline-flex items-center p-1 bg-white/[0.04] border border-white/12">
                  {(
                    [
                      { id: 'standard', label: 'Standard' },
                      { id: 'large', label: 'Large' },
                      { id: 'xlarge', label: 'Extra Large' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFontScale(opt.id)}
                      className={`px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        fontScale === opt.id
                          ? 'bg-[#D4AF6A] text-[#0D0C0A]'
                          : 'text-[#CFC7BA] hover:text-[#FAF6EE]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verses (Full or Stanza-by-Stanza Spotlight) */}
              {stanzaIndex !== null ? (
                <div className="my-12 text-center">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF6A] mb-6 tabular-nums">
                    Stanza {stanzaIndex + 1} of {activePoem.stanzasUr.length}
                  </p>
                  <div dir="rtl" className="space-y-2">
                    {activePoem.stanzasUr[stanzaIndex].map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className="font-nastaleeq text-3xl sm:text-4xl text-[#FAF6EE]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setStanzaIndex(
                          (prev) =>
                            ((prev ?? 0) - 1 + activePoem.stanzasUr.length) %
                            activePoem.stanzasUr.length
                        )
                      }
                      className="px-4 py-2 text-xs border border-white/20 hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors"
                    >
                      Previous Stanza
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setStanzaIndex((prev) => ((prev ?? 0) + 1) % activePoem.stanzasUr.length)
                      }
                      className="px-4 py-2 text-xs bg-[#D4AF6A] text-[#0D0C0A] hover:bg-[#E7C98A] font-semibold transition-colors"
                    >
                      Next Stanza
                    </button>
                  </div>
                </div>
              ) : (
                <div dir="rtl" className="my-10 space-y-8 text-center">
                  {activePoem.stanzasUr.map((stanza, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      {stanza.map((line, lIdx) => (
                        <p
                          key={lIdx}
                          className={`font-nastaleeq text-[#FAF6EE] ${FONT_SIZE_CLASS[fontScale]}`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-7 border-t border-white/12 space-y-3">
                <p className="text-xs italic font-serif text-[#A9A091]">
                  {activePoem.transliterationSnippet}
                </p>
                <p className="text-sm text-[#CFC7BA] leading-relaxed">
                  {activePoem.editorialNoteEn}
                </p>
              </div>
            </div>

            {/* Reader Footer Navigation */}
            <div className="px-6 sm:px-8 py-4 border-t border-white/12 bg-black/30 flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigateModalPoem(-1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE] hover:text-[#D4AF6A] py-1.5 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Poem</span>
              </button>

              <button
                type="button"
                onClick={() => navigateModalPoem(1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF6EE] hover:text-[#D4AF6A] py-1.5 whitespace-nowrap shrink-0"
              >
                <span>Next Poem</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
