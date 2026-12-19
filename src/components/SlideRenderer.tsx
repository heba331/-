import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, LayoutGrid, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import {
  MASTERPLAN_PINS,
  PRESENTATION_CREDITS,
  VIDEOS,
  type SlideData,
  type SlideImage,
  type SlideVideo,
} from '../data/slidesData';
import { MediaFrame } from './MediaFrame';
import { SlideTextBlock } from './SlideTextBlock';
import { VideoFrame } from './VideoFrame';

interface SlideRendererProps {
  slide: SlideData;
  onStartTour: () => void;
  onRestart: () => void;
  onOpenOverview: () => void;
  onNavigateToSlide: (slideIndex: number) => void;
  onExpandImage: (images: SlideImage[], index: number) => void;
  onExpandVideo: (video: SlideVideo) => void;
  onVideoSoundActive: (active: boolean) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function SlideRenderer({
  slide,
  onStartTour,
  onRestart,
  onOpenOverview,
  onNavigateToSlide,
  onExpandImage,
  onExpandVideo,
  onVideoSoundActive,
  soundEnabled,
  onToggleSound,
}: SlideRendererProps) {
  const [hoveredPinId, setHoveredPinId] = useState<string>(MASTERPLAN_PINS[2].id);

  // Slide 1: Full-screen photographic hero exactly as requested by the user
  if (slide.layout === 'hero') {
    const heroImg = slide.images[0];
    return (
      <section className="relative flex h-full w-full items-end overflow-hidden bg-[#0E1E17]">
        {/* Full-screen exact first image with subtle breathing Ken Burns zoom */}
        <img
          src={heroImg.src}
          alt={heroImg.alt}
          referrerPolicy="no-referrer"
          className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Measured multi-stop scrim so top bar and hero copy remain ultra-legible while preserving the bright sunny garden */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#091510]/90 via-[#0C1D16]/45 to-[#0B1913]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#091510]/65 via-transparent to-transparent"
        />

        {/* Content floating directly over the full-screen garden */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-end px-6 pb-20 pt-24 sm:px-10 sm:pb-24 lg:px-14">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-2.5 text-xs font-medium text-[#F3BE5F] sm:text-sm"
            >
              <span>عرض مشروع معماري وتعليمي</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/80">12 شريحة تفاعلية</span>
            </motion.div>

            <div className="mt-3 overflow-hidden pb-1.5">
              <motion.h1
                initial={{ y: '108%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="font-display text-4xl font-bold leading-[1.18] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[4rem]"
              >
                {slide.title}
              </motion.h1>
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.72, delay: 0.34, ease: EASE_OUT_EXPO }}
              style={{ transformOrigin: 'right center' }}
              className="mt-5 h-[2px] w-24 rounded-full bg-[#F3BE5F]"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-2xl text-base leading-[1.75] text-white/92 sm:text-xl"
            >
              {slide.subtitle}
            </motion.p>

            {/* Primary CTA + Audio Invitation */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onStartTour}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#1F6F54] px-7 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#278565] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <span>ابدأ الجولة التفاعلية</span>
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-white/12 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/22 whitespace-nowrap shrink-0"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-4 w-4 text-[#F3BE5F]" />
                    <span>صوت الحديقة يعمل</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-4 w-4 text-white/80" />
                    <span>تشغيل صوت الحديقة</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Student & Supervisor Credits */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.62, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-col gap-3 border-t border-white/20 pt-5 text-sm text-white/90 sm:flex-row sm:items-center sm:gap-10"
            >
              <div>
                <div className="text-[11px] font-medium text-white/65">إعداد الطالبات</div>
                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-medium text-white">
                  <span>{PRESENTATION_CREDITS.students[0]}</span>
                  <span aria-hidden="true" className="text-[#F3BE5F]">
                    ·
                  </span>
                  <span>{PRESENTATION_CREDITS.students[1]}</span>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-white/20 sm:block" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-medium text-white/65">الإشراف</div>
                <div className="mt-1 font-medium text-white">{PRESENTATION_CREDITS.supervisor}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 2: Asymmetric wide showcase (Idea)
  if (slide.layout === 'asymmetric-wide') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
            />
          </div>

          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-7">
            <div className="col-span-12">
              <VideoFrame
                video={VIDEOS.gardenOverviewTour}
                mode="ambient"
                aspectClass="aspect-[16/9]"
                delay={0.22}
                showCaption
                onExpand={onExpandVideo}
                onUnmutedPlayChange={onVideoSoundActive}
              />
            </div>
            <div className="col-span-6">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[16/10]"
                delay={0.34}
                onExpand={() => onExpandImage(slide.images, 0)}
              />
            </div>
            <div className="col-span-6">
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[16/10]"
                delay={0.44}
                onExpand={() => onExpandImage(slide.images, 1)}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 3: Balanced split (Importance)
  if (slide.layout === 'balanced-split') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:col-span-7">
            <MediaFrame
              image={slide.images[0]}
              aspectClass="aspect-[4/5]"
              delay={0.18}
              showCaption
              onExpand={() => onExpandImage(slide.images, 0)}
              className="lg:mt-8"
            />
            <MediaFrame
              image={slide.images[1]}
              aspectClass="aspect-[4/5]"
              delay={0.34}
              showCaption
              onExpand={() => onExpandImage(slide.images, 1)}
              className="lg:mb-8"
            />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
            />
          </div>
        </div>
      </section>
    );
  }

  // Slide 4: Portrait editorial (Objectives)
  if (slide.layout === 'portrait-editorial') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
              compact
            />
          </div>

          <div className="grid grid-cols-12 items-center gap-4 lg:col-span-7">
            <div className="col-span-12 sm:col-span-6">
              <VideoFrame
                video={VIDEOS.verticalWalkthrough}
                mode="ambient"
                aspectClass="aspect-[9/16] max-h-[62vh] mx-auto"
                delay={0.2}
                showCaption
                onExpand={onExpandVideo}
                onUnmutedPlayChange={onVideoSoundActive}
              />
            </div>
            <div className="col-span-12 flex flex-col gap-3.5 sm:col-span-6">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[4/3]"
                delay={0.3}
                onExpand={() => onExpandImage(slide.images, 0)}
              />
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[16/10]"
                delay={0.4}
                onExpand={() => onExpandImage(slide.images, 1)}
              />
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.48, ease: EASE_OUT_EXPO }}
                className="border-t border-[#D8DFD2] pt-2.5 text-xs leading-relaxed text-[#4D5F55] sm:text-sm"
              >
                من حلقة الرسم الجماعي إلى التجارب المباشرة بالعدسات المكبرة، يمتد التصميم ليدعم الإبداع والأمان معاً.
              </motion.p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 5: Trio Showcase (Target Audience — 1 image per audience!)
  if (slide.layout === 'trio-showcase') {
    const audienceDetails = [
      'مساحات متدرجة الصعوبة والأمان تلائم مختلف مراحل الطفولة.',
      'جلسات مظللة وإطلالات مريحة تتيح للعائلات مشاركة لحظات أطفالهم.',
      'بيئة مفتوحة مهيأة للرحلات المدرسية والأنشطة العلمية الجماعية.',
    ];

    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D8DFD2] pb-5 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#55675D]">
                <span className="font-semibold text-[#186873] tabular-nums">
                  {slide.numberLabel}
                </span>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <span>{slide.chapter}</span>
              </div>
              <div className="mt-2 overflow-hidden">
                <motion.h2
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
                  className="font-display text-3xl font-bold text-[#172A22] sm:text-4xl"
                >
                  {slide.title}
                </motion.h2>
              </div>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="max-w-md text-sm leading-relaxed text-[#4D5F55] sm:text-[15px]"
            >
              {slide.subtitle}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {slide.points.map((point, idx) => (
              <motion.article
                key={point}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: 0.22 + idx * 0.11,
                  ease: EASE_OUT_EXPO,
                }}
                className="flex flex-col"
              >
                <MediaFrame
                  image={slide.images[idx]}
                  aspectClass="aspect-[4/3]"
                  delay={0.22 + idx * 0.11}
                  onExpand={() => onExpandImage(slide.images, idx)}
                />
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-xs font-semibold text-[#186873] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#172A22]">
                    {point}
                  </h3>
                </div>
                <p className="mt-1.5 pr-7 text-sm leading-relaxed text-[#4D5F55]">
                  {audienceDetails[idx]}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Slide 6: Aerial Kinetic Playground
  if (slide.layout === 'aerial-kinetic') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
              compact
            />
          </div>

          <div className="grid grid-cols-12 gap-4 lg:col-span-8">
            <div className="col-span-12">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[16/10]"
                delay={0.2}
                showCaption
                onExpand={() => onExpandImage(slide.images, 0)}
              />
            </div>
            <div className="col-span-7 sm:col-span-6">
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[16/10]"
                delay={0.36}
                onExpand={() => onExpandImage(slide.images, 1)}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: EASE_OUT_EXPO }}
              className="col-span-5 flex items-end pb-1 sm:col-span-6"
            >
              <p className="border-t border-[#D8DFD2] pt-3 text-xs leading-relaxed text-[#4D5F55] sm:text-sm">
                تنوع الارتفاعات والمسارات المنحنية يشجع الأطفال على التسلق والجري والتوازن بأمان تام.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 7: Deep Botanical Contrast Moment (Interactive & Mental Play)
  if (slide.layout === 'interactive-focus') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto bg-[#13261F] px-6 pb-20 pt-20 text-white sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
              dark
              compact
            />
          </div>

          <div className="grid grid-cols-12 items-center gap-4 lg:col-span-7">
            <div className="col-span-12 sm:col-span-7">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[4/3]"
                delay={0.22}
                dark
                showCaption
                onExpand={() => onExpandImage(slide.images, 0)}
              />
            </div>
            <div className="col-span-12 sm:col-span-5">
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[3/4]"
                delay={0.38}
                dark
                showCaption
                onExpand={() => onExpandImage(slide.images, 1)}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 8: Science Mosaic Bento
  if (slide.layout === 'science-mosaic') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
              compact
            />
          </div>

          <div className="grid grid-cols-12 gap-4 lg:col-span-8">
            <div className="col-span-12">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[16/9]"
                delay={0.18}
                showCaption
                onExpand={() => onExpandImage(slide.images, 0)}
              />
            </div>
            <div className="col-span-12 sm:col-span-6">
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[16/10]"
                delay={0.32}
                showCaption
                onExpand={() => onExpandImage(slide.images, 1)}
              />
            </div>
            <div className="col-span-12 sm:col-span-6">
              <MediaFrame
                image={slide.images[2]}
                aspectClass="aspect-[16/10]"
                delay={0.44}
                showCaption
                onExpand={() => onExpandImage(slide.images, 2)}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 9: Serenity Reading & Seating Pair
  if (slide.layout === 'serenity-pair') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto bg-[#F0F2EC] px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#55675D]">
                <span className="font-semibold text-[#1F6F54] tabular-nums">
                  {slide.numberLabel}
                </span>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <span>{slide.chapter}</span>
              </div>
              <div className="mt-2 overflow-hidden">
                <motion.h2
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.1, ease: EASE_OUT_EXPO }}
                  className="font-display text-3xl font-bold text-[#172A22] sm:text-4xl"
                >
                  {slide.title}
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="mt-3 max-w-lg text-sm leading-relaxed text-[#4D5F55] sm:text-[15px]"
              >
                {slide.subtitle}
              </motion.p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#D3DCD0] pt-4 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:pt-0">
              {slide.points.map((point, idx) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.26 + idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="flex items-baseline gap-3 border-b border-[#D5DDD2] pb-2.5"
                >
                  <span className="text-xs font-semibold text-[#1F6F54] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-[#1D3228] sm:text-[15px]">
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="md:col-span-7">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[16/10]"
                delay={0.22}
                showCaption
                onExpand={() => onExpandImage(slide.images, 0)}
              />
            </div>
            <div className="md:col-span-5">
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[4/3] md:aspect-auto md:h-[calc(100%-26px)]"
                delay={0.38}
                showCaption
                onExpand={() => onExpandImage(slide.images, 1)}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 10: Interactive Architectural Masterplan & Pathways
  if (slide.layout === 'masterplan') {
    const activePin =
      MASTERPLAN_PINS.find((pin) => pin.id === hoveredPinId) ?? MASTERPLAN_PINS[0];

    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto bg-[#6d8254] px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Right column: Text + small bicycle pathway photo */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
              compact
            />

            {/* Selected pin quick card */}
            <motion.div
              key={activePin.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="flex flex-col gap-2 rounded-2xl border border-[#DCE2D6] bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#172A22]">
                  <Compass className="h-4 w-4" style={{ color: activePin.accent }} />
                  <span>{activePin.label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateToSlide(activePin.targetSlide)}
                  className="text-xs font-medium text-[#1F6F54] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                >
                  الانتقال للشريحة
                </button>
              </div>
              <p className="text-xs leading-relaxed text-[#4D5F55]">{activePin.summary}</p>
            </motion.div>
          </div>

          {/* Center: Interactive Top-Down Masterplan */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.78, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="relative mx-auto aspect-[3/4] max-h-[68vh] w-full overflow-hidden rounded-[26px] bg-[#E6ECE1] ring-1 ring-[#D4DDD0]"
            >
              <img
                src={slide.images[0].src}
                alt={slide.images[0].alt}
                referrerPolicy="no-referrer"
                onClick={() => onExpandImage(slide.images, 0)}
                className="h-full w-full cursor-zoom-in bg-[#e5d5d5] object-cover"
              />

              {/* Interactive Zone Pins */}
              {MASTERPLAN_PINS.map((pin, idx) => {
                const isSelected = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                    onMouseEnter={() => setHoveredPinId(pin.id)}
                    onFocus={() => setHoveredPinId(pin.id)}
                    onClick={() => {
                      setHoveredPinId(pin.id);
                      onNavigateToSlide(pin.targetSlide);
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                      isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-110'
                    }`}
                    aria-label={`${pin.label} — انتقل للشريحة`}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white shadow-lg tabular-nums"
                      style={{ backgroundColor: pin.accent }}
                    >
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </motion.div>
            <p className="mt-2 text-center text-[11px] text-[#55675D]">{slide.note}</p>
          </div>

          {/* Left: Safe cycling pathway portrait */}
          <div className="hidden lg:col-span-3 lg:block">
            <MediaFrame
              image={slide.images[1]}
              aspectClass="aspect-[3/4]"
              delay={0.36}
              showCaption
              onExpand={() => onExpandImage(slide.images, 1)}
            />
          </div>
        </div>
      </section>
    );
  }

  // Slide 11: Natural & Environmental Elements Triptych
  if (slide.layout === 'nature-triptych') {
    return (
      <section className="garden-scroll flex h-full w-full items-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SlideTextBlock
              numberLabel={slide.numberLabel}
              chapter={slide.chapter}
              title={slide.title}
              subtitle={slide.subtitle}
              points={slide.points}
              accent={slide.accent}
              compact
            />
          </div>

          <div className="grid grid-cols-12 items-stretch gap-3.5 sm:gap-4 lg:col-span-8">
            <div className="col-span-6 sm:col-span-5">
              <MediaFrame
                image={slide.images[2]}
                aspectClass="aspect-[3/4]"
                delay={0.2}
                showCaption
                onExpand={() => onExpandImage(slide.images, 2)}
              />
            </div>
            <div className="col-span-6 flex flex-col gap-3.5 sm:col-span-7 sm:gap-4">
              <MediaFrame
                image={slide.images[0]}
                aspectClass="aspect-[16/10]"
                delay={0.3}
                showCaption
                onExpand={() => onExpandImage(slide.images, 0)}
              />
              <MediaFrame
                image={slide.images[1]}
                aspectClass="aspect-[16/10]"
                delay={0.42}
                onExpand={() => onExpandImage(slide.images, 1)}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Slide 12: Conclusion Finale
  return (
    <section className="relative flex h-full w-full items-center overflow-hidden bg-[#0E1E17] text-white">
      <img
        src={slide.images[0].src}
        alt={slide.images[0].alt}
        referrerPolicy="no-referrer"
        className="animate-ken-burns absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#091510] via-[#0E2018]/88 to-[#0B1913]/82"
      />

      <div className="garden-scroll relative z-20 mx-auto flex h-full w-full max-w-7xl flex-col justify-center overflow-y-auto px-6 pb-20 pt-20 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-2.5 text-xs font-medium text-[#F3BE5F]"
            >
              <span className="tabular-nums">{slide.numberLabel}</span>
              <span aria-hidden="true" className="text-white/40">
                /
              </span>
              <span className="text-white/80">{slide.chapter}</span>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-4 font-display text-2xl font-semibold leading-[1.55] text-white sm:text-3xl lg:text-[2.1rem]"
            >
              «{slide.quote}»
            </motion.blockquote>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: EASE_OUT_EXPO }}
              style={{ transformOrigin: 'right center' }}
              className="my-6 h-[2px] w-20 rounded-full bg-[#6FE3B5]"
            />

            <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {slide.points.map((point, idx) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.38 + idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="flex items-baseline gap-3 border-b border-white/15 pb-2.5"
                >
                  <span className="text-xs font-semibold text-[#6FE3B5] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-white/92 sm:text-[15.5px]">
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.65, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F6F54] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#278565] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                <span>إعادة العرض من البداية</span>
              </button>
              <button
                type="button"
                onClick={onOpenOverview}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
              >
                <LayoutGrid className="h-4 w-4" />
                <span>خريطة الشرائح</span>
              </button>
            </motion.div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Full narrated Arabic urban design analysis video */}
            <VideoFrame
              video={VIDEOS.urbanDesignAnalysis}
              mode="feature"
              aspectClass="aspect-[16/9]"
              delay={0.22}
              dark
              onExpand={onExpandVideo}
            />

            {/* Curated compact mosaic preview of key slides */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { img: slide.images[1], target: 7, label: 'العلمية' },
                { img: slide.images[2], target: 8, label: 'القراءة' },
                { img: slide.images[3], target: 5, label: 'الحركية' },
                { img: slide.images[0], target: 0, label: 'الشاملة' },
              ].map((tile, idx) => (
                <motion.button
                  key={tile.label}
                  type="button"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.34 + idx * 0.06, ease: EASE_OUT_EXPO }}
                  onClick={() => onNavigateToSlide(tile.target)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/15"
                >
                  <img
                    src={tile.img.src}
                    alt={tile.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute bottom-1.5 right-2 text-[10px] font-medium text-white">
                    {tile.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Final Credits */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: EASE_OUT_EXPO }}
              className="border-t border-white/15 pt-4 text-xs text-white/80 sm:text-sm"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="text-white/55">إعداد الطالبات:</span>
                <span className="font-medium text-white">{PRESENTATION_CREDITS.students[0]}</span>
                <span aria-hidden="true" className="text-[#F3BE5F]">
                  ·
                </span>
                <span className="font-medium text-white">{PRESENTATION_CREDITS.students[1]}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-white/55">الإشراف:</span>
                <span className="font-medium text-white">{PRESENTATION_CREDITS.supervisor}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
