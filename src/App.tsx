import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SCENES } from './weddingData';
import { CinemaViewport } from './components/CinemaViewport';
import { ControlsBar } from './components/ControlsBar';
import { BeginOverlay } from './components/BeginOverlay';
import { RsvpModal } from './components/RsvpModal';
import { RemotionPlayerModal } from './components/RemotionPlayerModal';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';

export const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [isRemotionPlayerOpen, setIsRemotionPlayerOpen] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  
  // Progress states: 0 to 1
  const [progress, setProgress] = useState(0);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const animFrameId = useRef<number | null>(null);

  // Persistent DOM Audio Element Reference
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const totalScenes = SCENES.length;
  const currentSceneIndex = Math.min(totalScenes - 1, Math.floor(progress * totalScenes));
  const sceneProgress = (progress * totalScenes) % 1;

  // Smooth Volume Fade Utility
  const fadeVolume = useCallback((targetVol: number, durationMs = 1200) => {
    const audio = audioRef.current;
    if (!audio) return;
    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
      if (t < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, []);

  // Handle Begin Experience - Direct User Gesture
  const handleBegin = useCallback(() => {
    setHasStarted(true);
    setIsPlaying(true);

    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 0; // start at 0 for gentle luxury fade-in
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setAudioBlocked(false);
            setIsMuted(false);
            // Smoothly ramp volume from 0 to 0.75 over 1.5 seconds
            fadeVolume(0.75, 1500);
          })
          .catch((err) => {
            console.warn('Audio playback requires explicit interaction:', err);
            setAudioBlocked(true);
          });
      }
    }
  }, [fadeVolume]);

  // Fallback sound unlock if browser blocked initial autoplay
  const handleUnlockAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setAudioBlocked(false);
          setIsMuted(false);
          fadeVolume(0.75, 1200);
        })
        .catch((err) => console.warn('Could not unlock audio:', err));
    }
  }, [fadeVolume]);

  // Toggle Mute / Unmute
  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      // Unmute: restore volume smoothly
      audio.muted = false;
      fadeVolume(0.75, 800);
      setIsMuted(false);
      if (audio.paused) {
        audio.play().catch(() => {});
      }
    } else {
      // Mute: fade volume down first then set muted
      fadeVolume(0, 400);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.muted = true;
        }
      }, 400);
      setIsMuted(true);
    }
  }, [isMuted, fadeVolume]);

  // Page visibility listener: resume audio if user switches back to tab
  useEffect(() => {
    const handleVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio || !hasStarted || isMuted) return;

      if (!document.hidden && audio.paused) {
        audio.play().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [hasStarted, isMuted]);

  // Window Scroll Listener
  useEffect(() => {
    if (!hasStarted) return;

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const currentScroll = window.scrollY;
      const rawProgress = Math.min(1, Math.max(0, currentScroll / scrollHeight));
      targetProgress.current = rawProgress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasStarted]);

  // Hypermotion animation loop: LERP smoothing and Auto-Play advancement
  useEffect(() => {
    if (!hasStarted) return;

    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Auto-cruise mode advancement
      if (isPlaying) {
        // Full duration approx 42 seconds for 10 scenes
        const speed = 1 / 42;
        targetProgress.current = Math.min(1, targetProgress.current + speed * deltaTime);
        
        // Synchronize window scroll
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight > 0) {
          window.scrollTo({
            top: targetProgress.current * scrollHeight,
            behavior: 'auto',
          });
        }

        if (targetProgress.current >= 1) {
          targetProgress.current = 1;
        }
      }

      // Smooth interpolation (LERP)
      const diff = targetProgress.current - currentProgress.current;
      currentProgress.current += diff * 0.15;

      if (Math.abs(diff) > 0.0005) {
        setProgress(currentProgress.current);
      } else {
        setProgress(targetProgress.current);
      }

      animFrameId.current = requestAnimationFrame(loop);
    };

    animFrameId.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [hasStarted, isPlaying]);

  // Jump directly to a scene
  const handleJumpToScene = useCallback((index: number) => {
    const newProgress = index / totalScenes;
    targetProgress.current = newProgress;
    currentProgress.current = newProgress;
    setProgress(newProgress);

    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight > 0) {
      window.scrollTo({
        top: newProgress * scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [totalScenes]);

  // Replay from start
  const handleReplay = useCallback(() => {
    targetProgress.current = 0;
    currentProgress.current = 0;
    setProgress(0);
    setIsPlaying(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Smoothly rewind audio
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      if (!isMuted && audio.paused) {
        audio.play().catch(() => {});
      }
    }
  }, [isMuted]);

  return (
    <div className="relative min-h-screen bg-[#0A0908] text-[#FAF8EE] selection:bg-[#C5A059] selection:text-black overflow-x-hidden">
      {/* Persistent Background Audio Element */}
      <audio
        ref={audioRef}
        id="wedding-bg-audio"
        loop
        playsInline
        preload="auto"
        className="hidden"
      >
        <source src="/audio/soundtrack.mp3" type="audio/mpeg" />
        <source src="/audio/soundtrack.wav" type="audio/wav" />
      </audio>

      {/* Tall Scroll Track for scroll reactivity (10 scenes * 100vh = 1000vh) */}
      <div className="h-[1000vh] w-full pointer-events-none" />

      {/* Pinned Cinema Viewport (Center-stage) */}
      <div className="fixed inset-0 z-10 flex items-center justify-center p-0 sm:p-4 md:p-6 pointer-events-none">
        <CinemaViewport
          currentSceneIndex={currentSceneIndex}
          sceneProgress={sceneProgress}
          isPlaying={isPlaying}
        />
      </div>

      {/* Fallback Audio Banner if browser blocked initial autoplay */}
      {audioBlocked && hasStarted && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
        >
          <button
            onClick={handleUnlockAudio}
            className="glass-panel px-4 py-2 rounded-full border border-[#D4AF37]/50 text-xs text-[#FAF8EE] flex items-center gap-2 shadow-2xl hover:bg-[#C5A059]/20 transition-all active:scale-95 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span className="font-medium tracking-wide">Tap to Enable Soundtrack</span>
          </button>
        </motion.div>
      )}

      {/* Floating Controls Bar (Bottom HUD) */}
      {hasStarted && (
        <ControlsBar
          currentSceneIndex={currentSceneIndex}
          totalScenes={totalScenes}
          overallProgress={progress}
          isMuted={isMuted}
          isPlaying={isPlaying}
          onToggleMute={handleToggleMute}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onReplay={handleReplay}
          onOpenRsvp={() => setIsRsvpOpen(true)}
          onOpenRemotionPlayer={() => setIsRemotionPlayerOpen(true)}
          onJumpToScene={handleJumpToScene}
        />
      )}

      {/* Initial Hero Begin Overlay */}
      <AnimatePresence>
        {!hasStarted && <BeginOverlay onBegin={handleBegin} />}
      </AnimatePresence>

      {/* RSVP & Wedding Details Modal */}
      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
      />

      {/* Remotion 1080x1920 Master Video Player Modal */}
      <RemotionPlayerModal
        isOpen={isRemotionPlayerOpen}
        onClose={() => setIsRemotionPlayerOpen(false)}
      />
    </div>
  );
};

export default App;
