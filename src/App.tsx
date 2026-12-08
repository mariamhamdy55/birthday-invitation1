import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  GalleryVerticalEnd,
  Layers,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS } from './data/birthdayContent';
import { SunburstBackdrop } from './components/SunburstBackdrop';
import { ConfettiBurstOptions, ConfettiCanvas, ConfettiHandle } from './components/ConfettiCanvas';
import {
  CoverChapter,
  DressCodeChapter,
  FinaleChapter,
  GiftChapter,
  InviteChapter,
  LocationChapter,
  PlanChapter,
  WishesChapter,
} from './components/BirthdayChapters';
import { playConfettiBurstSound, playPageFlip } from './utils/celebrationAudio';
import { downloadProjectZip } from './utils/downloadProjectZip';

type ViewMode = 'deck' | 'scroll';

export function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [zipBusy, setZipBusy] = useState(false);

  const confettiRef = useRef<ConfettiHandle | null>(null);
  const touchStartX = useRef<number | null>(null);

  const triggerBurst = useCallback((opts?: ConfettiBurstOptions) => {
    confettiRef.current?.burst(opts);
  }, []);

  const goToChapter = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, nextIndex));
      if (clamped === activeIndex && viewMode === 'deck') return;

      setDirection(clamped >= activeIndex ? 1 : -1);
      setActiveIndex(clamped);

      if (clamped === CHAPTERS.length - 1) {
        playConfettiBurstSound(soundEnabled);
        confettiRef.current?.burst({ x: 0.35, y: 0.55, count: 44 });
        confettiRef.current?.burst({ x: 0.65, y: 0.55, count: 44 });
      } else {
        playPageFlip(soundEnabled);
      }

      if (viewMode === 'scroll') {
        const el = document.getElementById(`chapter-${CHAPTERS[clamped].id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    [activeIndex, soundEnabled, viewMode]
  );

  // Keyboard arrow navigation in deck mode
  useEffect(() => {
    if (viewMode !== 'deck') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToChapter(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToChapter(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goToChapter, viewMode]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (viewMode !== 'deck' || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 55) {
      if (delta < 0 && activeIndex < CHAPTERS.length - 1) {
        goToChapter(activeIndex + 1);
      } else if (delta > 0 && activeIndex > 0) {
        goToChapter(activeIndex - 1);
      }
    }
  };

  const renderChapter = (idx: number) => {
    const shared = {
      soundEnabled,
      onBurst: triggerBurst,
      onNext: () => goToChapter(idx + 1),
      onRestart: () => goToChapter(0),
    };
    switch (idx) {
      case 0:
        return <CoverChapter {...shared} />;
      case 1:
        return <InviteChapter {...shared} />;
      case 2:
        return <PlanChapter {...shared} />;
      case 3:
        return <DressCodeChapter {...shared} />;
      case 4:
        return <GiftChapter {...shared} />;
      case 5:
        return <WishesChapter {...shared} />;
      case 6:
        return <LocationChapter {...shared} />;
      case 7:
        return <FinaleChapter {...shared} />;
      default:
        return <CoverChapter {...shared} />;
    }
  };

  const currentChapter = CHAPTERS[activeIndex];

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden text-[#1c1917]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Live rotating retro crimson & cream sunburst */}
      <SunburstBackdrop energetic={activeIndex === CHAPTERS.length - 1} />

      {/* Confetti & floating hearts particle layer */}
      <ConfettiCanvas ref={confettiRef} />

      {/* Minimal 3-Zone Editorial Top Bar */}
      <header className="fixed left-0 right-0 top-0 z-30 border-b border-[#1c1917]/15 bg-[#faf5e8]/92 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left Wordmark */}
          <button
            type="button"
            onClick={() => goToChapter(0)}
            className="font-display-retro shrink-0 cursor-pointer text-base font-extrabold tracking-tight text-[#c93b3b] sm:text-lg"
          >
            25th Celebration
          </button>

          {/* Center Chapter Jump Links */}
          <nav
            aria-label="Birthday invitation chapters"
            className="hidden items-center gap-4 lg:flex"
          >
            {CHAPTERS.map((chap) => {
              const isActive = chap.index === activeIndex;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => goToChapter(chap.index)}
                  className={`relative cursor-pointer py-1 text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#c93b3b]'
                      : 'text-[#1c1917]/70 hover:text-[#1c1917]'
                  }`}
                >
                  {chap.title}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#c93b3b]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: View Mode + Download Zip + Sound */}
          <div className="flex shrink-0 items-center gap-2">
            

            <button
              type="button"
              onClick={() => {
                const nextMode = viewMode === 'deck' ? 'scroll' : 'deck';
                setViewMode(nextMode);
                playPageFlip(soundEnabled);
              }}
              title={
                viewMode === 'deck'
                  ? 'Switch to full scrollable booklet'
                  : 'Switch to slide deck view'
              }
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#1c1917]/25 bg-[#faf5e8] px-2.5 py-1.5 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#c93b3b] hover:text-[#c93b3b]"
            >
              {viewMode === 'deck' ? (
                <>
                  <GalleryVerticalEnd className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Scroll All</span>
                </>
              ) : (
                <>
                  <Layers className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Slide View</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? 'Mute celebration sounds' : 'Enable celebration sounds'}
              className="inline-flex cursor-pointer items-center justify-center border border-[#1c1917]/25 bg-[#faf5e8] p-1.5 text-[#1c1917] transition-colors hover:border-[#c93b3b] hover:text-[#c93b3b]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#c93b3b]" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-60" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Stage */}
      {viewMode === 'deck' ? (
        <main className="relative z-10 flex min-h-screen flex-col items-center justify-center pb-24 pt-20">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={currentChapter.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 48, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -48, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 230, damping: 24 }}
              className="w-full"
            >
              {renderChapter(activeIndex)}
            </motion.section>
          </AnimatePresence>

          {/* Bottom Deck Navigation Dock */}
          <div className="fixed bottom-4 left-0 right-0 z-30 flex justify-center px-4">
            <div className="flex items-center gap-3 border-2 border-[#1c1917] bg-[#faf5e8]/95 px-3 py-2 shadow-[4px_4px_0_#1c1917] backdrop-blur-sm sm:gap-4 sm:px-4">
              <button
                type="button"
                onClick={() => goToChapter(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous page"
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1c1917] transition-colors hover:text-[#c93b3b] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-1.5">
                {CHAPTERS.map((chap) => {
                  const isActive = chap.index === activeIndex;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => goToChapter(chap.index)}
                      aria-label={`Go to ${chap.title}`}
                      className={`h-2.5 cursor-pointer rounded-full transition-all ${
                        isActive
                          ? 'w-6 bg-[#c93b3b]'
                          : 'w-2.5 bg-[#1c1917]/25 hover:bg-[#1c1917]/55'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="font-mono-tabular hidden text-xs font-semibold text-[#57493a] sm:inline">
                {currentChapter.shortLabel} / 08
              </span>

              <button
                type="button"
                onClick={() => goToChapter(activeIndex + 1)}
                disabled={activeIndex === CHAPTERS.length - 1}
                aria-label="Next page"
                className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1c1917] transition-colors hover:text-[#c93b3b] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </main>
      ) : (
        <main className="relative z-10 flex flex-col items-center gap-16 pb-20 pt-24 sm:gap-24">
          {CHAPTERS.map((chap) => (
            <section
              key={chap.id}
              id={`chapter-${chap.id}`}
              className="flex w-full justify-center"
            >
              {renderChapter(chap.index)}
            </section>
          ))}
        </main>
      )}
    </div>
  );
}

export default App;
