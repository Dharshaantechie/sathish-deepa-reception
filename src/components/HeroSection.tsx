import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { CholaDivider, CholaPillar, TempleBell } from './CholaMotifs';

interface HeroSectionProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isVideoPlaying: boolean;
  onToggleVideo: () => void;
  isVideoMuted: boolean;
  onToggleVideoMute: () => void;
  videoError: boolean;
  onVideoError: () => void;
  introDone: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  videoRef,
  isVideoPlaying,
  onToggleVideo,
  isVideoMuted,
  onToggleVideoMute,
  videoError,
  onVideoError,
  introDone,
}) => {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#15100D]"
    >
      {/* Full-screen user-uploaded couple video background */}
      {!videoError ? (
        <video
          ref={videoRef}
          src={INVITATION.media.video}
          poster={INVITATION.media.photo1}
          autoPlay
          loop
          muted={isVideoMuted}
          playsInline
          preload="metadata"
          onError={onVideoError}
          className="absolute inset-0 h-full w-full object-cover object-[50%_28%] scale-[1.02] brightness-[0.82] contrast-[1.06]"
        />
      ) : (
        <img
          src={INVITATION.media.photo1}
          alt="Sathish Kumar and Deepa Dharshini"
          className="absolute inset-0 h-full w-full object-cover object-[50%_22%] brightness-[0.65] contrast-[1.06]"
        />
      )}

      {/* Balanced royal maroon-charcoal scrim — keeps video warmly visible while preserving gold text readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(21,16,13,0.72) 0%, rgba(53,11,18,0.42) 38%, rgba(21,16,13,0.58) 72%, rgba(21,16,13,0.96) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(21,16,13,0.22) 0%, rgba(21,16,13,0.76) 100%)',
        }}
      />

      {/* Side carved Chola temple pillars (visible on tablet/desktop) */}
      <CholaPillar side="left" className="hidden md:block absolute left-0 top-0 h-full w-14 lg:w-20 opacity-85" />
      <CholaPillar side="right" className="hidden md:block absolute right-0 top-0 h-full w-14 lg:w-20 opacity-85" />

      {/* Hanging antique bronze temple bells */}
      <TempleBell className="absolute top-0 left-5 sm:left-14 lg:left-24 w-8 sm:w-11 opacity-85" />
      <TempleBell delayed className="absolute top-0 right-5 sm:right-14 lg:right-24 w-8 sm:w-11 opacity-85" />

      {/* Top inline subtle video playback controls */}
      <div className="absolute top-5 left-1/2 z-20 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#D4AF62]/35 bg-[#15100D]/55 px-3 py-1 backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleVideo}
          className="inline-flex items-center gap-1.5 text-[11px] font-royal tracking-[0.18em] uppercase text-[#EED290] transition hover:text-[#FFF5D6] cursor-pointer"
          aria-label={isVideoPlaying ? 'Pause background video' : 'Play background video'}
        >
          {isVideoPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{isVideoPlaying ? 'Pause Film' : 'Play Film'}</span>
        </button>
        <span className="h-3 w-px bg-[#D4AF62]/35" />
        <button
          type="button"
          onClick={onToggleVideoMute}
          className="inline-flex items-center gap-1.5 text-[11px] font-royal tracking-[0.18em] uppercase text-[#EED290] transition hover:text-[#FFF5D6] cursor-pointer"
          aria-label={isVideoMuted ? 'Unmute video' : 'Mute video'}
        >
          {isVideoMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
          <span>{isVideoMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </div>

      {/* Main Couple Introduction Typography */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-royal text-[11px] sm:text-xs tracking-[0.42em] uppercase text-[#EED290] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
        >
          With the Blessings of Our Families
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={introDone ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.6 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-2"
        >
          <CholaDivider />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.06em] text-gold-shimmer drop-shadow-[0_6px_26px_rgba(0,0,0,0.92)]"
        >
          {INVITATION.groom}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="my-2 sm:my-3 flex items-center gap-4"
        >
          <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF62]/80" />
          <span className="font-display text-2xl sm:text-3xl md:text-4xl text-[#EED290] drop-shadow-[0_2px_16px_rgba(212,175,98,0.5)]">
            &amp;
          </span>
          <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF62]/80" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 1.0, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-[0.06em] text-gold-shimmer drop-shadow-[0_6px_26px_rgba(0,0,0,0.92)]"
        >
          {INVITATION.bride}
        </motion.h2>

        {/* Subtitles (English & Tamil) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className="mt-7 space-y-2 rounded-2xl border border-[#D4AF62]/25 bg-[#15100D]/42 px-6 py-4 backdrop-blur-[4px]"
        >
          <p className="font-body text-lg sm:text-2xl italic tracking-wide text-[#F5EBD7] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            &ldquo;{INVITATION.subtitleEn}&rdquo;
          </p>
          <p className="font-tamil text-sm sm:text-lg text-[#EED290] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            &ldquo;{INVITATION.subtitleTa}&rdquo;
          </p>
        </motion.div>

        {/* Quick date pill */}
        <motion.a
          href="#reception"
          initial={{ opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#D4AF62]/60 bg-[#350B12]/72 px-6 py-2.5 font-royal text-xs sm:text-sm tracking-[0.22em] uppercase text-[#FFF1C9] shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:border-[#EED290] hover:bg-[#4B111A]/85"
        >
          <span>{INVITATION.dateDisplay}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#EED290]" />
          <span>{INVITATION.timeDisplay}</span>
        </motion.a>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#reception"
        aria-label="Scroll to reception invitation"
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.35 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-[#D4AF62]/85 hover:text-[#FFF1C9]"
      >
        <span className="font-royal text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
};
