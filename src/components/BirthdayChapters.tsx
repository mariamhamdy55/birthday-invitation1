import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera,
  CalendarPlus,
  Check,
  Download,
  ExternalLink,
  Heart,
  Music,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  ASSETS,
  DRESS_SWATCHES,
  EVENT_DETAILS,
  PLAN_ITEMS,
  WISHES_SENTENCES,
} from '../data/birthdayContent';
import {
  playBirthdayMelody,
  playConfettiBurstSound,
  playShutterSound,
  playStickerPop,
} from '../utils/celebrationAudio';
import { ConfettiBurstOptions } from './ConfettiCanvas';
import { InteractiveSticker } from './InteractiveSticker';
import { OvalStampStage, ParchmentCardStage } from './ChapterShell';

export interface ChapterSharedProps {
  soundEnabled: boolean;
  onNext?: () => void;
  onRestart?: () => void;
  onBurst: (opts?: ConfettiBurstOptions) => void;
}

function normalizedFromRect(rect: DOMRect): { x: number; y: number } {
  return {
    x: (rect.left + rect.width / 2) / Math.max(window.innerWidth, 1),
    y: (rect.top + rect.height / 2) / Math.max(window.innerHeight, 1),
  };
}

/* ============================================================================
 * PAGE 1: COVER ("Happy Birthday MY FIANCE")
 * ==========================================================================*/
