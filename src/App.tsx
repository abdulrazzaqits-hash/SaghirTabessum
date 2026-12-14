import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BiographyAndPortrait } from './components/BiographyAndPortrait';
import { BooksCatalogue } from './components/BooksCatalogue';
import { PoetryAnthology } from './components/PoetryAnthology';
import { AwardsSection } from './components/AwardsSection';
import { MushairaInvitationSection } from './components/MushairaInvitationSection';
import { Footer } from './components/Footer';
import { POET_PROFILE, type ScriptMode } from './data/poetProfile';

export default function App() {
  const [scriptMode, setScriptMode] = useState<ScriptMode>('en');
  const [portraitSrc, setPortraitSrc] = useState<string>(POET_PROFILE.portrait.defaultSrc);
  const [isCustomPortrait, setIsCustomPortrait] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [customBookCovers, setCustomBookCovers] = useState<Record<string, string>>({});

  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  const handlePortraitUpload = (file: File) => {
    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(nextUrl);
    setPortraitSrc(nextUrl);
    setIsCustomPortrait(true);
    setPortraitError(false);
  };

  const handleResetPortrait = () => {
    setPortraitSrc(POET_PROFILE.portrait.defaultSrc);
    setIsCustomPortrait(false);
    setPortraitError(false);
  };

  const handleUploadBookCover = (bookId: string, file: File) => {
    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(nextUrl);
    setCustomBookCovers((prev) => ({
      ...prev,
      [bookId]: nextUrl,
    }));
  };

  const handleResetBookCover = (bookId: string) => {
    setCustomBookCovers((prev) => {
      const next = { ...prev };
      delete next[bookId];
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#161412] flex flex-col">
      <Navbar scriptMode={scriptMode} />

      <main className="flex-1">
        <HeroSection
          scriptMode={scriptMode}
          onChangeScriptMode={setScriptMode}
          portraitSrc={portraitSrc}
          portraitError={portraitError}
          onPortraitError={() => setPortraitError(true)}
          onOpenLightbox={() => setLightboxOpen(true)}
        />

        <BiographyAndPortrait
          scriptMode={scriptMode}
          portraitSrc={portraitSrc}
          isCustomPortrait={isCustomPortrait}
          portraitError={portraitError}
          onPortraitUpload={handlePortraitUpload}
          onResetPortrait={handleResetPortrait}
          onPortraitError={() => setPortraitError(true)}
          onOpenLightbox={() => setLightboxOpen(true)}
        />

        <BooksCatalogue
          scriptMode={scriptMode}
          customCovers={customBookCovers}
          onUploadBookCover={handleUploadBookCover}
          onResetBookCover={handleResetBookCover}
        />

        <PoetryAnthology scriptMode={scriptMode} />

        <AwardsSection scriptMode={scriptMode} />

        <MushairaInvitationSection scriptMode={scriptMode} />
      </main>

      <Footer />

      {/* Fullscreen Portrait Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Saghir Tabessum official studio portrait fullscreen view"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#14120F] border border-[#D4AF6A]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/12 text-xs text-[#DFD7CA]">
              <span>
                Saghir Tabessum ({POET_PROFILE.urduName}) · {POET_PROFILE.portrait.capturedAt}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close portrait lightbox"
                className="inline-flex items-center justify-center w-8 h-8 text-[#FAF6EE] hover:text-[#D4AF6A] border border-white/20 hover:border-[#D4AF6A] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[72vh] overflow-hidden bg-black flex items-center justify-center">
              {!portraitError ? (
                <img
                  src={portraitSrc}
                  alt="Saghir Tabessum official studio portrait from GNN News Studios"
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto object-contain"
                />
              ) : (
                <div className="p-12 text-center text-[#FAF6EE]">
                  <p className="font-serif text-2xl">Saghir Tabessum</p>
                  <p className="text-xs text-[#D4AF6A] mt-2">
                    Attach a local portrait in the Press Gallery section.
                  </p>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-white/12 text-xs text-[#AFA698] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-serif italic text-sm text-[#DFD7CA]">
                Official Editorial Portrait — {POET_PROFILE.portrait.capturedAt}
              </span>
              <span className="shrink-0">{POET_PROFILE.portrait.dateCaptured}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
