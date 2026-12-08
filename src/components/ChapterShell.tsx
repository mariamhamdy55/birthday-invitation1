import React from 'react';
import { motion } from 'motion/react';
import { ASSETS } from '../data/birthdayContent';

interface OvalStampStageProps {
  children: React.ReactNode;
  leftSticker?: React.ReactNode;
  rightSticker?: React.ReactNode;
  footerCta?: React.ReactNode;
}

export const OvalStampStage: React.FC<OvalStampStageProps> = ({
  children,
  leftSticker,
  rightSticker,
  footerCta,
}) => {
  return (
    <div className="relative mx-auto flex w-full max-w-[940px] flex-col items-center justify-center px-3 py-4 sm:px-6">
      <div className="relative flex w-full items-center justify-center">
        {/* Authentic Scalloped Vintage Postal Stamp Backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, rotate: -1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 170, damping: 20 }}
          className="relative w-full max-w-[740px]"
        >
          <img
            src={ASSETS.ovalStamp}
            alt="Vintage scalloped postal stamp background"
            referrerPolicy="no-referrer"
            draggable={false}
            className="block h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(45,10,10,0.4)]"
          />

          {/* Content centered inside the scalloped oval */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-12 text-center sm:px-20">
            {children}
          </div>
        </motion.div>

        {/* Left & right overlapping cutout stickers */}
        {leftSticker && (
          <div className="pointer-events-auto absolute left-0 top-1/2 z-20 -mt-16 w-24 sm:-left-2 sm:-mt-28 sm:w-36 md:left-2 md:-mt-32 md:w-44 lg:-left-4 lg:w-52">
            {leftSticker}
          </div>
        )}
        {rightSticker && (
          <div className="pointer-events-auto absolute right-0 top-1/2 z-20 -mt-14 w-24 sm:-right-2 sm:-mt-24 sm:w-36 md:right-2 md:-mt-28 md:w-44 lg:-right-2 lg:w-48">
            {rightSticker}
          </div>
        )}
      </div>

      {footerCta && <div className="relative z-20 mt-4 sm:mt-5">{footerCta}</div>}
    </div>
  );
};

interface ParchmentCardStageProps {
  children: React.ReactNode;
  overlays?: React.ReactNode;
}

export const ParchmentCardStage: React.FC<ParchmentCardStageProps> = ({
  children,
  overlays,
}) => {
  return (
    <div className="relative mx-auto flex w-full max-w-[940px] items-center justify-center px-4 py-4 sm:px-10">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        className="parchment-shadow relative w-full max-w-[720px] bg-[#efe6d1]"
      >
        <img
          src={ASSETS.parchmentBg}
          alt="Aged vintage parchment card"
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-[#cbb895]/65"
        />

        {/* Foreground content */}
        <div className="relative z-10 min-h-[390px] px-6 py-8 sm:min-h-[450px] sm:px-14 sm:py-11">
          {children}
        </div>

        {/* Stickers overlapping the card perimeter */}
        {overlays}
      </motion.div>
    </div>
  );
};
