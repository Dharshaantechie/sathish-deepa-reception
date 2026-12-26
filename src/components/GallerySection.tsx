import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Expand, Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { CholaDivider, CornerOrnament } from './CholaMotifs';

gsap.registerPlugin(ScrollTrigger);

interface GallerySectionProps {
  onStoryPlay?: () => void;
  onStoryStop?: () => void;
}

interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  captionEn: string;
  captionTa: string;
  objectPosition: string;
  aspectClass: string;
}

const COUPLE_PHOTOS: PhotoItem[] = [
  {
    id: 'photo-1',
    src: INVITATION.media.photo1,
    alt: 'Sathish Kumar and Deepa Dharshini standing together in traditional royal purple attire',
    captionEn: 'Together in Grace',
    captionTa: 'இரு மனங்கள் இணையும் தருணம்',
    objectPosition: 'object-[50%_18%]',
    aspectClass: 'aspect-[4/4.4]',
  },
  {
    id: 'photo-2',
    src: INVITATION.media.photo2,
    alt: 'Sathish Kumar and Deepa Dharshini smiling warmly together',
    captionEn: 'Forever Begins Here',
    captionTa: 'என்றென்றும் இணைந்திருக்கும் அன்பு',
    objectPosition: 'object-[36%_18%]',
    aspectClass: 'aspect-[4/4.4]',
  },
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  onStoryPlay,
  onStoryStop,
}) => {
  const [selected, setSelected] = useState<PhotoItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const filmCardRef = useRef<HTMLDivElement>(null);
  const storyVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isStoryPlaying, setIsStoryPlaying] = useState(false);
  const [isStoryMuted, setIsStoryMuted] = useState(false);
  const cardLeftRef = useRef<HTMLDivElement>(null);
  const cardRightRef = useRef<HTMLDivElement>(null);

  const toggleStoryPlay = () => {
    const vid = storyVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      if (!vid.muted) onStoryPlay?.();
      void vid.play().catch(() => {
        onStoryStop?.();
      });
    } else {
      vid.pause();
    }
  };

  const toggleStoryMute = () => {
    const vid = storyVideoRef.current;
    if (!vid) return;
    const next = !vid.muted;
    vid.muted = next;
    setIsStoryMuted(next);
    if (!next && !vid.paused) {
      onStoryPlay?.();
    } else if (next) {
      onStoryStop?.();
    }
  };

  const openStoryFullscreen = () => {
    const vid = storyVideoRef.current as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | null;
    if (!vid) return;
    if (vid.requestFullscreen) {
      void vid.requestFullscreen().catch(() => {});
    } else if (vid.webkitEnterFullscreen) {
      vid.webkitEnterFullscreen();
    }
  };

  // Automatically pause the story video when scrolled out of view (unless fullscreen)
  // so the celebration background song smoothly resumes while scrolling away.
  useEffect(() => {
    const target = filmCardRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || entry.isIntersecting) return;
        const vid = storyVideoRef.current;
        if (document.fullscreenElement === vid) return;
        if (vid && !vid.paused) {
          vid.pause();
        }
        onStoryStop?.();
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [onStoryStop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // GSAP ScrollTrigger: reveal Photo 1 & Photo 2 from distinct 3D perspective depths
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0.1, y: 42, rotateX: 24, transformPerspective: 1000 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              end: 'top 42%',
              scrub: 0.75,
            },
          }
        );
      }

      if (filmCardRef.current) {
        gsap.fromTo(
          filmCardRef.current,
          { opacity: 0.14, y: 58, scale: 0.92, rotateX: 12, transformPerspective: 1200 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: filmCardRef.current,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.85,
            },
          }
        );
      }

      if (cardLeftRef.current) {
        gsap.fromTo(
          cardLeftRef.current,
          {
            opacity: 0.12,
            x: -56,
            y: 64,
            scale: 0.86,
            rotateY: 26,
            rotateX: 8,
            transformPerspective: 1200,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardLeftRef.current,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.85,
            },
          }
        );
      }

      if (cardRightRef.current) {
        gsap.fromTo(
          cardRightRef.current,
          {
            opacity: 0.12,
            x: 56,
            y: 88,
            scale: 0.86,
            rotateY: -26,
            rotateX: 8,
            transformPerspective: 1200,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardRightRef.current,
              start: 'top 94%',
              end: 'top 38%',
              scrub: 0.85,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 perspective-1200"
      style={{
        background:
          'linear-gradient(180deg, rgba(20,7,9,0.22) 0%, rgba(21,16,13,0.18) 50%, rgba(20,7,9,0.26) 100%)',
      }}
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <div
          ref={headingRef}
          className="flex flex-col items-center text-center preserve-3d will-change-transform"
        >
          <p className="font-royal text-[11px] sm:text-xs tracking-[0.4em] uppercase text-[#EED290] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Cherished Portraits
          </p>
          <h2 className="mt-2 font-royal text-2xl sm:text-4xl md:text-5xl tracking-[0.16em] text-gold-foil text-3d-gold">
            Sathish &amp; Deepa
          </h2>
          <CholaDivider className="mt-3" />
          <p className="mt-3 max-w-lg font-body text-base sm:text-xl italic text-[#F5EBD7]/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            A Little Journey Through Our Beautiful Story
          </p>
        </div>

        {/* Animated Tamil Village Love-Story Short Film */}
        <div
          ref={filmCardRef}
          className="mt-12 preserve-3d will-change-transform"
        >
          <div className="royal-frame relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#350B12]/92 to-[#15100D]/96 p-2.5 sm:p-4 shadow-[0_28px_72px_rgba(0,0,0,0.72)]">
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF62]/45 bg-[#120608]">
              <video
                ref={storyVideoRef}
                src={INVITATION.media.storyVideo}
                poster={INVITATION.media.storyPoster}
                playsInline
                preload="metadata"
                controls={isStoryPlaying}
                onPlay={() => {
                  setIsStoryPlaying(true);
                  if (!storyVideoRef.current?.muted) onStoryPlay?.();
                }}
                onPause={() => {
                  setIsStoryPlaying(false);
                  onStoryStop?.();
                }}
                onEnded={() => {
                  setIsStoryPlaying(false);
                  onStoryStop?.();
                }}
                onVolumeChange={() => {
                  const vid = storyVideoRef.current;
                  if (vid) {
                    setIsStoryMuted(vid.muted);
                    if (!vid.muted && !vid.paused) {
                      onStoryPlay?.();
                    } else if (vid.muted) {
                      onStoryStop?.();
                    }
                  }
                }}
                className="h-full w-full object-cover"
              />

              {/* Centered luxury play trigger before playback starts */}
              {!isStoryPlaying && (
                <button
                  type="button"
                  onClick={toggleStoryPlay}
                  aria-label="Play our Tamil village love story video"
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#15080B]/70 via-[#15080B]/20 to-[#15080B]/30 transition hover:bg-[#15080B]/40 cursor-pointer"
                >
                  <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-[#EED290]/90 bg-[#350B12]/85 text-[#FFF1C9] shadow-[0_0_38px_rgba(212,175,98,0.5)] backdrop-blur-md transition duration-300 group-hover:scale-110">
                    <Play className="h-7 w-7 sm:h-8 sm:w-8 ml-1 fill-[#EED290] text-[#EED290]" />
                  </span>
                  <span className="mt-4 rounded-full border border-[#D4AF62]/55 bg-[#1B060B]/75 px-4 py-1 font-royal text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#FFF1C9] backdrop-blur-sm">
                    Watch Our Love Story
                  </span>
                </button>
              )}
            </div>

            {/* Subtle antique-gold control bar beneath the film frame */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="font-body text-sm sm:text-base italic text-[#EED290]/95">
                A Beautiful Tamil Village Love Story &bull; 0:56
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleStoryPlay}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF62]/55 bg-[#2A090F]/85 px-3.5 py-1.5 font-royal text-[10px] tracking-[0.2em] uppercase text-[#FFF1C9] transition hover:border-[#EED290] cursor-pointer"
                >
                  {isStoryPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {isStoryPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={toggleStoryMute}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF62]/45 bg-[#15100D]/80 text-[#EED290] transition hover:border-[#EED290] cursor-pointer"
                  aria-label={isStoryMuted ? 'Unmute story video' : 'Mute story video'}
                >
                  {isStoryMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={openStoryFullscreen}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF62]/45 bg-[#15100D]/80 text-[#EED290] transition hover:border-[#EED290] cursor-pointer"
                  aria-label="Open story video fullscreen"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Two genuine uploaded couple photographs entering from 3D depth */}
        <div className="mt-14 grid grid-cols-1 gap-9 md:grid-cols-2 md:gap-12 perspective-1200">
          {COUPLE_PHOTOS.map((photo, idx) => (
            <div
              key={photo.id}
              ref={idx === 0 ? cardLeftRef : cardRightRef}
              className="preserve-3d will-change-transform"
            >
              <motion.figure
                whileHover={{ y: -8, rotateX: 3, rotateY: idx === 0 ? 4 : -4 }}
                transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                className="group relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(photo)}
                  className="royal-frame block w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#350B12]/94 to-[#15100D]/96 p-3 sm:p-4 text-left transition shadow-[0_28px_70px_rgba(0,0,0,0.72)] cursor-pointer"
                  aria-label={`Expand photograph: ${photo.captionEn}`}
                >
                  <CornerOrnament position="tl" />
                  <CornerOrnament position="tr" />
                  <CornerOrnament position="bl" />
                  <CornerOrnament position="br" />

                  <div
                    className={`relative w-full overflow-hidden rounded-xl border border-[#D4AF62]/35 bg-[#15100D] ${photo.aspectClass}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${photo.objectPosition} cinematic-photo-grade transition-transform duration-700 ease-out group-hover:scale-[1.045]`}
                    />

                    {/* Subtle warm gold vignette without covering faces */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(21,16,13,0.06) 0%, rgba(21,16,13,0) 55%, rgba(21,16,13,0.68) 100%)',
                      }}
                    />

                    {/* Expand icon */}
                    <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EED290]/60 bg-[#15100D]/65 text-[#EED290] opacity-85 backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-[#350B12]/90">
                      <Expand className="h-4 w-4" />
                    </span>

                    {/* Subtle bottom caption */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <p className="font-royal text-sm sm:text-base tracking-[0.18em] uppercase text-[#FFF1C9] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                        {photo.captionEn}
                      </p>
                      <p className="font-tamil text-xs sm:text-sm text-[#EED290]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                        {photo.captionTa}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.figure>
            </div>
          ))}
        </div>
      </div>

      {/* Click-to-expand Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0706]/94 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selected.captionEn}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF62]/60 bg-[#350B12]/80 text-[#FFF1C9] transition hover:bg-[#4F151E] cursor-pointer"
              aria-label="Close expanded photo"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-3xl overflow-hidden rounded-2xl border border-[#D4AF62]/65 bg-[#15100D] p-2 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[76vh] w-auto rounded-xl object-contain cinematic-photo-grade mx-auto"
              />
              <div className="pt-3 pb-1 text-center">
                <p className="font-royal text-sm tracking-[0.2em] uppercase text-[#FFF1C9]">
                  {selected.captionEn}
                </p>
                <p className="font-tamil text-xs text-[#EED290]">{selected.captionTa}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
