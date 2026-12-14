import { useEffect, useMemo, useState } from 'react';
import { BookOpenText, Check, ChevronLeft, ChevronRight, Copy, X } from 'lucide-react';
import { POETRY_ANTHOLOGY, type PoemCategory, type PoemEntry } from '../data/poetry';
import type { ScriptMode } from '../data/poetProfile';

interface PoetryAnthologyProps {
  scriptMode: ScriptMode;
}

type FontScale = 'standard' | 'large' | 'xlarge';

const FONT_SIZE_CLASS: Record<FontScale, string> = {
  standard: 'text-xl sm:text-2xl',
  large: 'text-2xl sm:text-[1.75rem]',
  xlarge: 'text-[1.75rem] sm:text-[2.15rem]',
};

export function PoetryAnthology({ scriptMode }: PoetryAnthologyProps) {
  const [category, setCategory] = useState<'All' | PoemCategory>('All');
  const [fontScale, setFontScale] = useState<FontScale>('large');
  const [showNotes, setShowNotes] = useState(true);
  const [activePoem, setActivePoem] = useState<PoemEntry | null>(null);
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
      if (e.key === 'Escape') setActivePoem(null);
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
      // Fallback ignored gracefully in restricted clipboard contexts
    }
  };

  const navigateModalPoem = (delta: number) => {
    if (!activePoem) return;
    const idx = POETRY_ANTHOLOGY.findIndex((p) => p.id === activePoem.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + POETRY_ANTHOLOGY.length) % POETRY_ANTHOLOGY.length;
    setActivePoem(POETRY_ANTHOLOGY[nextIdx]);
  };

  return (
    <section id="poetry" className="py-16 lg:py-24 border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2D9C9]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-2">
              03. Punjabi Poetry Anthology · Jameel Noori Nastaleeq
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171614]">
              Selected Shahmukhi Verses
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B4740] leading-relaxed">
              Presented right-to-left in calligraphic Jameel Noori Nastaleeq with Noto Nastaliq Urdu rendering, adjustable reading scale, and editorial transliteration notes. Structured for seamless expansion from PunjabFolk and published editions.
            </p>
          </div>

          <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26] shrink-0">
            مُنتخب پنجابی کلام — جمیل نوری نستعلیق
          </p>
        </div>

        {/* Reading Controls Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter poetry by form"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EDE2] border border-[#E2D9C9]"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A6B26] ${
                  category === cat
                    ? 'bg-[#171614] text-[#FBF8F3]'
                    : 'text-[#4B4740] hover:text-[#171614]'
                }`}
              >
                {cat === 'All' ? 'All Verses' : cat}
              </button>
            ))}
          </div>

          {/* Font Size & Transliteration Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6E685E]">Nastaleeq Size</span>
              <div
                role="group"
                aria-label="Adjust Nastaleeq poetry font size"
                className="inline-flex items-center p-1 bg-[#F3EDE2] border border-[#E2D9C9]"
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
                        ? 'bg-[#171614] text-[#FBF8F3]'
                        : 'text-[#4B4740] hover:text-[#171614]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              aria-pressed={showNotes}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                showNotes
                  ? 'border-[#9A6B26] text-[#9A6B26] bg-[#9A6B26]/5'
                  : 'border-[#D8CEBC] text-[#4B4740] hover:text-[#171614]'
              }`}
            >
              {showNotes ? 'Hide Transliteration & Notes' : 'Show Transliteration & Notes'}
            </button>
          </div>
        </div>

        {/* Poetry Anthology Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPoems.map((poem) => {
            const isFeatured = Boolean(poem.featured && category === 'All');
            return (
              <article
                key={poem.id}
                className={`bg-[#FBF8F3] border border-[#DFD5C5] flex flex-col justify-between ${
                  isFeatured ? 'lg:col-span-2 bg-[#F7F2E8]' : ''
                }`}
              >
                <div className="p-7 sm:p-9">
                  {/* Top Metadata Line (Zero Pills) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E2D9C9]">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E685E]">
                      <span className="font-medium text-[#9A6B26]">{poem.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{poem.collectionEn}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopyPoem(poem)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#4B4740] hover:text-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
                      >
                        {copiedId === poem.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1E4438]" />
                            <span className="text-[#1E4438]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Verse</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivePoem(poem)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
                      >
                        <BookOpenText className="w-3.5 h-3.5" />
                        <span>Reader View</span>
                      </button>
                    </div>
                  </div>

                  {/* Bilingual Title Lockup */}
                  <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614]">
                      {poem.titleEn}
                    </h3>
                    <p
                      dir="rtl"
                      className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26] text-right"
                    >
                      {poem.titleUr}
                    </p>
                  </div>

                  {/* Calligraphic Punjabi Verses */}
                  <div
                    dir="rtl"
                    className={`mt-7 space-y-6 text-right ${
                      isFeatured ? 'grid grid-cols-1 lg:grid-cols-2 lg:gap-10 lg:space-y-0' : ''
                    }`}
                  >
                    {poem.stanzasUr.map((stanza, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        {stanza.map((line, lIdx) => (
                          <p
                            key={lIdx}
                            className={`font-nastaleeq text-[#171614] ${FONT_SIZE_CLASS[fontScale]}`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Optional Transliteration & Literary Commentary */}
                  {showNotes && (
                    <div className="mt-8 pt-6 border-t border-[#E2D9C9] space-y-3">
                      <p className="text-xs italic font-serif text-[#6E685E] leading-relaxed">
                        Transliteration: {poem.transliterationSnippet}
                      </p>
                      {scriptMode === 'ur' ? (
                        <p
                          dir="rtl"
                          className="font-nastaleeq-tight text-base text-[#4B4740] text-right"
                        >
                          {poem.editorialNoteUr}
                        </p>
                      ) : (
                        <p className="text-sm text-[#4B4740] leading-relaxed max-w-3xl">
                          {poem.editorialNoteEn}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Quiet Footer Provenance */}
                <div className="px-7 sm:px-9 py-3.5 border-t border-[#ECE4D5] bg-[#F3EDE2]/45 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E685E]">
                  <span>Theme: {poem.themeEn}</span>
                  <span>{poem.sourceNote}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Calligraphic Poetry Reader Modal */}
      {activePoem && (
        <div
          className="fixed inset-0 z-50 bg-[#171614]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-poem-title"
          onClick={() => setActivePoem(null)}
        >
          <div
            className="bg-[#FBF8F3] border border-[#D8CEBC] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reader Sticky Top Bar */}
            <div className="sticky top-0 z-10 bg-[#FBF8F3]/95 backdrop-blur-xs px-6 sm:px-8 py-4 border-b border-[#E2D9C9] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#6E685E]">
                <span className="text-[#9A6B26] font-medium">{activePoem.category}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activePoem.collectionEn}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyPoem(activePoem)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#D8CEBC] text-[#171614] hover:border-[#9A6B26] hover:text-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedId === activePoem.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E4438]" />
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
                  onClick={() => setActivePoem(null)}
                  aria-label="Close poetry reader"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#D8CEBC] text-[#171614] hover:border-[#9A6B26] hover:text-[#9A6B26] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Reader Content */}
            <div className="px-6 sm:px-12 py-10">
              <div className="text-center pb-8 border-b border-[#E2D9C9]">
                <h3
                  id="reader-poem-title"
                  dir="rtl"
                  className="font-nastaleeq text-3xl sm:text-4xl text-[#9A6B26]"
                >
                  {activePoem.titleUr}
                </h3>
                <p className="mt-2 font-serif text-xl sm:text-2xl text-[#171614]">
                  {activePoem.titleEn}
                </p>
                <p className="mt-1 text-xs text-[#6E685E]">
                  Saghir Tabessum (صغیر تبسم) · {activePoem.year}
                </p>

                {/* Inline Size Switcher inside Reader */}
                <div className="mt-5 inline-flex items-center p-1 bg-[#F3EDE2] border border-[#E2D9C9]">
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
                          ? 'bg-[#171614] text-[#FBF8F3]'
                          : 'text-[#4B4740] hover:text-[#171614]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Centered / RTL Calligraphic Stanzas */}
              <div dir="rtl" className="my-10 space-y-8 text-center">
                {activePoem.stanzasUr.map((stanza, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    {stanza.map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className={`font-nastaleeq text-[#171614] ${FONT_SIZE_CLASS[fontScale]}`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Editorial Note */}
              <div className="pt-7 border-t border-[#E2D9C9] space-y-3">
                <p className="text-xs italic font-serif text-[#6E685E]">
                  {activePoem.transliterationSnippet}
                </p>
                <p className="text-sm text-[#4B4740] leading-relaxed">
                  {activePoem.editorialNoteEn}
                </p>
              </div>
            </div>

            {/* Reader Navigation Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-[#E2D9C9] bg-[#F3EDE2]/60 flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigateModalPoem(-1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171614] hover:text-[#9A6B26] py-1.5 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Poem</span>
              </button>

              <button
                type="button"
                onClick={() => navigateModalPoem(1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171614] hover:text-[#9A6B26] py-1.5 whitespace-nowrap shrink-0"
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
