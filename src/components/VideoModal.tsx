import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { SlideVideo } from '../data/slidesData';

interface VideoModalProps {
  video: SlideVideo | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09140F]/94 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`تشغيل الفيديو: ${video.title}`}
        >
          <div
            className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="font-display text-base font-semibold sm:text-lg">{video.title}</div>
              <div className="mt-0.5 text-xs text-white/70">{video.caption}</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/22 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              aria-label="إغلاق الفيديو"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
          >
            <video
              key={video.src}
              src={video.src}
              controls
              autoPlay
              playsInline
              className="max-h-[78vh] max-w-full rounded-2xl bg-black shadow-2xl ring-1 ring-white/15"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
