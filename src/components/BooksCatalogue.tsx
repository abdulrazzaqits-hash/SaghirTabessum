import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, ExternalLink, RotateCcw, Search, Upload, X } from 'lucide-react';
import { motion } from 'motion/react';
import { BOOKS_CATALOGUE, type BookCategory, type BookEntry } from '../data/books';
import type { ScriptMode } from '../data/poetProfile';

interface BooksCatalogueProps {
  scriptMode: ScriptMode;
  customCovers: Record<string, string>;
  onUploadBookCover: (bookId: string, file: File) => void;
  onResetBookCover: (bookId: string) => void;
}

type FilterOption = 'All' | BookCategory | 'APNAORG';

function HardcoverArtwork({
  book,
  customCover,
  size = 'card',
}: {
  book: BookEntry;
  customCover?: string;
  size?: 'card' | 'spotlight' | 'modal';
}) {
  const heightClass =
    size === 'modal'
      ? 'aspect-[3/4] w-full'
      : size === 'spotlight'
        ? 'w-44 sm:w-48 h-64 sm:h-72 shrink-0'
        : 'w-44 h-60 mx-auto';

  return (
    <div className={`book-hardcover ${heightClass} overflow-hidden select-none`}>
      {customCover ? (
        <img
          src={customCover}
          alt={`Cover of ${book.titleEn} by Saghir Tabessum`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full p-4 sm:p-5 flex flex-col justify-between relative"
          style={{
            backgroundColor: book.coverPalette.bg,
            color: book.coverPalette.text,
          }}
        >
          {/* Realistic Bound Spine Groove */}
          <div
            className="absolute inset-y-0 left-0 w-4"
            style={{
              background: `linear-gradient(90deg, ${book.coverPalette.spine} 0%, rgba(0,0,0,0.45) 70%, rgba(255,255,255,0.08) 100%)`,
            }}
            aria-hidden="true"
          />
          {/* Double Gilded Foil Border */}
          <div
            className="absolute inset-2.5 left-5 border pointer-events-none opacity-55"
            style={{ borderColor: book.coverPalette.accent }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-3.5 left-6 border pointer-events-none opacity-25"
            style={{ borderColor: book.coverPalette.accent }}
            aria-hidden="true"
          />

          {/* Top Foil Header */}
          <div className="relative pl-3 flex items-center justify-between text-[10px] font-mono tracking-widest opacity-85 tabular-nums">
            <span>NO. {book.volumeNumber}</span>
            <span style={{ color: book.coverPalette.accent }}>{book.year}</span>
          </div>

          {/* Center Calligraphic Title */}
          <div className="relative pl-3 text-center my-auto px-1">
            <p
              dir="rtl"
              className={`font-nastaleeq-tight leading-relaxed ${
                size === 'modal' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-[1.35rem]'
              }`}
              style={{ color: book.coverPalette.text }}
            >
              {book.titleUr}
            </p>
            <div
              className="w-8 h-px mx-auto my-2 opacity-60"
              style={{ backgroundColor: book.coverPalette.accent }}
              aria-hidden="true"
            />
            <p
              className="font-serif italic text-xs sm:text-[13px] line-clamp-2 opacity-90"
              style={{ color: book.coverPalette.accent }}
            >
              {book.titleEn}
            </p>
          </div>

          {/* Bottom Imprint */}
          <div className="relative pl-3 text-center text-[9px] tracking-[0.18em] uppercase opacity-75">
            Saghir Tabessum
          </div>
        </div>
      )}
    </div>
  );
}

export function BooksCatalogue({
  scriptMode,
  customCovers,
  onUploadBookCover,
  onResetBookCover,
}: BooksCatalogueProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookEntry | null>(null);
  const coverFileInputRef = useRef<HTMLInputElement>(null);

  const leadAutobiography = BOOKS_CATALOGUE[0];
  const flagshipBooks = useMemo(
    () => [BOOKS_CATALOGUE[1], BOOKS_CATALOGUE[2]],
    []
  );

  const filterTabs: { id: FilterOption; label: string }[] = [
    { id: 'All', label: 'All 11 Volumes' },
    { id: 'India Edition', label: 'India Editions' },
    { id: 'Pakistan Edition', label: 'Pakistan Editions' },
    { id: 'Cross-Border', label: 'Cross-Border' },
    { id: 'Research & Criticism', label: 'Research & Criticism' },
    { id: 'APNAORG', label: 'Digital Archive' },
  ];

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS_CATALOGUE.filter((book) => {
      const matchesFilter =
        activeFilter === 'All'
          ? true
          : activeFilter === 'APNAORG'
            ? Boolean(book.apnaorgListed)
            : book.category === activeFilter;

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        book.titleEn.toLowerCase().includes(q) ||
        book.titleUr.includes(q) ||
        (book.titleGurmukhi && book.titleGurmukhi.includes(q)) ||
        (book.isbn && book.isbn.toLowerCase().includes(q)) ||
        book.year.toLowerCase().includes(q) ||
        book.publicationOrigin.toLowerCase().includes(q) ||
        book.synopsisEn.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, searchQuery]);

  useEffect(() => {
    if (!selectedBook) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBook(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedBook]);

  const handleCoverInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedBook) {
      onUploadBookCover(selectedBook.id, file);
    }
    e.target.value = '';
  };

  return (
    <section
      id="books"
      className="py-20 lg:py-28 bg-[#100F0D] text-[#FAF6EE] obsidian-stage-glow border-b border-[#D4AF6A]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-9 border-b border-white/12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF6A] mb-3">
              02 · Complete Bibliography · Eleven Published Volumes
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF6EE]">
              The Collected Works
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#BFB6A7] leading-relaxed">
              Eleven books spanning autobiography, Punjabi poetry, cross-border anthologies, and regional literary history—featuring his November 2026 autobiography <em>Rail Gaddi</em>, the 2026 India edition <em>Sakht Saza Ton Baad</em>, and the national award–winning <em>Urdu Bolan Waliye Kuriye</em>.
            </p>
          </div>

          {scriptMode === 'ur' && (
            <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#D4AF6A] shrink-0">
              صغیر تبسم کی گیارہ مطبوعہ تصانیف
            </p>
          )}
        </motion.div>

        {/* Lead Spotlight: Latest November 2026 Autobiography — Rail Gaddi */}
        {leadAutobiography && (
          <div
            onClick={() => setSelectedBook(leadAutobiography)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedBook(leadAutobiography);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect featured autobiography ${leadAutobiography.titleEn}`}
            className="mt-10 group cursor-pointer bg-gradient-to-br from-[#1B1712] to-[#13110E] border border-[#D4AF6A]/45 hover:border-[#D4AF6A] transition-colors duration-200 p-7 sm:p-10 flex flex-col md:flex-row items-center md:items-start gap-8 lg:gap-10 focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
          >
            <div className="pr-3 shrink-0">
              <HardcoverArtwork
                book={leadAutobiography}
                customCover={customCovers[leadAutobiography.id] || leadAutobiography.coverSrc}
                size="spotlight"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
                {leadAutobiography.featuredBadge}
              </p>

              <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF6EE] group-hover:text-[#D4AF6A] transition-colors">
                  {leadAutobiography.titleEn}
                </h3>
                <p dir="rtl" className="font-nastaleeq text-3xl text-[#D4AF6A] sm:text-right">
                  {leadAutobiography.titleUr}
                </p>
              </div>

              <p className="mt-2.5 text-xs text-[#BFB6A7]">
                {leadAutobiography.publisherNote} · {leadAutobiography.publicationOrigin}
                {leadAutobiography.isbn ? ` · ISBN ${leadAutobiography.isbn}` : ''}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#DFD7CA] max-w-3xl">
                {scriptMode === 'ur' ? (
                  <span dir="rtl" className="block font-nastaleeq-tight text-lg text-right">
                    {leadAutobiography.synopsisUr}
                  </span>
                ) : (
                  leadAutobiography.synopsisEn
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D4AF6A] group-hover:text-[#FAF6EE] transition-colors">
                  <span>Open Autobiography Monograph</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                {leadAutobiography.apnaorgUrl && (
                  <a
                    href={leadAutobiography.apnaorgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CFC7BA] hover:text-[#D4AF6A] underline underline-offset-4 transition-colors"
                  >
                    <span>Read on APNAORG</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Dual Spotlight: 2026 India Poetry Edition & 2024 National Award Winner */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-7">
          {flagshipBooks.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedBook(book);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect featured book ${book.titleEn}`}
              className="group cursor-pointer bg-[#171512] border border-[#D4AF6A]/30 hover:border-[#D4AF6A] transition-colors duration-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-7 focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
            >
              <div className="pr-3">
                <HardcoverArtwork
                  book={book}
                  customCover={customCovers[book.id] || book.coverSrc}
                  size="spotlight"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D4AF6A]">
                  {book.featuredBadge || book.publicationOrigin}
                </p>

                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#FAF6EE] group-hover:text-[#D4AF6A] transition-colors">
                  {book.titleEn}
                </h3>

                <p
                  dir="rtl"
                  className="mt-1 font-nastaleeq-tight text-2xl text-[#DFD7CA] sm:text-right"
                >
                  {book.titleUr}
                </p>

                <p className="mt-3 text-xs text-[#9E9587]">
                  {book.publicationOrigin}
                  {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#CFC7BA] line-clamp-3">
                  {book.synopsisEn}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D4AF6A] group-hover:text-[#FAF6EE] transition-colors">
                    <span>Open Monograph</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  {book.apnaorgUrl && (
                    <a
                      href={book.apnaorgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CFC7BA] hover:text-[#D4AF6A] underline underline-offset-4 transition-colors"
                    >
                      <span>Read on APNAORG</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Controls + Search Bar */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter bibliography by edition"
            className="flex flex-wrap items-center gap-1 p-1 bg-white/[0.04] border border-white/12"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF6A] ${
                    isActive
                      ? 'bg-[#D4AF6A] text-[#0D0C0A]'
                      : 'text-[#CFC7BA] hover:text-[#FAF6EE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#9E9587] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, India, 2026, ISBN..."
              aria-label="Search books by title, region, year, or ISBN"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#171512] border border-white/15 text-[#FAF6EE] placeholder:text-[#847C70] focus:outline-none focus:border-[#D4AF6A] transition-colors"
            />
          </div>
        </div>

        {/* Clean Unboxed Catalogue Count */}
        <div className="mt-5 flex items-center justify-between text-xs text-[#9E9587]">
          <span className="tabular-nums">
            Showing {filteredBooks.length} of {BOOKS_CATALOGUE.length} published editions
          </span>
          <span className="hidden sm:inline">
            Click any hardcover edition to read its full introduction or attach a photographed cover
          </span>
        </div>

        {/* 11-Book Collector Grid */}
        {filteredBooks.length === 0 ? (
          <div className="mt-10 py-14 text-center border border-white/12 bg-[#161411]">
            <p className="font-serif text-2xl text-[#FAF6EE]">No matching volumes found</p>
            <p className="mt-2 text-sm text-[#9E9587]">
              Clear your search filter to view all eleven published books.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#D4AF6A] text-[#0D0C0A] hover:bg-[#E7C98A] transition-colors"
            >
              Show All 11 Books
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                onClick={() => setSelectedBook(book)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedBook(book);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${book.titleEn}`}
                className="group cursor-pointer bg-[#161411] border border-white/10 hover:border-[#D4AF6A]/65 transition-colors duration-200 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#D4AF6A]"
              >
                {/* Velvet Book Pedestal Stage */}
                <div className="pt-8 pb-7 px-6 bg-gradient-to-b from-[#1D1A16] to-[#14120F] border-b border-white/8 flex items-center justify-center">
                  <div className="pr-3">
                    <HardcoverArtwork
                      book={book}
                      customCover={customCovers[book.id] || book.coverSrc}
                      size="card"
                    />
                  </div>
                </div>

                {/* Monograph Card Text */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#9E9587]">
                      <span className="font-mono tabular-nums text-[#D4AF6A]">
                        Vol. {book.volumeNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{book.publicationOrigin}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#FAF6EE] group-hover:text-[#D4AF6A] transition-colors">
                      {book.titleEn}
                    </h3>

                    <p
                      dir="rtl"
                      className="mt-1 font-nastaleeq-tight text-xl text-[#CFC7BA] text-right"
                    >
                      {book.titleUr}
                    </p>

                    {book.awardHighlight && (
                      <p className="mt-2.5 text-xs font-medium text-[#D4AF6A]">
                        {book.awardHighlight}
                      </p>
                    )}

                    {scriptMode === 'ur' ? (
                      <p
                        dir="rtl"
                        className="mt-3 font-nastaleeq-tight text-base text-[#BDB4A6] text-right line-clamp-3"
                      >
                        {book.synopsisUr}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-[#B6AEA0] line-clamp-3">
                        {book.synopsisEn}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                    {book.apnaorgUrl ? (
                      <a
                        href={book.apnaorgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-medium text-[#D4AF6A] hover:text-[#FAF6EE] transition-colors truncate"
                      >
                        <span>APNAORG</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="font-mono text-[#8E8679] tabular-nums truncate max-w-[60%]">
                        {book.isbn ? `ISBN ${book.isbn}` : book.category}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#FAF6EE] group-hover:text-[#D4AF6A] whitespace-nowrap shrink-0">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Details</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Luxury Book Monograph Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-[#FAF6EE] text-[#161412] border border-[#D4AF6A]/45 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-10 bg-[#14120F] text-[#FAF6EE] px-6 sm:px-8 py-4 border-b border-[#D4AF6A]/25 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-[#BFB6A7]">
                <span className="font-mono text-[#D4AF6A] tabular-nums">
                  Volume {selectedBook.volumeNumber} of 11
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedBook.publicationOrigin}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label="Close book details"
                className="inline-flex items-center justify-center w-9 h-9 text-[#FAF6EE] hover:text-[#D4AF6A] border border-white/20 hover:border-[#D4AF6A] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-9">
              {/* Left Cover & Upload Column */}
              <div className="md:col-span-5 flex flex-col">
                <div className="p-5 bg-[#14120F] border border-[#2C2822] flex items-center justify-center">
                  <div className="w-full max-w-[240px] pr-3">
                    <HardcoverArtwork
                      book={selectedBook}
                      customCover={customCovers[selectedBook.id] || selectedBook.coverSrc}
                      size="modal"
                    />
                  </div>
                </div>

                {/* Owner Cover Photo Upload */}
                <div className="mt-4 space-y-2.5">
                  <input
                    ref={coverFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCoverInput}
                    className="hidden"
                    aria-label="Upload photographed book cover"
                  />
                  <button
                    type="button"
                    onClick={() => coverFileInputRef.current?.click()}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase bg-[#161412] text-[#FAF6EE] hover:bg-[#9A6E28] transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Attach Photographed Cover</span>
                  </button>

                  {customCovers[selectedBook.id] && (
                    <button
                      type="button"
                      onClick={() => onResetBookCover(selectedBook.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs text-[#4A453D] border border-[#D8CCB7] hover:border-[#161412] hover:text-[#161412] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restore Hardcover Edition Art</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right Details Column */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <h3
                    id="book-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#161412]"
                  >
                    {selectedBook.titleEn}
                  </h3>
                  <p
                    dir="rtl"
                    className="mt-2 font-nastaleeq text-2xl sm:text-3xl text-[#9A6E28] text-right"
                  >
                    {selectedBook.titleUr}
                  </p>
                  {selectedBook.titleGurmukhi && (
                    <p className="mt-1 text-sm text-[#70685D]">
                      Gurmukhi Title: {selectedBook.titleGurmukhi}
                    </p>
                  )}

                  <dl className="mt-5 divide-y divide-[#E3DAC8] border-y border-[#E3DAC8] text-xs sm:text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#70685D]">Publication</dt>
                      <dd className="text-[#161412] font-medium text-right">
                        {selectedBook.publicationOrigin}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#70685D]">Imprint &amp; Edition</dt>
                      <dd className="text-[#161412] text-right">{selectedBook.publisherNote}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#70685D]">Script</dt>
                      <dd className="text-[#161412] text-right">{selectedBook.editionScript}</dd>
                    </div>
                    {selectedBook.isbn && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#70685D]">ISBN-13</dt>
                        <dd className="font-mono text-[#161412] tabular-nums">
                          {selectedBook.isbn}
                        </dd>
                      </div>
                    )}
                    {selectedBook.awardHighlight && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#70685D]">Distinction</dt>
                        <dd className="text-[#122620] font-semibold text-right">
                          {selectedBook.awardHighlight}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 space-y-5">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6E28] mb-2">
                        Literary Introduction
                      </h4>
                      <p className="text-sm leading-relaxed text-[#2D2924]">
                        {selectedBook.synopsisEn}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E3DAC8]">
                      <h4
                        dir="rtl"
                        className="font-nastaleeq-tight text-base text-[#9A6E28] text-right mb-1"
                      >
                        تعارفِ کتاب
                      </h4>
                      <p dir="rtl" className="font-nastaleeq text-lg text-[#161412] text-right">
                        {selectedBook.synopsisUr}
                      </p>
                    </div>

                    {selectedBook.excerptUr && (
                      <div className="py-4 border-y border-[#D8CCB7]">
                        <p dir="rtl" className="font-nastaleeq text-xl text-[#161412] text-right">
                          {selectedBook.excerptUr}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Reader & Inquiry Actions (Zero Wikipedia/Wikidata ads) */}
                <div className="pt-4 border-t border-[#E3DAC8] flex flex-wrap items-center gap-4">
                  <a
                    href="#invitations"
                    onClick={() => setSelectedBook(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#161412] text-[#FAF6EE] hover:bg-[#9A6E28] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Inquire About Book / Launch</span>
                  </a>

                  {selectedBook.apnaorgUrl && (
                    <a
                      href={selectedBook.apnaorgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#161412] border border-[#D4C8B4] hover:border-[#9A6E28] hover:text-[#9A6E28] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Read Book on APNAORG</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