export const CoverChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onNext,
  onBurst,
}) => {
  const [candleLit, setCandleLit] = useState(true);

  return (
    <OvalStampStage
      leftSticker={
        <InteractiveSticker
          src={ASSETS.cakeStars}
          alt="Halftone birthday cake with striped candle and stars"
          baseRotate={-3}
          floatDistance={7}
          delay={0.25}
          reactionText={candleLit ? 'Make a wish! ♡' : 'Candle relit!'}
          onTrigger={(rect) => {
            const nextLit = !candleLit;
            setCandleLit(nextLit);
            playConfettiBurstSound(soundEnabled);
            onBurst({ ...normalizedFromRect(rect), count: 36 });
          }}
        >
          {/* Living flickering candle flame halo atop the cake candle */}
          {candleLit && (
            <span
              aria-hidden="true"
              className="candle-flicker pointer-events-none absolute left-[45%] top-[1%] h-6 w-4 rounded-full bg-[#ff6b4a]/60 blur-[3px] sm:h-8 sm:w-5"
            />
          )}
        </InteractiveSticker>
      }
      rightSticker={
        <InteractiveSticker
          src={ASSETS.catGlasses}
          alt="Halftone cat wearing yellow round glasses and red party hat"
          baseRotate={4}
          floatDistance={9}
          floatDuration={3.8}
          delay={0.35}
          reactionText="Meow! Happy 25th!"
          onTrigger={(rect) => {
            playStickerPop(soundEnabled, 4);
            onBurst({ ...normalizedFromRect(rect), count: 22, heartsOnly: true });
          }}
        />
      }
      footerCta={
        onNext && (
          <motion.button
            type="button"
            onClick={() => {
              playStickerPop(soundEnabled, 2);
              onBurst({ x: 0.5, y: 0.65, count: 28 });
              onNext();
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-[#1c1917] bg-[#faf5e8] px-6 py-2.5 text-sm font-bold tracking-[0.14em] text-[#9e2424] uppercase shadow-[4px_4px_0_#1c1917] transition-colors hover:bg-[#c93b3b] hover:text-[#faf5e8]"
          >
            Open Invitation &gt;&gt;
          </motion.button>
        )
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <h1 className="font-display-retro text-[2.35rem] leading-[0.98] font-extrabold tracking-tight text-[#c93b3b] sm:text-[3.5rem] md:text-[4.25rem]">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="block"
          >
            Happy
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34 }}
            className="block"
          >
            Birthday
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.28em' }}
          animate={{ opacity: 1, letterSpacing: '0.16em' }}
          transition={{ delay: 0.48, duration: 0.5 }}
          className="font-serif-formal mt-4 text-base font-medium tracking-[0.16em] text-[#1c1917] uppercase sm:mt-6 sm:text-xl md:text-2xl"
        >
          MY FIANCE
        </motion.p>
      </motion.div>
    </OvalStampStage>
  );
};

/* ============================================================================
 * PAGE 2: INVITE ("Dear my Fiance")
 * ==========================================================================*/
export const InviteChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onNext,
  onBurst,
}) => {
  return (
    <ParchmentCardStage
      overlays={
        <>
          <div className="absolute -left-5 -top-8 z-20 w-24 sm:-left-14 sm:-top-10 sm:w-36 md:-left-20 md:w-44">
            <InteractiveSticker
              src={ASSETS.cupcakeFlame}
              alt="Halftone frosted cupcake with pink candle flame"
              baseRotate={-4}
              floatDistance={6}
              delay={0.2}
              reactionText="Sweet 25! ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 3);
                onBurst({ ...normalizedFromRect(rect), count: 24 });
              }}
            >
              <span
                aria-hidden="true"
                className="candle-flicker pointer-events-none absolute left-[48%] top-[2%] h-5 w-4 rounded-full bg-[#f43f5e]/55 blur-[4px]"
              />
            </InteractiveSticker>
          </div>

          <div className="absolute -bottom-8 left-1 z-20 w-28 sm:-bottom-10 sm:left-4 sm:w-36 md:left-6 md:w-44">
            <InteractiveSticker
              src={ASSETS.babyHat}
              alt="Childhood photo cutout in teal party hat with happy birthday tag"
              baseRotate={-2}
              floatDistance={7}
              floatDuration={4.6}
              delay={0.32}
              reactionText="Look at this cutie! ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 7);
                onBurst({ ...normalizedFromRect(rect), count: 26, heartsOnly: true });
              }}
            />
          </div>

          <div className="absolute -bottom-10 -right-4 z-20 w-28 sm:-bottom-12 sm:-right-12 sm:w-40 md:-right-16 md:w-48">
            <InteractiveSticker
              src={ASSETS.catWinkPolka}
              alt="Winking halftone cat in red and blue polka party hat"
              baseRotate={5}
              floatDistance={8}
              floatDuration={4.1}
              delay={0.42}
              reactionText="Wink wink ;)"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 5);
                onBurst({ ...normalizedFromRect(rect), count: 20 });
              }}
            />
          </div>
        </>
      }
    >
      <div className="flex min-h-[330px] flex-col justify-between sm:min-h-[380px]">
        <div className="pt-6 text-center sm:pt-4">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="font-display-retro text-[2.2rem] leading-tight font-extrabold text-[#c93b3b] sm:text-[3.25rem]"
          >
            Dear my Fiance
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="mx-auto mt-6 max-w-md text-lg leading-relaxed font-normal text-[#1c1917] sm:mt-8 sm:text-[1.65rem] sm:leading-[1.35]"
          >
            <p>you are invited to celebrate</p>
            <p className="mt-1 font-medium tracking-wide">
              YOUR <span className="font-bold text-[#9e2424]">25<sup className="text-sm sm:text-base">TH</sup></span> BIRTHDAY.
            </p>
          </motion.div>
        </div>

        {/* Exact bottom-right "CONTINUE TO LEARN MORE >>" action */}
        <div className="mt-16 flex justify-end pb-4 pr-20 sm:mt-20 sm:pb-1 sm:pr-28">
          <motion.button
            type="button"
            onClick={() => {
              playStickerPop(soundEnabled, 2);
              onNext?.();
            }}
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="cursor-pointer border-b-2 border-[#1c1917]/50 pb-0.5 text-[11px] font-bold tracking-[0.09em] text-[#1c1917] uppercase transition-colors hover:border-[#c93b3b] hover:text-[#c93b3b] sm:text-xs"
          >
            CONTINUE TO LEARN MORE &gt;&gt;
          </motion.button>
        </div>
      </div>
    </ParchmentCardStage>
  );
};

/* ============================================================================
 * PAGE 3: BIRTHDAY PLAN ("what we gonna do?")
 * ==========================================================================*/
