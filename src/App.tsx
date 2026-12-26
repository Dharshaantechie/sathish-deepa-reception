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

const DEFAULT_MUSIC_VOLUME = 0.35;

export function App() {
  const [introDone, setIntroDone] = useState(false);

  // Background video state (permanently muted, continuous loop, no pause/unmute controls)
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);

  // Single persistent HTML5 Audio element state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const waitingForInteractionRef = useRef(false);
  const userPausedRef = useRef(false);
  const duckedForStoryRef = useRef(false);
  const targetVolumeRef = useRef(DEFAULT_MUSIC_VOLUME);
  const [musicError, setMusicError] = useState(false);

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

  // Keep error state strictly synced with the single persistent <audio> element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleError = () => setMusicError(true);
    const handleCanPlay = () => setMusicError(false);

    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
      cancelFade();
    };
  }, [cancelFade]);

  // Play the single persistent audio element (never creates duplicates or restarts playing track)
  const playMusic = useCallback(
    async (forceUserAction = false) => {
      const audio = audioRef.current;
      if (!audio || musicError) return;
      if (!forceUserAction && userPausedRef.current) return;
      if (forceUserAction) userPausedRef.current = false;

      if (!audio.paused) {
        waitingForInteractionRef.current = false;
        fadeVolumeTo(audio, targetVolumeRef.current, 450);
        return;
      }

      audio.muted = false;
      audio.volume = 0;

      try {
        await audio.play();
        waitingForInteractionRef.current = false;
        fadeVolumeTo(audio, targetVolumeRef.current, 1200);
      } catch {
        waitingForInteractionRef.current = true;
      }
    },
    [fadeVolumeTo, musicError]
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
    duckedForStoryRef.current = false;
    waitingForInteractionRef.current = false;
    if (!audio || audio.paused) return;
    fadeVolumeTo(audio, 0, 320, () => {
      audio.pause();
      audio.volume = targetVolumeRef.current;
    });
  }, [fadeVolumeTo]);

  // Temporarily pause/mute background music while the Cherished Portraits story film plays with sound
  const handleStoryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userPausedRef.current) return;
    // Remember that we ducked the song for the story film (not an explicit user silence)
    if (!audio.paused || duckedForStoryRef.current) {
      duckedForStoryRef.current = true;
      fadeVolumeTo(audio, 0, 260, () => {
        audio.pause();
        audio.volume = targetVolumeRef.current;
      });
    }
  }, [fadeVolumeTo]);

  // Smoothly resume background music as soon as the story film pauses, ends, mutes, or scrolls out of view
  const handleStoryStop = useCallback(() => {
    if (!duckedForStoryRef.current || userPausedRef.current) return;
    duckedForStoryRef.current = false;
    void playMusic(false);
  }, [playMusic]);

  const handleOpeningComplete = useCallback(
    (withSound: boolean) => {
      setIntroDone(true);
      // Ensure background video plays continuously muted with no unmute/pause controls
      if (videoRef.current) {
        videoRef.current.muted = true;
        void videoRef.current.play().catch(() => {});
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
        {/* Single persistent HTML5 Background Video — permanently muted, loops continuously across ALL sections */}
        {!videoError ? (
          <video
            ref={videoRef}
            className="invitation-background"
            src={INVITATION.media.video}
            poster={INVITATION.media.photo1}
            autoPlay
            loop
            muted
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
          <HeroSection introDone={introDone} />
          <ReceptionSection />
          <GallerySection onStoryPlay={handleStoryPlay} onStoryStop={handleStoryStop} />
          <FinalSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
