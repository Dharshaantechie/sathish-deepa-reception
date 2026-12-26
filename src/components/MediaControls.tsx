import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX, Film, SlidersHorizontal, X } from 'lucide-react';

interface MediaControlsProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  musicVolume: number;
  onMusicVolumeChange: (v: number) => void;
  isVideoPlaying: boolean;
  onToggleVideo: () => void;
  isVideoMuted: boolean;
  onToggleVideoMute: () => void;
  audioSourceLabel: string;
}

/**
 * Compact, royal antique-gold floating media dock for music & video playback controls.
 * Designed to stay thumb-friendly on mobile WhatsApp browsers without obstructing content.
 */
export const MediaControls: React.FC<MediaControlsProps> = ({
  isMusicPlaying,
  onToggleMusic,
  musicVolume,
  onMusicVolumeChange,
  isVideoPlaying,
  onToggleVideo,
  isVideoMuted,
  onToggleVideoMute,
  audioSourceLabel,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="w-64 rounded-2xl border border-[#D4AF62]/50 bg-[#1B090C]/92 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#D4AF62]/20 pb-2">
              <div className="flex items-center gap-2 text-xs font-royal tracking-[0.2em] uppercase text-[#EED290]">
                <Music className="h-3.5 w-3.5" />
                Ambience Controls
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="text-[#D4AF62]/70 hover:text-[#F5EBD7] cursor-pointer"
                aria-label="Close media controls"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Music toggle & volume */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#F5EBD7]">
                    Background Music
                  </p>
                  <p className="text-[11px] text-[#D4AF62]/80">{audioSourceLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={onToggleMusic}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF62]/60 bg-[#350B12] text-[#EED290] transition hover:bg-[#4F151E] cursor-pointer"
                  aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
                >
                  {isMusicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                {musicVolume <= 0.01 ? (
                  <VolumeX className="h-3.5 w-3.5 shrink-0 text-[#D4AF62]/60" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#EED290]" />
                )}
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={musicVolume}
                  onChange={(e) => onMusicVolumeChange(parseFloat(e.target.value))}
                  aria-label="Music volume"
                  className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#D4AF62]/25 accent-[#D4AF62]"
                />
                <span className="w-8 text-right text-[11px] text-[#D4AF62]">
                  {Math.round(musicVolume * 100)}%
                </span>
              </div>
            </div>

            {/* Background video controls */}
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

      {/* Primary compact floating bar */}
      <div className="flex items-center gap-2 rounded-full border border-[#D4AF62]/55 bg-[#1E080C]/88 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <button
          type="button"
          onClick={onToggleMusic}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#4F151E] to-[#2C090F] px-3.5 py-2 text-[11px] font-royal tracking-[0.18em] uppercase text-[#FFF1C9] border border-[#D4AF62]/40 transition hover:border-[#EED290] cursor-pointer"
          aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
        >
          {isMusicPlaying ? (
            <>
              <span className="flex items-end gap-[2px] h-3">
                <span className="w-[2px] h-2 bg-[#EED290] animate-pulse" />
                <span className="w-[2px] h-3 bg-[#FFF1C9] animate-pulse [animation-delay:150ms]" />
                <span className="w-[2px] h-1.5 bg-[#D4AF62] animate-pulse [animation-delay:300ms]" />
              </span>
              <span className="hidden sm:inline">Music On</span>
            </>
          ) : (
            <>
              <Music className="h-3.5 w-3.5 text-[#D4AF62]" />
              <span className="hidden sm:inline">Play Music</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF62]/35 text-[#EED290] transition hover:border-[#EED290] hover:bg-[#350B12] cursor-pointer"
          aria-label="Toggle audio and video controls"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