export const PlanChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onBurst,
}) => {
  const [checked, setChecked] = useState<boolean[]>(() => PLAN_ITEMS.map(() => false));
  const [flashPhoto, setFlashPhoto] = useState(false);

  const toggleItem = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const next = [...checked];
    next[idx] = !next[idx];
    setChecked(next);

    if (idx === PLAN_ITEMS.length - 1) {
      playShutterSound(soundEnabled);
      setFlashPhoto(true);
      window.setTimeout(() => setFlashPhoto(false), 380);
      onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 30 });
    } else {
      playStickerPop(soundEnabled, idx);
      if (next[idx]) {
        onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 14 });
      }
    }
  };

  const completedCount = checked.filter(Boolean).length;

  return (
    <ParchmentCardStage
      overlays={
        <>
          {/* Camera flash easter egg for "photooooooos." */}
          <AnimatePresence>
            {flashPhoto && (
              <motion.div
                initial={{ opacity: 0.9 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-0 z-40 bg-white"
              />
            )}
          </AnimatePresence>

          <div className="absolute -left-5 -top-8 z-20 w-24 sm:-left-14 sm:-top-10 sm:w-36 md:-left-20 md:w-44">
            <InteractiveSticker
              src={ASSETS.catPlaidWhiskers}
              alt="Surprised halftone cat in plaid party hat and pink whiskers"
              baseRotate={-3}
              floatDistance={7}
              delay={0.22}
              reactionText="Excited?! Let's go!"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 4);
                onBurst({ ...normalizedFromRect(rect), count: 22 });
              }}
            />
          </div>

          <div className="absolute -right-4 -top-6 z-20 w-24 sm:-right-12 sm:-top-8 sm:w-36 md:-right-16 md:w-44">
            <InteractiveSticker
              src={ASSETS.heartBalloon}
              alt="Glossy halftone crimson heart foil balloon"
              baseRotate={6}
              floatDistance={12}
              floatDuration={3.6}
              delay={0.32}
              reactionText="Lots of love ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 6);
                onBurst({ ...normalizedFromRect(rect), count: 24, heartsOnly: true });
              }}
            />
          </div>
        </>
      }
    >
      <div className="mx-auto max-w-lg pt-3 text-center sm:pt-1">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display-retro text-[2.2rem] leading-tight font-extrabold text-[#c93b3b] sm:text-[3.1rem]"
        >
          Birthday Plan
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          className="font-display-retro mt-2 text-xl font-bold text-[#1c1917] sm:text-[1.65rem]"
        >
          what we gonna do?
        </motion.p>

        <ul className="mx-auto mt-6 max-w-md space-y-2.5 text-left sm:mt-7 sm:space-y-3">
          {PLAN_ITEMS.map((item, idx) => {
            const isDone = checked[idx];
            const isPhoto = idx === PLAN_ITEMS.length - 1;
            return (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.22 + idx * 0.08 }}
              >
                <button
                  type="button"
                  onClick={(e) => toggleItem(idx, e)}
                  className="group flex w-full cursor-pointer items-center gap-3 rounded-md px-2 py-1 text-left transition-colors hover:bg-[#cbb895]/25"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isDone
                        ? 'border-[#c93b3b] bg-[#c93b3b] text-[#faf5e8]'
                        : 'border-[#1c1917]/50 bg-transparent text-transparent group-hover:border-[#c93b3b]'
                    }`}
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span
                    className={`text-base font-bold tracking-tight transition-all sm:text-xl ${
                      isDone ? 'text-[#9e2424] line-through decoration-2' : 'text-[#1c1917]'
                    }`}
                  >
                    {item}
                  </span>
                  {isPhoto && (
                    <Camera className="ml-auto h-4 w-4 text-[#9e2424] opacity-70 transition-transform group-hover:scale-110 group-hover:opacity-100" />
                  )}
                </button>
              </motion.li>
            );
          })}
        </ul>

        <p className="mt-5 text-xs font-medium tracking-wide text-[#57493a]">
          Tap each step to check off our plan ({completedCount}/{PLAN_ITEMS.length})
        </p>
      </div>
    </ParchmentCardStage>
  );
};

/* ============================================================================
 * PAGE 4: DRESS CODE
 * ==========================================================================*/
export const DressCodeChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onBurst,
}) => {
  const [selectedSwatch, setSelectedSwatch] = useState<number>(0);

  return (
    <ParchmentCardStage
      overlays={
        <>
          <div className="absolute -bottom-6 -left-4 z-20 w-24 sm:bottom-6 sm:-left-16 sm:w-36 md:-left-20 md:w-44">
            <InteractiveSticker
              src={ASSETS.catWinkWavy}
              alt="Cheering winking cat wearing red party hat with blue waves"
              baseRotate={-4}
              floatDistance={8}
              delay={0.22}
              reactionText="So stylish!! ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 5);
                onBurst({ ...normalizedFromRect(rect), count: 22 });
              }}
            />
          </div>

          <div className="absolute -right-5 top-10 z-20 w-28 sm:-right-16 sm:top-6 sm:w-40 md:-right-24 md:w-48">
            <InteractiveSticker
              src={ASSETS.balloonsHand}
              alt="Halftone hand holding colorful heart balloons"
              baseRotate={3}
              floatDistance={11}
              floatDuration={3.9}
              delay={0.34}
              reactionText="Celebration time!"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 8);
                onBurst({ ...normalizedFromRect(rect), count: 28, heartsOnly: true });
              }}
            />
          </div>
        </>
      }
    >
      <div className="flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display-retro text-[2.2rem] leading-tight font-extrabold text-[#c93b3b] sm:text-[3.1rem]"
        >
          Dress Code
        </motion.h2>

        {/* Exact extracted burgundy & black outfit cutouts */}
        <div className="mt-4 flex items-end justify-center gap-4 sm:mt-5 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ y: -6, scale: 1.03 }}
            onClick={(e) => {
              playStickerPop(soundEnabled, 3);
              onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 16 });
            }}
            className="cursor-pointer"
          >
            <img
              src={ASSETS.outfitWoman}
              alt="Burgundy long sleeve top paired with black belted A-line maxi skirt"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-52 w-auto object-contain drop-shadow-[0_12px_18px_rgba(28,25,23,0.22)] sm:h-64 md:h-72"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.28, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ y: -6, scale: 1.03 }}
            onClick={(e) => {
              playStickerPop(soundEnabled, 0);
              onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 16 });
            }}
            className="cursor-pointer"
          >
            <img
              src={ASSETS.outfitMan}
              alt="Burgundy quarter-zip sweater over crisp white collar with black trousers and boots"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-52 w-auto object-contain drop-shadow-[0_12px_18px_rgba(28,25,23,0.22)] sm:h-64 md:h-72"
            />
          </motion.div>
        </div>

        {/* Clean interactive fabric swatch selector */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="flex items-center gap-3">
            {DRESS_SWATCHES.map((swatch, idx) => (
              <button
                key={swatch.name}
                type="button"
                onClick={() => {
                  setSelectedSwatch(idx);
                  playStickerPop(soundEnabled, idx + 1);
                }}
                aria-label={swatch.name}
                className={`h-6 w-6 cursor-pointer rounded-full border-2 transition-transform ${
                  selectedSwatch === idx
                    ? 'scale-115 border-[#c93b3b] ring-2 ring-[#c93b3b]/30'
                    : 'border-[#1c1917]/30 hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
          <p className="text-xs font-medium text-[#57493a]">
            <span className="font-bold text-[#1c1917]">{DRESS_SWATCHES[selectedSwatch].name}</span>
            {' — '}
            {DRESS_SWATCHES[selectedSwatch].note}
          </p>
        </div>
      </div>
    </ParchmentCardStage>
  );
};

/* ============================================================================
 * PAGE 5: BIRTHDAY GIFT
 * ==========================================================================*/
export const GiftChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onBurst,
}) => {
  const [giftTapped, setGiftTapped] = useState(0);
  const [walletTapped, setWalletTapped] = useState(0);

  return (
    <ParchmentCardStage
      overlays={
        <>
          <div className="absolute -left-5 -top-8 z-20 w-24 sm:-left-16 sm:-top-10 sm:w-36 md:-left-20 md:w-44">
            <InteractiveSticker
              src={ASSETS.heartBalloon}
              alt="Floating crimson heart balloon"
              baseRotate={-7}
              floatDistance={11}
              delay={0.2}
              reactionText="With love ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 6);
                onBurst({ ...normalizedFromRect(rect), count: 22, heartsOnly: true });
              }}
            />
          </div>

          <div className="absolute -bottom-10 -right-4 z-20 w-28 sm:-bottom-12 sm:-right-14 sm:w-40 md:-right-20 md:w-48">
            <InteractiveSticker
              src={ASSETS.catWinkPolka}
              alt="Winking cat wearing party hat"
              baseRotate={5}
              floatDistance={8}
              delay={0.32}
              reactionText="Secret surprise!"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 4);
                onBurst({ ...normalizedFromRect(rect), count: 20 });
              }}
            />
          </div>
        </>
      }
    >
      <div className="mx-auto max-w-xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display-retro text-center text-[2.2rem] leading-tight font-extrabold text-[#c93b3b] sm:text-[3.1rem]"
        >
          Birthday Gift
        </motion.h2>

        {/* Row 1: Wallet gets the day off -> curly arrow -> navy wallet */}
        <div className="mt-7 grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_auto] sm:gap-5">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 }}
            className="text-base leading-snug font-normal text-[#1c1917] sm:text-xl"
          >
            Your Wallet gets the day off, so whatever we do is on me.
          </motion.p>

          {/* Animated self-drawing curly loop arrow */}
          <svg
            viewBox="0 0 130 68"
            className="mx-auto h-11 w-24 shrink-0 overflow-visible sm:h-14 sm:w-28"
            aria-hidden="true"
          >
            <motion.path
              d="M 6,42 C 28,8 70,6 70,26 C 70,40 52,40 52,25 C 52,8 88,8 118,24"
              fill="none"
              stroke="#1c1917"
              strokeWidth="3.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 106,13 L 122,25 L 103,31 Z"
              fill="#1c1917"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.08 }}
            />
          </svg>

          <motion.button
            type="button"
            onClick={(e) => {
              setWalletTapped((c) => c + 1);
              playConfettiBurstSound(soundEnabled);
              onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 24 });
            }}
            animate={walletTapped > 0 ? { y: [0, -14, 0], rotate: [0, -8, 6, 0] } : undefined}
            whileHover={{ scale: 1.08, rotate: -4 }}
            whileTap={{ scale: 0.92 }}
            className="relative mx-auto w-24 cursor-pointer focus:outline-none sm:w-28"
            aria-label="Navy wallet with cash"
          >
            <img
              src={ASSETS.walletCash}
              alt="Navy wallet with green bills"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-auto w-full object-contain drop-shadow-md"
            />
            {walletTapped > 0 && (
              <span className="mt-1 block text-[11px] font-bold text-[#9e2424]">
                All on me ♡
              </span>
            )}
          </motion.button>
        </div>

        {/* Row 2: Wrapped gift box <- curly arrow <- "Got you something..." */}
        <div className="mt-8 grid grid-cols-1 items-center gap-4 sm:mt-10 sm:grid-cols-[auto_auto_1fr] sm:gap-5">
          <motion.button
            type="button"
            onClick={(e) => {
              setGiftTapped((c) => c + 1);
              playConfettiBurstSound(soundEnabled);
              onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 38 });
            }}
            animate={
              giftTapped > 0
                ? { rotate: [0, -9, 9, -6, 6, 0], scale: [1, 1.12, 1] }
                : { rotate: [0, -1.5, 1.5, 0] }
            }
            transition={
              giftTapped > 0
                ? { duration: 0.55 }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="relative mx-auto w-32 cursor-pointer focus:outline-none sm:w-36"
            aria-label="Red wrapped birthday gift box"
          >
            <img
              src={ASSETS.giftBox}
              alt="Red patterned gift box tied with cream ribbon"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-auto w-full object-contain drop-shadow-md"
            />
            {giftTapped > 0 && (
              <span className="mt-1 block text-[11px] font-bold text-[#9e2424]">
                Wait till 30.12! ✨
              </span>
            )}
          </motion.button>

          <svg
            viewBox="0 0 130 68"
            className="mx-auto h-11 w-24 shrink-0 overflow-visible sm:h-14 sm:w-28"
            aria-hidden="true"
          >
            <motion.path
              d="M 122,30 C 96,52 54,50 54,28 C 54,14 72,14 72,29 C 72,48 36,48 10,24"
              fill="none"
              stroke="#1c1917"
              strokeWidth="3.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 22,19 L 5,21 L 14,35 Z"
              fill="#1c1917"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.25 }}
            />
          </svg>

          <motion.p
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="pr-2 text-base leading-snug font-normal text-[#1c1917] sm:pr-6 sm:text-xl"
          >
            Got you something for your Birthday.. maybe one thing, maybe more, you&apos;ll have to wait and see.
          </motion.p>
        </div>
      </div>
    </ParchmentCardStage>
  );
};

