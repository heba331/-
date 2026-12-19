import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SLIDES } from '../data/slidesData';

interface OverviewModalProps {
  isOpen: boolean;
  currentSlide: number;
  onClose: () => void;
  onSelectSlide: (index: number) => void;
}

export function OverviewModal({
  isOpen,
  currentSlide,
  onClose,
  onSelectSlide,
}: OverviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#F6F7F2]/96 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="خريطة الشرائح"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#D8DFD2] px-6 py-4 sm:px-10">
            <div>
              <h2 className="font-display text-lg font-bold text-[#172A22] sm:text-xl">
                خريطة العرض التفاعلي
              </h2>
              <p className="mt-0.5 text-xs text-[#55675D]">
                اختر أي شريحة للانتقال إليها مباشرة · 12 شريحة
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8DFD2] bg-white text-[#172A22] transition-colors hover:bg-[#172A22] hover:text-white"
              aria-label="إغلاق خريطة الشرائح"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Grid */}
          <div className="garden-scroll flex-1 overflow-y-auto px-6 py-6 sm:px-10 sm:py-8">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === currentSlide;
                const thumb = slide.images[0];
                return (
                  <motion.button
                    key={slide.id}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-right transition-all duration-200 ${
                      isActive
                        ? 'border-[#1F6F54] ring-2 ring-[#1F6F54]/25'
                        : 'border-[#DCE2D6] hover:border-[#1F6F54]/50 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6ECE1]">
                      {thumb && (
                        <img
                          src={thumb.src}
                          alt={slide.title}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                            thumb.frameClass ?? 'object-center'
                          }`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      <span className="absolute bottom-2 right-2.5 text-xs font-semibold text-white tabular-nums">
                        {slide.numberLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-3.5">
                      <div>
                        <div className="text-[11px] text-[#6B7B72]">{slide.chapter}</div>
                        <div className="mt-1 font-display text-sm font-semibold text-[#172A22] line-clamp-1">
                          {slide.title}
                        </div>
                      </div>
                      {isActive && (
                        <div className="mt-2 text-[11px] font-medium text-[#1F6F54]">
                          الشريحة الحالية
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
