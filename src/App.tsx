import React, { useEffect, useRef, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { INVITATION } from './data/invitation';
import { royalAmbient } from './lib/ambientAudio';
import { GoldParticles } from './components/GoldParticles';
import { TempleOpening3D } from './components/TempleOpening3D';
import { HeroSection } from './components/HeroSection';
import { ReceptionSection } from './components/ReceptionSection';
import { GallerySection } from './components/GallerySection';
import { FinalSection } from './components/FinalSection';
import { MediaControls } from './components/MediaControls';

export function App() {
  const [introKey, setIntroKey] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  // Background video state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  // Background music state: uses optional MP3 when configured, otherwise Web Audio Chola ambient drone
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasExternalMp3, setHasExternalMp3] = useState<boolean>(INVITATION.media.hasCustomMusic);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.45);
  const [audioSourceLabel, setAudioSourceLabel] = useState(
    INVITATION.media.hasCustomMusic ? 'Invitation Soundtrack' : 'Royal Temple Ambience'
  );

  // Cleanup ambient synth on unmount
  useEffect(() => {
    return () => {
      royalAmbient.pause();
    };
  }, []);

  const startMusic = useCallback(async () => {
    if (hasExternalMp3 && audioRef.current) {
      audioRef.current.volume = musicVolume;
      try {
        await audioRef.current.play();
        setIsMusicPlaying(true);
        return;
      } catch {
        // Fallback to Web Audio if audio file failed
      }
    }
    royalAmbient.start(musicVolume);
    setIsMusicPlaying(true);
    setAudioSourceLabel('Royal Temple Ambience');
  }, [hasExternalMp3, musicVolume]);

  const pauseMusic = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    royalAmbient.pause();
    setIsMusicPlaying(false);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      void startMusic();
    }
  }, [isMusicPlaying, pauseMusic, startMusic]);

  const handleVolumeChange = useCallback((v: number) => {
    setMusicVolume(v);
    if (audioRef.current) {
      audioRef.current.volume = v;
    }
    royalAmbient.setVolume(v);
    if (videoRef.current && !isVideoMuted) {
      videoRef.current.volume = v;
    }
  }, [isVideoMuted]);

  const handleToggleVideo = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {});
      setIsVideoPlaying(true);
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  }, []);

  const handleToggleVideoMute = useCallback(() => {
    const vid = videoRef.current;
    const nextMuted = !isVideoMuted;
    setIsVideoMuted(nextMuted);
    if (vid) {
      vid.muted = nextMuted;
      if (!nextMuted) {
        vid.volume = musicVolume;
        // Avoid overlapping two soundtracks at once
        if (isMusicPlaying) pauseMusic();
      }
    }
  }, [isVideoMuted, musicVolume, isMusicPlaying, pauseMusic]);

  const handleOpeningComplete = useCallback(
    (withSound: boolean) => {
      setIntroDone(true);
      // Ensure background video plays smoothly once doors open
      if (videoRef.current) {
        videoRef.current.muted = true;
        void videoRef.current.play().catch(() => {});
        setIsVideoPlaying(true);
      }
      if (withSound) {
        void startMusic();
      }
    },
    [startMusic]
  );

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroDone(false);
    setIntroKey((k) => k + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#15100D] text-[#F5EBD7]">
        {/* Optional external music element (used when background-music.mp3 is present) */}
        {hasExternalMp3 && (
          <audio
            ref={audioRef}
            src={INVITATION.media.optionalMusic}
            loop
            preload="none"
            onError={() => setHasExternalMp3(false)}
          />
        )}

        {/* Cinematic subtle floating gold dust across the experience */}
        <GoldParticles density={38} />

        {/* 3D Chola Temple Door Opening Sequence */}
        {!introDone && (
          <TempleOpening3D key={introKey} onComplete={handleOpeningComplete} />
        )}

        {/* Continuous Scroll Invitation Experience */}
        <main className="relative z-10">
          <HeroSection
            videoRef={videoRef}
            isVideoPlaying={isVideoPlaying}
            onToggleVideo={handleToggleVideo}
            isVideoMuted={isVideoMuted}
            onToggleVideoMute={handleToggleVideoMute}
            videoError={videoError}
            onVideoError={() => setVideoError(true)}
            introDone={introDone}
          />
          <ReceptionSection />
          <GallerySection />
          <FinalSection onReplayIntro={handleReplayIntro} />
        </main>

        {/* Floating antique-gold music & video control bar */}
        {introDone && (
          <MediaControls
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
            musicVolume={musicVolume}
            onMusicVolumeChange={handleVolumeChange}
            isVideoPlaying={isVideoPlaying}
            onToggleVideo={handleToggleVideo}
            isVideoMuted={isVideoMuted}
            onToggleVideoMute={handleToggleVideoMute}
            audioSourceLabel={audioSourceLabel}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