/* ============================================================================
 * PAGE 6: BIRTHDAY WISHES
 * ==========================================================================*/
export const WishesChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onBurst,
}) => {
  const [revealSeed, setRevealSeed] = useState(0);

  return (
    <ParchmentCardStage
      overlays={
        <>
          <div className="absolute -left-4 -top-14 z-20 w-20 sm:-left-20 sm:-top-20 sm:w-34 md:-left-24 md:-top-24 md:w-40">
            <InteractiveSticker
              src={ASSETS.catStripedWhiskers}
              alt="Halftone cat wearing green and blue striped party hat and red whiskers"
              baseRotate={-4}
              floatDistance={7}
              delay={0.2}
              reactionText="Read every word ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 3);
                onBurst({ ...normalizedFromRect(rect), count: 20, heartsOnly: true });
              }}
            />
          </div>

          <div className="absolute -bottom-8 -right-4 z-20 w-24 sm:-bottom-10 sm:-right-14 sm:w-36 md:-right-20 md:w-44">
            <InteractiveSticker
              src={ASSETS.cupcakeFlame}
              alt="Birthday cupcake with glowing pink flame"
              baseRotate={4}
              floatDistance={7}
              delay={0.32}
              reactionText="Forever yours ♡"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 6);
                onBurst({ ...normalizedFromRect(rect), count: 24, heartsOnly: true });
              }}
            >
              <span
                aria-hidden="true"
                className="candle-flicker pointer-events-none absolute left-[48%] top-[2%] h-5 w-4 rounded-full bg-[#f43f5e]/55 blur-[4px]"
              />
            </InteractiveSticker>
          </div>
        </>
      }
    >
      <div className="mx-auto max-w-[54ch] pl-2 pt-8 sm:pl-10 sm:pt-2 md:pl-12">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display-retro text-center text-[2.2rem] leading-tight font-extrabold text-[#c93b3b] sm:text-[3.1rem]"
        >
          Birthday Wishes
        </motion.h2>

        <div key={revealSeed} className="mt-4 space-y-2.5 text-[15px] leading-[1.58] text-[#1c1917] sm:mt-5 sm:text-[17px] sm:leading-[1.6]">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="font-semibold"
          >
            To my favorite person,
          </motion.p>

          <p>
            {WISHES_SENTENCES.map((sentence, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.25 + idx * 0.22 }}
              >
                {sentence}{' '}
              </motion.span>
            ))}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              playConfettiBurstSound(soundEnabled);
              onBurst({
                ...normalizedFromRect(e.currentTarget.getBoundingClientRect()),
                count: 34,
                heartsOnly: true,
              });
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#c93b3b] bg-[#c93b3b] px-4 py-1.5 text-xs font-bold tracking-wider text-[#faf5e8] uppercase transition-colors hover:bg-[#9e2424]"
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            Send Love
          </button>

          <button
            type="button"
            onClick={() => {
              setRevealSeed((s) => s + 1);
              playStickerPop(soundEnabled, 1);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#1c1917]/30 px-3 py-1.5 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#c93b3b] hover:text-[#c93b3b]"
          >
            <RotateCcw className="h-3 w-3" />
            Replay Letter
          </button>
        </div>
      </div>
    </ParchmentCardStage>
  );
};

