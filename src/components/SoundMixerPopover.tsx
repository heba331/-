import { AnimatePresence, motion } from 'framer-motion';
import { Bird, Droplets, Music, Volume2, VolumeX } from 'lucide-react';
import type { AudioMix } from '../audio/gardenAudio';

interface SoundMixerPopoverProps {
  isOpen: boolean;
  soundEnabled: boolean;
  darkSurface: boolean;
  mix: AudioMix;
  onToggleSound: () => void;
  onChangeMix: (next: Partial<AudioMix>) => void;
  onClose: () => void;
}

export function SoundMixerPopover({
  isOpen,
  soundEnabled,
  darkSurface,
  mix,
  onToggleSound,
  onChangeMix,
  onClose,
}: SoundMixerPopoverProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-30" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute left-0 top-[calc(100%+10px)] z-40 w-72 rounded-2xl border p-4 shadow-xl backdrop-blur-xl ${
              darkSurface
                ? 'border-white/15 bg-[#10211A]/94 text-white'
                : 'border-[#DCE2D6] bg-white/96 text-[#172A22]'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 border-current/10">
              <div className="text-sm font-semibold">أصوات الحديقة</div>
              <button
                type="button"
                onClick={onToggleSound}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  soundEnabled
                    ? 'bg-[#1F6F54] text-white'
                    : darkSurface
                      ? 'bg-white/10 text-white/80 hover:bg-white/20'
                      : 'bg-[#EEF1E9] text-[#4D5F55] hover:bg-[#DFE5D8]'
                }`}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>مفعّل</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span>مكتوم</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3.5 space-y-3.5 text-xs">
              <label className="block">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Bird className="h-3.5 w-3.5 text-[#1F6F54]" />
                    النسيم والطيور
                  </span>
                  <span className="tabular-nums opacity-70">{Math.round(mix.nature * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={mix.nature}
                  onChange={(e) => onChangeMix({ nature: parseFloat(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-[#1F6F54]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Droplets className="h-3.5 w-3.5 text-[#1E7F8C]" />
                    خرير جدول الماء
                  </span>
                  <span className="tabular-nums opacity-70">{Math.round(mix.water * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={mix.water}
                  onChange={(e) => onChangeMix({ water: parseFloat(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-[#1E7F8C]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Music className="h-3.5 w-3.5 text-[#D9941E]" />
                    بهجة وألحان الحديقة
                  </span>
                  <span className="tabular-nums opacity-70">{Math.round(mix.joy * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={mix.joy}
                  onChange={(e) => onChangeMix({ joy: parseFloat(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-[#D9941E]"
                />
              </label>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
