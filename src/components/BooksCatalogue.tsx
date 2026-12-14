import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ExternalLink, RotateCcw, Search, Upload, X } from 'lucide-react';
import { BOOKS_CATALOGUE, type BookCategory, type BookEntry } from '../data/books';
import type { ScriptMode } from '../data/poetProfile';

interface BooksCatalogueProps {
  scriptMode: ScriptMode;
  customCovers: Record<string, string>;
  onUploadBookCover: (bookId: string, file: File) => void;
  onResetBookCover: (bookId: string) => void;
}

type FilterOption = 'All' | BookCategory | 'APNAORG';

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

  const filterTabs: { id: FilterOption; label: string }[] = [
    { id: 'All', label: 'All 11 Works' },
    { id: 'Pakistan Edition', label: 'Pakistan Editions' },
    { id: 'India Edition', label: 'India Editions' },
    { id: 'Cross-Border', label: 'Cross-Border' },
    { id: 'Research & Criticism', label: 'Research & Criticism' },
    { id: 'APNAORG', label: 'APNAORG Archive' },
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
    <section id="books" className="py-16 lg:py-24 bg-[#F3EDE2]/55 border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C5]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6B26] mb-2">
              02. Complete Bibliography · 11 Published Volumes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171614]">
              Books &amp; Literary Works Catalogue
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B4740] leading-relaxed">
              Eleven creative and critical editions spanning Shahmukhi and Gurmukhi scripts, linked with Saghir Tabessum’s Urdu Wikipedia book articles and the APNAORG.COM archive. Select any volume to read its full introduction or attach a photographed book cover.
            </p>
          </div>

          {scriptMode === 'ur' && (
            <p dir="rtl" className="font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26] shrink-0">
              صغیر تبسم کی گیارہ مطبوعہ تصانیف
            </p>
          )}
        </div>

        {/* Filter Controls + Search Bar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter bibliography by edition"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE2D3] border border-[#DFD5C5]"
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
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A6B26] ${
                    isActive
                      ? 'bg-[#171614] text-[#FBF8F3]'
                      : 'text-[#4B4740] hover:text-[#171614]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#6E685E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, Urdu, ISBN..."
              aria-label="Search books by title, script, or ISBN"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FBF8F3] border border-[#D8CEBC] text-[#171614] placeholder:text-[#8A8276] focus:outline-none focus:border-[#9A6B26] transition-colors"
            />
          </div>
        </div>

        {/* Count Line — Clean Unboxed Metadata */}
        <div className="mt-5 flex items-center justify-between text-xs text-[#6E685E]">
          <span className="tabular-nums">
            Showing {filteredBooks.length} of {BOOKS_CATALOGUE.length} catalogued volumes
          </span>
          <a
            href="https://ur.wikipedia.org/wiki/%D8%B5%D8%BA%DB%8C%D8%B1_%D8%AA%D8%A8%D8%B3%D9%85"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#9A6B26] hover:text-[#171614] transition-colors"
          >
            <span>Urdu Wikipedia Master Index</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* 11-Book Grid */}
        {filteredBooks.length === 0 ? (
          <div className="mt-10 py-14 text-center border border-[#DFD5C5] bg-[#FBF8F3]">
            <p className="font-serif text-2xl text-[#171614]">No matching volumes found</p>
            <p className="mt-2 text-sm text-[#6E685E]">
              Try clearing your search term or viewing all eleven published works.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 text-xs font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors"
            >
              Show All 11 Books
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredBooks.map((book) => {
              const coverImage = customCovers[book.id] || book.coverSrc;
              return (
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
                  aria-label={`Open monograph details for ${book.titleEn}`}
                  className="group cursor-pointer bg-[#FBF8F3] border border-[#DFD5C5] hover:border-[#9A6B26] transition-colors duration-200 flex flex-col focus-visible:outline-2 focus-visible:outline-[#9A6B26]"
                >
                  {/* Bespoke Book Jacket / Uploaded Cover Preview */}
                  <div className="relative h-60 overflow-hidden border-b border-[#E2D9C9]">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={`Book cover of ${book.titleEn} by Saghir Tabessum`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div
                        className="w-full h-full p-6 flex flex-col justify-between relative"
                        style={{
                          backgroundColor: book.coverPalette.bg,
                          color: book.coverPalette.text,
                        }}
                      >
                        {/* Architectural Book Spine Binding Detail */}
                        <div
                          className="absolute inset-y-0 left-0 w-3.5 opacity-35"
                          style={{ backgroundColor: '#000000' }}
                          aria-hidden="true"
                        />
                        <div
                          className="absolute inset-3.5 border pointer-events-none opacity-45"
                          style={{ borderColor: book.coverPalette.accent }}
                          aria-hidden="true"
                        />

                        <div className="relative flex items-center justify-between pl-2 text-[11px] font-mono tracking-wider opacity-85 tabular-nums">
                          <span>VOL. {book.volumeNumber}</span>
                          <span style={{ color: book.coverPalette.accent }}>{book.year}</span>
                        </div>

                        <div className="relative pl-2 text-center my-auto py-2">
                          <p
                            dir="rtl"
                            className="font-nastaleeq-tight text-2xl sm:text-[1.65rem] leading-relaxed"
                            style={{ color: book.coverPalette.text }}
                          >
                            {book.titleUr}
                          </p>
                          <p
                            className="mt-1 font-serif text-sm italic opacity-85 line-clamp-1"
                            style={{ color: book.coverPalette.accent }}
                          >
                            {book.titleEn}
                          </p>
                        </div>

                        <div className="relative pl-2 flex items-center justify-between text-[10px] tracking-[0.14em] uppercase opacity-75">
                          <span>Saghir Tabessum</span>
                          {book.isbn ? (
                            <span className="font-mono tabular-nums">ISBN</span>
                          ) : (
                            <span>{book.apnaorgListed ? 'APNAORG' : 'Monograph'}</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Body — Clean Unboxed Metadata (Zero Pills) */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6E685E]">
                        <span className="font-mono tabular-nums text-[#9A6B26]">
                          No. {book.volumeNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{book.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{book.year}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#171614] group-hover:text-[#9A6B26] transition-colors">
                        {book.titleEn}
                      </h3>

                      <p
                        dir="rtl"
                        className="mt-1 font-nastaleeq-tight text-xl text-[#4B4740] text-right"
                      >
                        {book.titleUr}
                      </p>

                      {book.awardHighlight && (
                        <p className="mt-2.5 text-xs font-medium text-[#1E4438]">
                          Award: {book.awardHighlight}
                        </p>
                      )}

                      {scriptMode === 'ur' ? (
                        <p
                          dir="rtl"
                          className="mt-3 font-nastaleeq-tight text-base text-[#4B4740] text-right line-clamp-3"
                        >
                          {book.synopsisUr}
                        </p>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-[#4B4740] line-clamp-3">
                          {book.synopsisEn}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#ECE4D5] flex items-center justify-between text-xs">
                      <span className="font-mono text-[#6E685E] tabular-nums truncate max-w-[65%]">
                        {book.isbn ? `ISBN ${book.isbn}` : book.editionScript}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#171614] group-hover:text-[#9A6B26] whitespace-nowrap shrink-0">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read Intro</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Book Monograph Detail Modal / Drawer */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 bg-[#171614]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-[#FBF8F3] border border-[#D8CEBC] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-[#FBF8F3]/95 backdrop-blur-xs px-6 sm:px-8 py-4 border-b border-[#E2D9C9] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#6E685E]">
                <span className="font-mono text-[#9A6B26] tabular-nums">
                  Volume {selectedBook.volumeNumber} of 11
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedBook.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedBook.year}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label="Close book details"
                className="inline-flex items-center justify-center w-9 h-9 text-[#171614] hover:text-[#9A6B26] border border-[#E2D9C9] hover:border-[#9A6B26] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Left Cover & Cover Upload Column */}
              <div className="md:col-span-5 flex flex-col">
                <div className="aspect-[3/4] border border-[#D8CEBC] overflow-hidden bg-[#ECE4D5]">
                  {customCovers[selectedBook.id] || selectedBook.coverSrc ? (
                    <img
                      src={customCovers[selectedBook.id] || selectedBook.coverSrc}
                      alt={`Cover of ${selectedBook.titleEn}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-full p-7 flex flex-col justify-between relative"
                      style={{
                        backgroundColor: selectedBook.coverPalette.bg,
                        color: selectedBook.coverPalette.text,
                      }}
                    >
                      <div
                        className="absolute inset-y-0 left-0 w-4 opacity-35 bg-black"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-4 border opacity-45 pointer-events-none"
                        style={{ borderColor: selectedBook.coverPalette.accent }}
                        aria-hidden="true"
                      />
                      <div className="relative pl-2 flex justify-between text-xs font-mono tabular-nums opacity-85">
                        <span>VOL. {selectedBook.volumeNumber}</span>
                        <span style={{ color: selectedBook.coverPalette.accent }}>
                          {selectedBook.year}
                        </span>
                      </div>

                      <div className="relative pl-2 text-center my-auto">
                        <p
                          dir="rtl"
                          className="font-nastaleeq text-3xl leading-relaxed"
                          style={{ color: selectedBook.coverPalette.text }}
                        >
                          {selectedBook.titleUr}
                        </p>
                        <p
                          className="mt-3 font-serif text-base italic"
                          style={{ color: selectedBook.coverPalette.accent }}
                        >
                          {selectedBook.titleEn}
                        </p>
                      </div>

                      <div className="relative pl-2 text-center text-[11px] uppercase tracking-[0.16em] opacity-80">
                        Saghir Tabessum · صغیر تبسم
                      </div>
                    </div>
                  )}
                </div>

                {/* Book Cover Uploader (URL.createObjectURL) */}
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
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload / Swap Book Cover Photo</span>
                  </button>

                  {customCovers[selectedBook.id] && (
                    <button
                      type="button"
                      onClick={() => onResetBookCover(selectedBook.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs text-[#4B4740] border border-[#D8CEBC] hover:border-[#171614] hover:text-[#171614] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restore Typographic Jacket</span>
                    </button>
                  )}
                  <p className="text-[11px] text-[#6E685E] leading-relaxed">
                    Attach your own photographed cover image for instant preview on this monograph.
                  </p>
                </div>
              </div>

              {/* Right Details & Introductions Column */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <h3
                    id="book-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614]"
                  >
                    {selectedBook.titleEn}
                  </h3>
                  <p
                    dir="rtl"
                    className="mt-2 font-nastaleeq text-2xl sm:text-3xl text-[#9A6B26] text-right"
                  >
                    {selectedBook.titleUr}
                  </p>
                  {selectedBook.titleGurmukhi && (
                    <p className="mt-1 text-sm text-[#6E685E]">
                      Gurmukhi Edition Title: {selectedBook.titleGurmukhi}
                    </p>
                  )}

                  {/* Bibliographic Metadata DL */}
                  <dl className="mt-5 divide-y divide-[#E2D9C9] border-y border-[#E2D9C9] text-xs sm:text-sm">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6E685E]">Publication / Status</dt>
                      <dd className="text-[#171614] font-medium text-right">
                        {selectedBook.year} · {selectedBook.publisherNote}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-[#6E685E]">Script &amp; Imprint</dt>
                      <dd className="text-[#171614] text-right">{selectedBook.editionScript}</dd>
                    </div>
                    {selectedBook.isbn && (
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-[#6E685E]">ISBN-13</dt>
                        <dd className="font-mono text-[#171614] tabular-nums">
                          {selectedBook.isbn}
                        </dd>
                      </div>
                    )}
                    {selectedBook.awardHighlight && (
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-[#6E685E]">Recognition</dt>
                        <dd className="text-[#1E4438] font-medium text-right">
                          {selectedBook.awardHighlight}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* English & Urdu Literary Introductions */}
                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="text-xs font-medium uppercase tracking-wider text-[#9A6B26] mb-2">
                        Literary Introduction
                      </h4>
                      <p className="text-sm leading-relaxed text-[#2C2925]">
                        {selectedBook.synopsisEn}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#ECE4D5]">
                      <h4
                        dir="rtl"
                        className="font-nastaleeq-tight text-base text-[#9A6B26] text-right mb-1"
                      >
                        تعارفِ کتاب (اردو / پنجابی)
                      </h4>
                      <p
                        dir="rtl"
                        className="font-nastaleeq text-lg text-[#171614] text-right"
                      >
                        {selectedBook.synopsisUr}
                      </p>
                    </div>

                    {selectedBook.excerptUr && (
                      <div className="py-4 border-y border-[#D8CEBC]">
                        <p
                          dir="rtl"
                          className="font-nastaleeq text-xl text-[#171614] text-right"
                        >
                          {selectedBook.excerptUr}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Archival External Links */}
                <div className="pt-4 border-t border-[#E2D9C9] flex flex-wrap items-center gap-4">
                  <a
                    href={selectedBook.urduWikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#171614] text-[#FBF8F3] hover:bg-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Urdu Wikipedia Book Article</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {selectedBook.apnaorgUrl && (
                    <a
                      href={selectedBook.apnaorgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#171614] border border-[#D8CEBC] hover:border-[#9A6B26] hover:text-[#9A6B26] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View on APNAORG.COM</span>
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