/* ============================================================================
 * PAGE 7: LOCATION ("Estro — 4PM 30.12.2026")
 * ==========================================================================*/
function getCountdownParts(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: diff === 0 };
}

export const LocationChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onBurst,
}) => {
  const [countdown, setCountdown] = useState(() => getCountdownParts(EVENT_DETAILS.targetIso));

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdownParts(EVENT_DETAILS.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleDownloadIcs = () => {
    playStickerPop(soundEnabled, 4);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//25th Birthday Invitation//EN',
      'BEGIN:VEVENT',
      'DTSTART:20261230T160000',
      'DTEND:20261230T210000',
      'SUMMARY:Your 25th Birthday Celebration at Estro',
      'LOCATION:Estro',
      'DESCRIPTION:Happy 25th Birthday My Fiance!',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '25th-birthday-estro.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ParchmentCardStage
      overlays={
        <>
          <div className="absolute -bottom-6 -left-4 z-20 w-24 sm:bottom-8 sm:-left-16 sm:w-36 md:-left-20 md:w-44">
            <InteractiveSticker
              src={ASSETS.catWinkWavy}
              alt="Winking cat in festive red and blue party hat"
              baseRotate={-4}
              floatDistance={8}
              delay={0.22}
              reactionText="See you at Estro!"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 5);
                onBurst({ ...normalizedFromRect(rect), count: 22 });
              }}
            />
          </div>

          <div className="absolute -right-5 top-8 z-20 w-28 sm:-right-16 sm:top-6 sm:w-40 md:-right-24 md:w-48">
            <InteractiveSticker
              src={ASSETS.balloonsHand}
              alt="Halftone hand holding heart balloons"
              baseRotate={3}
              floatDistance={10}
              delay={0.34}
              reactionText="Sunset view awaits!"
              onTrigger={(rect) => {
                playStickerPop(soundEnabled, 7);
                onBurst({ ...normalizedFromRect(rect), count: 24, heartsOnly: true });
              }}
            />
          </div>
        </>
      }
    >
      <div className="flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display-retro text-[2.2rem] leading-tight font-extrabold text-[#c93b3b] sm:text-[3.1rem]"
        >
          Location
        </motion.h2>

        {/* Rooftop sunset photo from PDF */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          className="group relative mt-4 w-full max-w-[260px] overflow-hidden border-4 border-[#faf5e8] shadow-lg sm:max-w-[300px]"
        >
          <img
            src={ASSETS.estroPhoto}
            alt="Estro rooftop glass terrace overlooking sunset skyline"
            referrerPolicy="no-referrer"
            draggable={false}
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-amber-500/15 via-transparent to-transparent"
          />
        </motion.div>

        {/* Venue & Time rows matching PDF icons */}
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <a
            href={EVENT_DETAILS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playStickerPop(soundEnabled, 3)}
            className="group inline-flex items-center gap-3 text-xl font-bold text-[#c93b3b] transition-opacity hover:opacity-85 sm:text-2xl"
          >
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute top-1.5 h-3 w-3 rounded-full bg-white"
              />
              <img
                src={ASSETS.mapPin}
                alt="Map location pin"
                referrerPolicy="no-referrer"
                draggable={false}
                className="relative h-8 w-8 object-contain transition-transform group-hover:-translate-y-0.5"
              />
            </span>
            <span className="font-display-retro underline decoration-2 underline-offset-4">
              {EVENT_DETAILS.venueName}
            </span>
            <ExternalLink className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" />
          </a>

          <div className="inline-flex items-center gap-3 text-xl font-extrabold tracking-wide text-[#c93b3b] sm:text-2xl">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-1 rounded-xs bg-white/95"
              />
              <img
                src={ASSETS.calendarIcon}
                alt="Calendar date icon"
                referrerPolicy="no-referrer"
                draggable={false}
                className="relative h-7 w-7 object-contain"
              />
            </span>
            <span className="font-display-retro">
              {EVENT_DETAILS.timeLabel} &nbsp; {EVENT_DETAILS.dateLabel}
            </span>
          </div>
        </div>

        {/* Live Tabular Countdown + Save Date */}
        <div className="mt-5 flex flex-col items-center gap-3 border-t border-[#cbb895]/60 pt-4">
          {!countdown.arrived ? (
            <div className="font-mono-tabular flex items-center gap-3 text-xs font-semibold tracking-wider text-[#1c1917] sm:gap-4 sm:text-sm">
              <span>{String(countdown.days).padStart(2, '0')}D</span>
              <span className="text-[#c93b3b]">:</span>
              <span>{String(countdown.hours).padStart(2, '0')}H</span>
              <span className="text-[#c93b3b]">:</span>
              <span>{String(countdown.minutes).padStart(2, '0')}M</span>
              <span className="text-[#c93b3b]">:</span>
              <span>{String(countdown.seconds).padStart(2, '0')}S</span>
            </div>
          ) : (
            <p className="text-xs font-bold tracking-widest text-[#9e2424] uppercase">
              It&apos;s Celebration Day!
            </p>
          )}

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[#1c1917]/35 bg-[#faf5e8]/80 px-3.5 py-1.5 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#c93b3b] hover:text-[#c93b3b]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Save Date (.ics)
          </button>
        </div>
      </div>
    </ParchmentCardStage>
  );
};

