import { motion } from 'framer-motion';

interface SlideTextBlockProps {
  numberLabel: string;
  chapter: string;
  title: string;
  subtitle?: string;
  points: string[];
  accent: 'emerald' | 'ochre' | 'teal';
  dark?: boolean;
  compact?: boolean;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const ACCENT_MAP = {
  emerald: {
    lightText: 'text-[#1F6F54]',
    darkText: 'text-[#6FE3B5]',
    line: 'bg-[#1F6F54]',
    darkLine: 'bg-[#6FE3B5]',
    numLight: 'text-[#1F6F54]',
    numDark: 'text-[#6FE3B5]',
  },
  ochre: {
    lightText: 'text-[#B27410]',
    darkText: 'text-[#F3BE5F]',
    line: 'bg-[#D9941E]',
    darkLine: 'bg-[#F3BE5F]',
    numLight: 'text-[#B27410]',
    numDark: 'text-[#F3BE5F]',
  },
  teal: {
    lightText: 'text-[#186873]',
    darkText: 'text-[#6FD3E0]',
    line: 'bg-[#1E7F8C]',
    darkLine: 'bg-[#6FD3E0]',
    numLight: 'text-[#186873]',
    numDark: 'text-[#6FD3E0]',
  },
};

export function SlideTextBlock({
  numberLabel,
  chapter,
  title,
  subtitle,
  points,
  accent,
  dark = false,
  compact = false,
}: SlideTextBlockProps) {
  const colors = ACCENT_MAP[accent];

  return (
    <div className="flex flex-col justify-center">
      {/* Unboxed editorial metadata line */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT_EXPO }}
        className={`flex items-center gap-2.5 text-xs font-medium tracking-wide ${
          dark ? 'text-white/70' : 'text-[#55675D]'
        }`}
      >
        <span className={`tabular-nums font-semibold ${dark ? colors.darkText : colors.lightText}`}>
          {numberLabel}
        </span>
        <span aria-hidden="true" className="opacity-45">
          /
        </span>
        <span>{chapter}</span>
      </motion.div>

      {/* Masked kinetic display title */}
      <div className="mt-3 overflow-hidden pb-1">
        <motion.h2
          initial={{ y: '108%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.72, delay: 0.12, ease: EASE_OUT_EXPO }}
          className={`font-display font-bold leading-[1.2] tracking-tight ${
            compact
              ? 'text-2xl sm:text-3xl lg:text-[2.25rem]'
              : 'text-3xl sm:text-4xl lg:text-[2.75rem]'
          } ${dark ? 'text-white' : 'text-[#172A22]'}`}
        >
          {title}
        </motion.h2>
      </div>

      {/* Right-to-left animated accent hairline */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT_EXPO }}
        style={{ transformOrigin: 'right center' }}
        className={`mt-4 h-[2px] w-16 rounded-full ${dark ? colors.darkLine : colors.line}`}
      />

      {/* Subtitle prose */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE_OUT_EXPO }}
          className={`mt-4 max-w-xl leading-[1.75] ${
            compact ? 'text-sm sm:text-[15px]' : 'text-[15px] sm:text-base'
          } ${dark ? 'text-white/80' : 'text-[#4D5F55]'}`}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Staggered editorial points */}
      {points.length > 0 && (
        <ul className={`${compact ? 'mt-5 space-y-2.5' : 'mt-7 space-y-3.5'}`}>
          {points.map((point, index) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, x: 22 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.36 + index * 0.09,
                ease: EASE_OUT_EXPO,
              }}
              className={`flex items-baseline gap-4 border-b pb-3 last:border-b-0 last:pb-0 ${
                dark ? 'border-white/12' : 'border-[#DCE2D6]'
              }`}
            >
              <span
                className={`shrink-0 text-xs font-semibold tabular-nums ${
                  dark ? colors.darkText : colors.numLight
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={`font-medium leading-[1.65] ${
                  compact ? 'text-[14.5px] sm:text-[15.5px]' : 'text-[15.5px] sm:text-[17px]'
                } ${dark ? 'text-white/92' : 'text-[#1D3228]'}`}
              >
                {point}
              </span>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
