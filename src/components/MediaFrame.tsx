import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Trees } from 'lucide-react';
import type { SlideImage } from '../data/slidesData';

interface MediaFrameProps {
  image: SlideImage;
  className?: string;
  aspectClass?: string;
  delay?: number;
  dark?: boolean;
  onExpand?: (image: SlideImage) => void;
  showCaption?: boolean;
  kenBurns?: boolean;
  priority?: boolean;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function MediaFrame({
  image,
  className = '',
  aspectClass = 'aspect-[16/10]',
  delay = 0.2,
  dark = false,
  onExpand,
  showCaption = false,
  kenBurns = false,
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.78, delay, ease: EASE_OUT_EXPO }}
      className={`group flex flex-col ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[22px] ${aspectClass} ${
          dark
            ? 'bg-[#1D352B] ring-1 ring-white/10'
            : 'bg-[#E6ECE1] ring-1 ring-[#D4DDD0]'
        } ${onExpand ? 'cursor-zoom-in' : ''}`}
        onClick={() => onExpand?.(image)}
        role={onExpand ? 'button' : undefined}
        tabIndex={onExpand ? 0 : undefined}
        onKeyDown={(e) => {
          if (onExpand && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onExpand(image);
          }
        }}
        aria-label={onExpand ? `تكبير الصورة: ${image.alt}` : undefined}
      >
        {!failed ? (
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
              image.frameClass ?? 'object-center'
            } ${kenBurns ? 'animate-ken-burns' : 'group-hover:scale-[1.04]'}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1F6F54]/15 via-[#E9EFE5] to-[#D9941E]/15 p-6 text-center">
            <Trees className={`h-8 w-8 ${dark ? 'text-white/60' : 'text-[#1F6F54]/70'}`} />
            <p className={`max-w-xs text-xs leading-relaxed ${dark ? 'text-white/70' : 'text-[#4D5F55]'}`}>
              {image.alt}
            </p>
          </div>
        )}

        {/* Subtle bottom contrast gradient only on hover when expandable */}
        {onExpand && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        )}

        {onExpand && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#172A22]/75 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-90"
          >
            <Maximize2 className="h-4 w-4" />
          </span>
        )}
      </div>

      {showCaption && (
        <figcaption
          className={`mt-2.5 text-xs leading-relaxed ${
            dark ? 'text-white/65' : 'text-[#55675D]'
          }`}
        >
          {image.caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
