import React, { useState } from 'react';
import { motion } from 'motion/react';

interface InteractiveStickerProps {
  src: string;
  alt: string;
  className?: string;
  baseRotate?: number;
  floatDistance?: number;
  floatDuration?: number;
  delay?: number;
  reactionText?: string;
  onTrigger?: (rect: DOMRect) => void;
  children?: React.ReactNode;
}

export const InteractiveSticker: React.FC<InteractiveStickerProps> = ({
  src,
  alt,
  className = '',
  baseRotate = 0,
  floatDistance = 8,
  floatDuration = 4.4,
  delay = 0.15,
  reactionText,
  onTrigger,
  children,
}) => {
  const [popCount, setPopCount] = useState(0);
  const [showWhisper, setShowWhisper] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setPopCount((c) => c + 1);
    if (reactionText) {
      setShowWhisper(true);
      window.setTimeout(() => setShowWhisper(false), 1700);
    }
    if (onTrigger) {
      onTrigger(e.currentTarget.getBoundingClientRect());
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={alt}
      initial={{ opacity: 0, scale: 0.72, rotate: baseRotate - 8 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: [baseRotate - 1.5, baseRotate + 1.5, baseRotate - 1.5],
        y: [0, -floatDistance, 0],
      }}
      transition={{
        opacity: { duration: 0.45, delay },
        scale: { type: 'spring', stiffness: 260, damping: 18, delay },
        y: { duration: floatDuration, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: floatDuration * 1.15, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      whileHover={{ scale: 1.07, rotate: baseRotate + 4 }}
      whileTap={{ scale: 0.92, rotate: baseRotate - 5 }}
      className={`group relative cursor-pointer select-none focus:outline-none ${className}`}
    >
      <motion.div
        key={popCount}
        initial={popCount > 0 ? { scale: 1.16, rotate: -6 } : false}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 14 }}
        className="relative"
      >
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            draggable={false}
            className="sticker-shadow block h-auto w-full object-contain transition-transform duration-200"
          />
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-[#c93b3b]/30 bg-[#f4ecd6] text-xs font-medium text-[#9e2424]">
            {alt}
          </div>
        )}
        {children}
      </motion.div>

      {showWhisper && reactionText && (
        <motion.span
          initial={{ opacity: 0, y: 6, scale: 0.85 }}
          animate={{ opacity: 1, y: -14, scale: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none absolute -top-6 left-0 right-0 mx-auto w-max border border-[#c93b3b]/30 bg-[#faf5e8] px-2.5 py-1 text-xs font-semibold tracking-wide text-[#9e2424] shadow-md"
        >
          {reactionText}
        </motion.span>
      )}
    </motion.button>
  );
};
