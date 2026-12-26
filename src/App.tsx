import { useEffect, useRef, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { INVITATION } from './data/invitation';
import { GoldParticles } from './components/GoldParticles';
import { CholaScrollWorld3D } from './components/CholaScrollWorld3D';
import { TempleOpening3D } from './components/TempleOpening3D';
import { HeroSection } from './components/HeroSection';
import { ReceptionSection } from './components/ReceptionSection';
import { GallerySection } from './components/GallerySection';
import { FinalSection } from './components/FinalSection';
import { MediaControls } from './components/MediaControls';

const DEFAULT_MUSIC_VOLUME = 0.35;

export function App() {
  const [introDone, setIntroDone] = useState(false);

  // Background video state (untouched)
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  // Single persistent HTML5 Audio element state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const waitingForInteractionRef = useRef(false);
  const userPausedRef = useRef(false);
  const targetVolumeRef = useRef(DEFAULT_MUSIC_VOLUME);
  const toastTimerRef = useRef<number | null>(null);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [musicVolume, setMusicVolume] = useState(DEFAULT_MUSIC_VOLUME);
  const [musicError, setMusicError] = useState(false);
  const [showCelebrationToast, setShowCelebrationToast] = useState(false);

  // Smoothly ramp audio volume to avoid sudden jumps
  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (audio: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void) => {
      cancelFade();
      const startVol = audio.volume;
      const clampedTarget = Math.max(0, Math.min(1, target));
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth ease-out curve
        const eased = 1 - Math.pow(1 - progress, 2.2);
        audio.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * eased));

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onDone?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelFade]
  );

  // Show the subtle "Enjoy the Celebration" pill gently when music starts
  const triggerCelebrationToast = useCallback(() => {
    setShowCelebrationToast(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShowCelebrationToast(false);
      toastTimerRef.current = null;
    }, 6500);
  }, []);

  // Keep React playback state strictly synced with the single persistent <audio> element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsMusicPlaying(true);
    const handlePause = () => setIsMusicPlaying(false);
    const handleError = () => {
      setMusicError(true);
      setIsMusicPlaying(false);
    };
    const handleCanPlay = () => setMusicError(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
      cancelFade();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [cancelFade]);

  // Play the single persistent audio element (never creates duplicates or restarts playing track)
  const playMusic = useCallback(
    async (forceUserAction = false) => {
      const audio = audioRef.current;
      if (!audio || musicError) return;
      if (!forceUserAction && userPausedRef.current) return;
      if (forceUserAction) userPausedRef.current = false;

      // If already playing smoothly, just ensure volume matches (no restart!)
      if (!audio.paused) {
        waitingForInteractionRef.current = false;
        if (!audio.muted) {
          fadeVolumeTo(audio, targetVolumeRef.current, 450);
        }
        return;
      }

      audio.muted = isMusicMuted;
      audio.volume = 0;

      try {
        await audio.play();
        waitingForInteractionRef.current = false;
        if (!isMusicMuted) {
          fadeVolumeTo(audio, targetVolumeRef.current, 1200);
        }
        triggerCelebrationToast();
      } catch {
        // Browser blocked autoplay — silently wait for first user interaction (no error UI)
        waitingForInteractionRef.current = true;
      }
    },
    [fadeVolumeTo, isMusicMuted, musicError, triggerCelebrationToast]
  );

  // Attempt automatic default background playback immediately when the website opens
  useEffect(() => {
    void playMusic(false);
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Attach one-time first-interaction fallback listener when autoplay was blocked
  useEffect(() => {
    const resumeOnFirstInteraction = () => {
      if (!waitingForInteractionRef.current || userPausedRef.current) return;
      waitingForInteractionRef.current = false;
      void playMusic(false);
    };

    window.addEventListener('pointerdown', resumeOnFirstInteraction, { passive: true });
    window.addEventListener('touchstart', resumeOnFirstInteraction, { passive: true });
    window.addEventListener('keydown', resumeOnFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', resumeOnFirstInteraction);
      window.removeEventListener('touchstart', resumeOnFirstInteraction);
      window.removeEventListener('keydown', resumeOnFirstInteraction);
    };
  }, [playMusic]);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    userPausedRef.current = true;
    waitingForInteractionRef.current = false;
    if (!audio || audio.paused) return;
    fadeVolumeTo(audio, 0, 320, () => {
      audio.pause();
      // Keep volume restored on the element property ready for smooth next fade-in
      audio.volume = targetVolumeRef.current;
    });
  }, [fadeVolumeTo]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      pauseMusic();
    } else {
      void playMusic(true);
    }
  }, [pauseMusic, playMusic]);

  const handleToggleMusicMute = useCallback(() => {
    const audio = audioRef.current;
    const nextMuted = !isMusicMuted;
    setIsMusicMuted(nextMuted);
    if (audio) {
      if (nextMuted) {
        fadeVolumeTo(audio, 0, 220, () => {
          audio.muted = true;
        });
      } else {
        audio.muted = false;
        audio.volume = 0;
        fadeVolumeTo(audio, targetVolumeRef.current, 320);
      }
    }
  }, [fadeVolumeTo, isMusicMuted]);

  const handleVolumeChange = useCallback(
    (v: number) => {
      const clamped = Math.max(0, Math.min(1, v));
      cancelFade();
      targetVolumeRef.current = clamped;
      setMusicVolume(clamped);

      const audio = audioRef.current;
      if (audio) {
        audio.volume = clamped;
        if (clamped > 0.01 && audio.muted) {
          audio.muted = false;
          setIsMusicMuted(false);
        } else if (clamped <= 0.01) {
          audio.muted = true;
          setIsMusicMuted(true);
        }
      }

      if (videoRef.current && !isVideoMuted) {
        videoRef.current.volume = clamped;
      }
    },
    [cancelFade, isVideoMuted]
  );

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
      }
    }
  }, [isVideoMuted, musicVolume]);

  const handleOpeningComplete = useCallback(
    (withSound: boolean) => {
      setIntroDone(true);
      // Ensure background video plays muted smoothly without interfering with music
      if (videoRef.current) {
        videoRef.current.muted = true;
        void videoRef.current.play().catch(() => {});
        setIsVideoPlaying(true);
        setIsVideoMuted(true);
      }
      if (withSound) {
        void playMusic(true);
      }
    },
    [playMusic]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#15100D] text-[#F5EBD7]">
        {/* Single persistent HTML5 Background Video — stays fixed and playing across ALL sections */}
        {!videoError ? (
          <video
            ref={videoRef}
            className="invitation-background"
            src={INVITATION.media.video}
            poster={INVITATION.media.photo1}
            autoPlay
            loop
            muted={isVideoMuted}
            playsInline
            preload="auto"
            onError={() => setVideoError(true)}
          />
        ) : (
          <img
            src={INVITATION.media.photo1}
            alt="Sathish Kumar and Deepa Dharshini"
            className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover object-[50%_24%] brightness-[0.55] contrast-[1.06]"
            aria-hidden="true"
          />
        )}

        {/* Rich deep royal maroon & subtle antique-gold lighting overlay above video */}
        <div
          className="pointer-events-none fixed inset-0 z-[1]"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(42,9,15,0.58) 0%, rgba(53,11,18,0.50) 50%, rgba(30,7,11,0.68) 100%)',
          }}
        />
        <div
          className="pointer-events-none fixed inset-0 z-[1]"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 75% 60% at 50% 18%, rgba(212,175,98,0.14) 0%, rgba(53,11,18,0.12) 48%, rgba(21,10,12,0.58) 100%)',
          }}
        />
        {/* Delicate Chola-inspired subtle ornamental dot-lattice veil */}
        <div
          className="pointer-events-none fixed inset-0 z-[1] opacity-35"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(rgba(212, 175, 98, 0.22) 1px, transparent 1px)',
            backgroundSize: '38px 38px',
          }}
        />
        {/* Delicate hairline gold viewport frame border */}
        <div
          className="pointer-events-none fixed inset-2 sm:inset-3 z-[3] rounded-xl border border-[#D4AF62]/18"
          aria-hidden="true"
        />

        {/* Single persistent HTML5 Audio element — plays independently of video & scrolling */}
        <audio
          ref={audioRef}
          src={INVITATION.media.optionalMusic}
          autoPlay
          loop
          preload="auto"
          playsInline
        />

        {/* Persistent Transparent 3D Chola Temple Scroll World layered cleanly over the video */}
        <CholaScrollWorld3D active={introDone} />

        {/* Cinematic subtle floating gold dust across the experience */}
        <GoldParticles density={32} />

        {/* 3D Chola Temple Door Opening Sequence */}
        {!introDone && (
          <TempleOpening3D
            onEnterWithSound={() => {
              void playMusic(true);
            }}
            onOpenSilently={() => {
              pauseMusic();
            }}
            onComplete={handleOpeningComplete}
          />
        )}

        {/* Continuous Scroll Invitation Experience */}
        <main className="relative z-10">
          <HeroSection
            isVideoPlaying={isVideoPlaying}
            onToggleVideo={handleToggleVideo}
            isVideoMuted={isVideoMuted}
            onToggleVideoMute={handleToggleVideoMute}
            introDone={introDone}
          />
          <ReceptionSection />
          <GallerySection onStoryPlay={pauseMusic} />
          <FinalSection />
        </main>

        {/* Premium circular floating royal music control */}
        {introDone && (
          <MediaControls
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
            isMusicMuted={isMusicMuted}
            onToggleMusicMute={handleToggleMusicMute}
            musicVolume={musicVolume}
            onMusicVolumeChange={handleVolumeChange}
            musicError={musicError}
            showCelebrationToast={showCelebrationToast}
            isVideoPlaying={isVideoPlaying}
            onToggleVideo={handleToggleVideo}
            isVideoMuted={isVideoMuted}
            onToggleVideoMute={handleToggleVideoMute}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