/* ============================================================================
 * PAGE 8: FINALE ("Happy birthday")
 * ==========================================================================*/
export const FinaleChapter: React.FC<ChapterSharedProps> = ({
  soundEnabled,
  onRestart,
  onBurst,
}) => {
  return (
    <OvalStampStage
      leftSticker={
        <InteractiveSticker
          src={ASSETS.cakeStars}
          alt="Birthday cake with striped candle and crimson stars"
          baseRotate={-3}
          floatDistance={8}
          delay={0.2}
          reactionText="Make a wish! ♡"
          onTrigger={(rect) => {
            playConfettiBurstSound(soundEnabled);
            onBurst({ ...normalizedFromRect(rect), count: 40 });
          }}
        >
          <span
            aria-hidden="true"
            className="candle-flicker pointer-events-none absolute left-[45%] top-[1%] h-6 w-4 rounded-full bg-[#ff6b4a]/60 blur-[3px] sm:h-8 sm:w-5"
          />
        </InteractiveSticker>
      }
      rightSticker={
        <InteractiveSticker
          src={ASSETS.babyHat}
          alt="Baby photo sticker wearing teal party hat and happy birthday tag"
          baseRotate={3}
          floatDistance={9}
          delay={0.32}
          reactionText="Happy 25th! ♡"
          onTrigger={(rect) => {
            playBirthdayMelody(soundEnabled);
            onBurst({ ...normalizedFromRect(rect), count: 32, heartsOnly: true });
          }}
        />
      }
      footerCta={
        <div className="flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              playBirthdayMelody(soundEnabled);
              onBurst({ ...normalizedFromRect(e.currentTarget.getBoundingClientRect()), count: 68 });
            }}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-[#1c1917] bg-[#faf5e8] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#9e2424] uppercase shadow-[4px_4px_0_#1c1917] transition-colors hover:bg-[#c93b3b] hover:text-[#faf5e8]"
          >
            <Sparkles className="h-4 w-4" />
            Celebrate &amp; Confetti
          </motion.button>

          {soundEnabled && (
            <button
              type="button"
              onClick={() => playBirthdayMelody(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#1c1917] bg-[#faf5e8] px-4 py-2.5 text-xs font-bold tracking-wider text-[#1c1917] uppercase shadow-[3px_3px_0_#1c1917] transition-colors hover:bg-[#efe6d1]"
            >
              <Music className="h-3.5 w-3.5" />
              Play Tune
            </button>
          )}

          {onRestart && (
            <button
              type="button"
              onClick={() => {
                playStickerPop(soundEnabled, 0);
                onRestart();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#1c1917] bg-[#faf5e8] px-4 py-2.5 text-xs font-bold tracking-wider text-[#1c1917] uppercase shadow-[3px_3px_0_#1c1917] transition-colors hover:bg-[#efe6d1]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay
            </button>
          )}

         

          
        </div>
      }
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.16, duration: 0.48 }}
        className="flex flex-col items-center"
      >
        <h2 className="font-display-retro text-[2.45rem] leading-[1.02] font-extrabold tracking-tight text-[#c93b3b] sm:text-[3.8rem] md:text-[4.4rem]">
          <span className="block">Happy</span>
          <span className="block">birthday</span>
        </h2>
      </motion.div>
    </OvalStampStage>
  );
};
