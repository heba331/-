import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { SlideVideo } from '../data/slidesData';

interface VideoFrameProps {
  video: SlideVideo;
  mode?: 'ambient' | 'feature';
  aspectClass?: string;
  delay?: number;
  dark?: boolean;
  showCaption?: boolean;
  className?: string;
  onExpand: (video: SlideVideo) => void;
  onUnmutedPlayChange?: (active: boolean) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function VideoFrame({
  video,
  mode = 'ambient',
  aspectClass = 'aspect-[16/9]',
  delay = 0.2,
  dark = false,
  showCaption = false,
  className = '',
  onExpand,
  onUnmutedPlayChange,
}: VideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(mode === 'ambient');
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const active = mode === 'ambient' && isPlaying && !isMuted;
    onUnmutedPlayChange?.(active);
    return () => {
      if (active) onUnmutedPlayChange?.(false);
    };
  }, [mode, isPlaying, isMuted, onUnmutedPlayChange]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  if (mode === 'feature') {
    return (
      <motion.figure
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.72, delay, ease: EASE_OUT_EXPO }}
        className={`group flex flex-col ${className}`}
      >
        <button
          type="button"
          onClick={() => onExpand(video)}
          className={`relative w-full overflow-hidden rounded-[20px] text-right ${aspectClass} ${
            dark
              ? 'bg-[#0E1F18] ring-1 ring-white/20'
              : 'bg-[#E6ECE1] ring-1 ring-[#D4DDD0]'
          }`}
          aria-label={`تشغيل الفيديو: ${video.title}`}
        >
          <video
            src={`${video.src}#t=0.5`}
            poster={video.poster}
            preload="metadata"
            muted
            playsInline
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07120D]/85 via-[#091711]/35 to-transparent transition-opacity duration-300 group-hover:opacity-90"
          />

          {/* Centered Play Affordance */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-13 w-13 items-center justify-center rounded-full bg-[#1F6F54] text-white shadow-xl ring-2 ring-white/80 transition-transform duration-300 group-hover:scale-110">
              <Play className="h-5 w-5 fill-white mr-0.5" />
            </span>
          </span>

          {/* Bottom label */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 text-white">
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#F3BE5F]">فيديو المشروع</div>
              <div className="truncate font-display text-sm font-semibold">{video.title}</div>
            </div>
            {video.durationLabel && (
              <span className="shrink-0 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-sm tabular-nums">
                {video.durationLabel}
              </span>
            )}
          </div>
        </button>

        {showCaption && (
          <figcaption
            className={`mt-2 text-xs leading-relaxed ${
              dark ? 'text-white/65' : 'text-[#55675D]'
            }`}
          >
            {video.caption}
          </figcaption>
        )}
      </motion.figure>
    );
  }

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
            ? 'bg-[#1D352B] ring-1 ring-white/15'
            : 'bg-[#E6ECE1] ring-1 ring-[#D4DDD0]'
        } cursor-pointer`}
        onClick={() => onExpand(video)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onExpand(video);
          }
        }}
        aria-label={`عرض الفيديو بالحجم الكامل: ${video.title}`}
      >
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />

        {/* Subtle interactive video controls */}
        <div className="absolute bottom-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
              aria-label={isPlaying ? 'إيقاف الفيديو مؤقتاً' : 'تشغيل الفيديو'}
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-white" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
              aria-label={isMuted ? 'تشغيل صوت الفيديو' : 'كتم صوت الفيديو'}
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#F3BE5F]" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand(video);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
            aria-label="تكبير الفيديو"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {showCaption && (
        <figcaption
          className={`mt-2 text-xs leading-relaxed ${
            dark ? 'text-white/65' : 'text-[#55675D]'
          }`}
        >
          {video.caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
