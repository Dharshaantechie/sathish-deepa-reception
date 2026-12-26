import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Film,
  SlidersHorizontal,
  X,
} from 'lucide-react';

interface MediaControlsProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  isMusicMuted: boolean;
  onToggleMusicMute: () => void;
  musicVolume: number;
  onMusicVolumeChange: (v: number) => void;
  musicError: boolean;
  showCelebrationToast: boolean;
  isVideoPlaying: boolean;
  onToggleVideo: () => void;
  isVideoMuted: boolean;
  onToggleVideoMute: () => void;
}

/**
 * Premium Royal Circular Floating Music Control fixed at bottom-right.
 * Features antique-gold outer ring, dark maroon body, subtle rotating ring
 * & golden glow while playing, animated sound-wave visualiser, subtle
 * "Enjoy the Celebration" message, and expandable play/pause/mute/volume panel.
 */
export const MediaControls: React.FC<MediaControlsProps> = ({
  isMusicPlaying,
  onToggleMusic,
  isMusicMuted,
  onToggleMusicMute,
  musicVolume,
  onMusicVolumeChange,
  musicError,
  showCelebrationToast,
  isVideoPlaying,
  onToggleVideo,
  isVideoMuted,
  onToggleVideoMute,
}) => {
  const [expanded, setExpanded] = useState(false);

  const effectivelyAudible = isMusicPlaying && !isMusicMuted && musicVolume > 0.01;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {/* Expandable Audio & Video Control Panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-64 rounded-2xl border border-[#D4AF62]/55 bg-[#1B070B]/94 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.72)] backdrop-blur-xl"
            role="dialog"
            aria-label="Music and video controls"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#D4AF62]/20 pb-2">
              <div className="flex items-center gap-2 text-xs font-royal tracking-[0.2em] uppercase text-[#EED290]">
                <Music className="h-3.5 w-3.5" />
                Royal Soundtrack
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="text-[#D4AF62]/75 transition hover:text-[#F5EBD7] cursor-pointer"
                aria-label="Close music controls"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {musicError ? (
              <p className="rounded-lg border border-[#D4AF62]/30 bg-[#350B12]/60 px-3 py-2 text-xs text-[#F5EBD7]/85">
                Audio could not be loaded on this device. You can still enjoy the invitation and video.
              </p>
            ) : (
              <div className="space-y-3">
                {/* Status + Sound-wave visualiser */}
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#F5EBD7]">
                      Enjoy the Celebration
                    </p>
                    <p className="text-[11px] text-[#EED290]/85">
                      {isMusicPlaying
                        ? isMusicMuted
                          ? 'Muted'
                          : 'Now Playing'
                        : 'Paused — Tap Play'}
                    </p>
                  </div>

                  {/* Live animated sound-wave bars */}
                  <div
                    className="flex h-5 items-end gap-[3px] px-1"
                    aria-hidden="true"
                  >
                    <span
                      className={`w-[3px] h-3.5 rounded-full bg-[#EED290] ${
                        effectivelyAudible ? 'animate-wave-bar-1' : 'opacity-35 scale-y-[0.35]'
                      }`}
                    />
                    <span
                      className={`w-[3px] h-5 rounded-full bg-[#FFF1C9] ${
                        effectivelyAudible ? 'animate-wave-bar-2' : 'opacity-35 scale-y-[0.35]'
                      }`}
                    />
                    <span
                      className={`w-[3px] h-4 rounded-full bg-[#D4AF62] ${
                        effectivelyAudible ? 'animate-wave-bar-3' : 'opacity-35 scale-y-[0.35]'
                      }`}
                    />
                    <span
                      className={`w-[3px] h-3 rounded-full bg-[#EED290] ${
                        effectivelyAudible ? 'animate-wave-bar-4' : 'opacity-35 scale-y-[0.35]'
                      }`}
                    />
                  </div>
                </div>

                {/* Play / Pause & Mute / Unmute Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleMusic}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF62]/65 bg-gradient-to-b from-[#4F151E] to-[#2B080E] px-3 py-1.5 font-royal text-[11px] tracking-[0.18em] uppercase text-[#FFF1C9] transition hover:border-[#EED290] cursor-pointer"
                    aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
                  >
                    {isMusicPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 ml-0.5" /> Play
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onToggleMusicMute}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D4AF62]/45 bg-[#15100D]/80 px-3 py-1.5 font-royal text-[11px] tracking-[0.18em] uppercase text-[#EED290] transition hover:border-[#EED290] hover:text-[#FFF1C9] cursor-pointer"
                    aria-label={isMusicMuted ? 'Unmute background music' : 'Mute background music'}
                  >
                    {isMusicMuted || musicVolume <= 0.01 ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" /> Unmute
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" /> Mute
                      </>
                    )}
                  </button>
                </div>

                {/* Volume Slider */}
                <div className="flex items-center gap-2.5 pt-0.5">
                  {isMusicMuted || musicVolume <= 0.01 ? (
                    <VolumeX className="h-3.5 w-3.5 shrink-0 text-[#D4AF62]/60" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#EED290]" />
                  )}
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={isMusicMuted ? 0 : musicVolume}
                    onChange={(e) => onMusicVolumeChange(parseFloat(e.target.value))}
                    aria-label="Music volume"
                    className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#D4AF62]/25 accent-[#D4AF62]"
                  />
                  <span className="w-8 text-right text-[11px] tabular-nums text-[#EED290]">
                    {Math.round((isMusicMuted ? 0 : musicVolume) * 100)}%
                  </span>
                </div>
              </div>
            )}

            {/* Background Video Controls */}
            <div className="mt-3.5 flex items-center justify-between border-t border-[#D4AF62]/20 pt-3">
              <div className="flex items-center gap-2 text-xs text-[#F5EBD7]">
                <Film className="h-3.5 w-3.5 text-[#D4AF62]" />
                <span>Couple Video</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleVideo}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF62]/45 bg-[#15100D]/80 text-[#EED290] transition hover:border-[#EED290] cursor-pointer"
                  aria-label={isVideoPlaying ? 'Pause video' : 'Play video'}
                >
                  {isVideoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={onToggleVideoMute}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF62]/45 bg-[#15100D]/80 text-[#EED290] transition hover:border-[#EED290] cursor-pointer"
                  aria-label={isVideoMuted ? 'Unmute video sound' : 'Mute video sound'}
                >
                  {isVideoMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main bottom-right floating control row */}
      <div className="flex items-center gap-2.5">
        {/* Subtle "Enjoy the Celebration" floating pill message */}
        <AnimatePresence>
          {showCelebrationToast && !expanded && (
            <motion.button
              type="button"
              onClick={() => setExpanded(true)}
              initial={{ opacity: 0, x: 14, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/50 bg-[#25070C]/88 px-3.5 py-1.5 text-[11px] font-royal tracking-[0.16em] uppercase text-[#FFF1C9] shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:border-[#EED290] cursor-pointer"
            >
              <span>Enjoy the Celebration</span>
              {effectivelyAudible && (
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="w-[2px] h-2 rounded-full bg-[#EED290] animate-wave-bar-1" />
                  <span className="w-[2px] h-3 rounded-full bg-[#FFF1C9] animate-wave-bar-2" />
                  <span className="w-[2px] h-2.5 rounded-full bg-[#D4AF62] animate-wave-bar-3" />
                </span>
              )}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Small settings/mixer button for mute, volume & video */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF62]/55 bg-[#1E070B]/90 text-[#EED290] shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-[#EED290] hover:bg-[#350B12] cursor-pointer"
          aria-label="Open volume and mute controls"
          aria-expanded={expanded}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </motion.button>

        {/* Primary Circular Royal Music-Control Button */}
        <div className="relative flex items-center justify-center">
          {/* Soft golden breathing glow when playing */}
          {effectivelyAudible && (
            <span
              className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#D4AF62]/30 blur-md animate-pulse"
              aria-hidden="true"
            />
          )}

          {/* Subtle rotating ornamental antique-gold outer ring */}
          <span
            className={`pointer-events-none absolute -inset-[4px] rounded-full border border-dashed border-[#EED290]/75 ${
              effectivelyAudible ? 'animate-slow-spin' : 'opacity-45'
            }`}
            aria-hidden="true"
          />

          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={onToggleMusic}
            className="relative flex h-13 w-13 sm:h-14 sm:w-14 flex-col items-center justify-center rounded-full border-2 border-[#D4AF62] bg-gradient-to-b from-[#49111A] via-[#350B12] to-[#1D0509] text-[#FFF1C9] shadow-[0_10px_30px_rgba(0,0,0,0.7),0_0_18px_rgba(212,175,98,0.28)] transition hover:border-[#EED290] cursor-pointer"
            aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
            title={isMusicPlaying ? 'Pause music (Enjoy the Celebration)' : 'Play music'}
          >
            {/* Inner subtle hairline ring */}
            <span
              className="pointer-events-none absolute inset-[3px] rounded-full border border-[#EED290]/28"
              aria-hidden="true"
            />

            <Music
              className={`h-5 w-5 text-[#EED290] transition-transform duration-300 ${
                effectivelyAudible ? 'scale-105' : 'opacity-80'
              }`}
            />

            {/* Small sound-wave visualiser inside button when playing */}
            {effectivelyAudible ? (
              <span className="mt-0.5 flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                <span className="w-[2px] h-2 rounded-full bg-[#EED290] animate-wave-bar-1" />
                <span className="w-[2px] h-2.5 rounded-full bg-[#FFF1C9] animate-wave-bar-2" />
                <span className="w-[2px] h-2 rounded-full bg-[#D4AF62] animate-wave-bar-3" />
                <span className="w-[2px] h-1.5 rounded-full bg-[#EED290] animate-wave-bar-4" />
              </span>
            ) : (
              <span className="mt-0.5 text-[7px] font-royal tracking-[0.16em] uppercase text-[#EED290]/85">
                {isMusicMuted ? 'Muted' : 'Play'}
              </span>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile compact "Enjoy the Celebration" caption (shown briefly on mobile too) */}
      <AnimatePresence>
        {showCelebrationToast && !expanded && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="sm:hidden rounded-full border border-[#D4AF62]/45 bg-[#21060A]/90 px-2.5 py-0.5 text-[9px] font-royal tracking-[0.16em] uppercase text-[#FFF1C9] shadow-[0_6px_18px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            Enjoy the Celebration
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};
