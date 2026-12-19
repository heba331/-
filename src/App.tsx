/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize,
  Minimize,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { gardenAudio, type AudioMix } from './audio/gardenAudio';
import { AmbientLeaves } from './components/AmbientLeaves';
import { LightboxModal } from './components/LightboxModal';
import { OverviewModal } from './components/OverviewModal';
import { SlideRenderer } from './components/SlideRenderer';
import { SoundMixerPopover } from './components/SoundMixerPopover';
import { VideoModal } from './components/VideoModal';
import { HEADER_CHAPTER_LINKS, SLIDES, type SlideImage, type SlideVideo } from './data/slidesData';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const AUTOPLAY_MS = 8500;

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction >= 0 ? -44 : 44,
    opacity: 0,
    scale: 0.992,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? 44 : -44,
    opacity: 0,
    scale: 1.006,
  }),
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Audio state
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mixerOpen, setMixerOpen] = useState(false);
  const [audioMix, setAudioMix] = useState<AudioMix>(() => gardenAudio.getMix());

  // Lightbox & Video modal state
  const [lightboxImages, setLightboxImages] = useState<SlideImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<SlideVideo | null>(null);
  const [inlineVideoAudio, setInlineVideoAudio] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const currentSlide = SLIDES[currentIndex];
  const isDarkSlide =
    currentSlide.layout === 'hero' ||
    currentSlide.layout === 'interactive-focus' ||
    currentSlide.layout === 'conclusion';

  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIndex));
      if (clamped === currentIndex) return;
      const nextDir = clamped > currentIndex ? 1 : -1;
      setDirection(nextDir);
      setCurrentIndex(clamped);
      gardenAudio.playSlideCue(nextDir > 0 ? 'next' : 'prev');
    },
    [currentIndex],
  );

  const goNext = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      goToSlide(currentIndex + 1);
    } else if (autoPlay) {
      setDirection(-1);
      setCurrentIndex(0);
    }
  }, [currentIndex, autoPlay, goToSlide]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }, [currentIndex, goToSlide]);

  const toggleSound = useCallback(async () => {
    if (soundEnabled) {
      gardenAudio.stop();
      setSoundEnabled(false);
    } else {
      const ok = await gardenAudio.start();
      if (ok) setSoundEnabled(true);
    }
  }, [soundEnabled]);

  const handleStartTour = useCallback(async () => {
    if (!soundEnabled) {
      const ok = await gardenAudio.start();
      if (ok) setSoundEnabled(true);
    }
    goToSlide(1);
  }, [soundEnabled, goToSlide]);

  const handleMixChange = useCallback((partial: Partial<AudioMix>) => {
    setAudioMix((prev) => {
      const updated = { ...prev, ...partial };
      gardenAudio.setMix(partial);
      return updated;
    });
  }, []);

  const handleExpandImage = useCallback((images: SlideImage[], index: number) => {
    gardenAudio.playSelectCue();
    setLightboxImages(images);
    setLightboxIndex(index);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      gardenAudio.stop();
    };
  }, []);

  // Fullscreen status listener
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Smoothly duck ambient garden soundscape whenever a video is playing with sound
  useEffect(() => {
    gardenAudio.setDucked(activeVideo !== null || inlineVideoAudio);
  }, [activeVideo, inlineVideoAudio]);

  // Auto-play tour timer
  useEffect(() => {
    if (!autoPlay || overviewOpen || lightboxIndex !== null || activeVideo !== null) return;
    const id = window.setInterval(() => {
      goNext();
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [autoPlay, overviewOpen, lightboxIndex, activeVideo, goNext]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (overviewOpen || lightboxIndex !== null || activeVideo !== null) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowLeft' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === 'o') {
        setOverviewOpen(true);
      } else if (e.key.toLowerCase() === 'm') {
        void toggleSound();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overviewOpen, lightboxIndex, activeVideo, goNext, goPrev, goToSlide, toggleSound, toggleFullscreen]);

  // Gentle wheel navigation for desktop presentations
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (overviewOpen || lightboxIndex !== null || activeVideo !== null || mixerOpen) return;
      if (Math.abs(e.deltaY) < 42) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 820) return;
      wheelLockRef.current = now;
      if (e.deltaY > 0) goNext();
      else goPrev();
    },
    [overviewOpen, lightboxIndex, activeVideo, mixerOpen, goNext, goPrev],
  );

  // Touch swipe navigation for RTL
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || overviewOpen || lightboxIndex !== null || activeVideo !== null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) < 55) return;
    // In RTL: swipe right-to-left (dx < 0) goes back, left-to-right (dx > 0) advances naturally
    if (dx > 0) goNext();
    else goPrev();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative flex h-dvh w-screen flex-col overflow-hidden transition-colors duration-500 ${
          isDarkSlide ? 'bg-[#0E1E17]' : 'bg-[#F6F7F2]'
        }`}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Subtle floating botanical leaves for living garden atmosphere */}
        <AmbientLeaves light={isDarkSlide} />

        {/* Clean 3-Zone Top Navigation Bar */}
        <header
          className={`fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between gap-8 px-6 transition-colors duration-500 sm:px-10 lg:px-14 ${
            isDarkSlide
              ? 'border-b border-white/10 bg-[#0A1812]/35 text-white backdrop-blur-md'
              : 'border-b border-[#DCE2D6]/90 bg-[#F6F7F2]/88 text-[#172A22] backdrop-blur-md'
          }`}
        >
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="font-display text-base font-bold tracking-tight whitespace-nowrap shrink-0 sm:text-lg"
          >
            الحديقة العلمية
          </button>

          {/* Zone 2: 4 concise single-line chapter links */}
          <nav
            aria-label="التنقل بين أقسام المشروع"
            className="hidden items-center gap-7 text-sm font-medium md:flex"
          >
            {HEADER_CHAPTER_LINKS.map((item) => {
              const isInSection =
                (item.slideIndex === 1 && currentIndex >= 1 && currentIndex <= 4) ||
                (item.slideIndex === 5 && currentIndex >= 5 && currentIndex <= 8) ||
                (item.slideIndex === 9 && currentIndex >= 9 && currentIndex <= 10) ||
                (item.slideIndex === 11 && currentIndex === 11);

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goToSlide(item.slideIndex)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-opacity ${
                    isInSection
                      ? isDarkSlide
                        ? 'text-[#F3BE5F]'
                        : 'text-[#1F6F54] font-semibold'
                      : isDarkSlide
                        ? 'text-white/80 hover:text-white'
                        : 'text-[#4D5F55] hover:text-[#172A22]'
                  }`}
                >
                  {item.label}
                  {isInSection && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full ${
                        isDarkSlide ? 'bg-[#F3BE5F]' : 'bg-[#1F6F54]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Sound control action */}
          <div className="relative flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                soundEnabled
                  ? isDarkSlide
                    ? 'bg-[#1F6F54] text-white hover:bg-[#278565]'
                    : 'bg-[#1F6F54] text-white hover:bg-[#144B39]'
                  : isDarkSlide
                    ? 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                    : 'border border-[#D1D9CB] bg-white text-[#172A22] hover:bg-[#EEF1E9]'
              }`}
              aria-label={soundEnabled ? 'كتم صوت الحديقة' : 'تشغيل صوت الحديقة'}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? 'صوت الحديقة' : 'تشغيل الصوت'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMixerOpen((v) => !v)}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors shrink-0 ${
                isDarkSlide
                  ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  : 'border-[#D1D9CB] bg-white text-[#172A22] hover:bg-[#EEF1E9]'
              }`}
              aria-label="إعدادات أصوات الطبيعة"
              title="إعدادات أصوات الطبيعة"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>

            <SoundMixerPopover
              isOpen={mixerOpen}
              soundEnabled={soundEnabled}
              darkSurface={isDarkSlide}
              mix={audioMix}
              onToggleSound={toggleSound}
              onChangeMix={handleMixChange}
              onClose={() => setMixerOpen(false)}
            />
          </div>
        </header>

        {/* Main Animated Slide Stage */}
        <main className="relative h-full w-full flex-1 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
              className="absolute inset-0 h-full w-full"
            >
              <SlideRenderer
                slide={currentSlide}
                onStartTour={handleStartTour}
                onRestart={() => goToSlide(0)}
                onOpenOverview={() => setOverviewOpen(true)}
                onNavigateToSlide={goToSlide}
                onExpandImage={handleExpandImage}
                onExpandVideo={setActiveVideo}
                onVideoSoundActive={setInlineVideoAudio}
                soundEnabled={soundEnabled}
                onToggleSound={toggleSound}
              />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Presentation Control Rail */}
        <footer
          className={`fixed inset-x-0 bottom-0 z-30 flex h-14 flex-col justify-between transition-colors duration-500 ${
            isDarkSlide
              ? 'bg-[#091510]/65 text-white backdrop-blur-md'
              : 'bg-[#F6F7F2]/92 text-[#172A22] backdrop-blur-md'
          }`}
        >
          {/* Thin animated progress line */}
          <div
            className={`relative h-[2px] w-full overflow-hidden ${
              isDarkSlide ? 'bg-white/15' : 'bg-[#DCE2D6]'
            }`}
          >
            <motion.div
              className={`h-full ${isDarkSlide ? 'bg-[#F3BE5F]' : 'bg-[#1F6F54]'}`}
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            />
          </div>

          <div className="flex flex-1 items-center justify-between px-4 sm:px-10 lg:px-14">
            {/* Slide counter + chapter */}
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="hidden opacity-35 sm:inline">
                ·
              </span>
              <span className="hidden opacity-75 sm:inline whitespace-nowrap">
                {currentSlide.chapter}
              </span>
            </div>

            {/* Center Prev / Dots / Next controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                  isDarkSlide ? 'hover:bg-white/15' : 'hover:bg-[#E4EAE0]'
                }`}
                aria-label="الشريحة السابقة"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Compact slide indicator dots (desktop) */}
              <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="مؤشر الشرائح">
                {SLIDES.map((s, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`الانتقال إلى الشريحة ${s.id}: ${s.title}`}
                      onClick={() => goToSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? isDarkSlide
                            ? 'w-6 bg-[#F3BE5F]'
                            : 'w-6 bg-[#1F6F54]'
                          : isDarkSlide
                            ? 'w-1.5 bg-white/30 hover:bg-white/60'
                            : 'w-1.5 bg-[#B9C5B3] hover:bg-[#1F6F54]/60'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex === SLIDES.length - 1}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                  isDarkSlide ? 'hover:bg-white/15' : 'hover:bg-[#E4EAE0]'
                }`}
                aria-label="الشريحة التالية"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            {/* Utility buttons: AutoPlay, Overview, Fullscreen */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className={`flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  autoPlay
                    ? 'bg-[#D9941E] text-white'
                    : isDarkSlide
                      ? 'hover:bg-white/15 text-white/85'
                      : 'hover:bg-[#E4EAE0] text-[#4D5F55]'
                }`}
                aria-label={autoPlay ? 'إيقاف التشغيل التلقائي' : 'تشغيل تلقائي للشرائح'}
                title={autoPlay ? 'إيقاف التشغيل التلقائي' : 'تشغيل تلقائي'}
              >
                {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span className="hidden lg:inline">{autoPlay ? 'إيقاف' : 'تلقائي'}</span>
              </button>

              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                className={`flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isDarkSlide
                    ? 'hover:bg-white/15 text-white/85'
                    : 'hover:bg-[#E4EAE0] text-[#4D5F55]'
                }`}
                aria-label="فتح خريطة الشرائح"
                title="خريطة الشرائح"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">الشرائح</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                className={`hidden h-9 w-9 items-center justify-center rounded-full transition-colors sm:flex ${
                  isDarkSlide
                    ? 'hover:bg-white/15 text-white/85'
                    : 'hover:bg-[#E4EAE0] text-[#4D5F55]'
                }`}
                aria-label={isFullscreen ? 'إنهاء ملء الشاشة' : 'عرض بملء الشاشة'}
                title={isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة'}
              >
                {isFullscreen ? (
                  <Minimize className="h-3.5 w-3.5" />
                ) : (
                  <Maximize className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <OverviewModal
          isOpen={overviewOpen}
          currentSlide={currentIndex}
          onClose={() => setOverviewOpen(false)}
          onSelectSlide={goToSlide}
        />

        <LightboxModal
          images={lightboxImages}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />

        <VideoModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      </div>
    </MotionConfig>
  );
}
