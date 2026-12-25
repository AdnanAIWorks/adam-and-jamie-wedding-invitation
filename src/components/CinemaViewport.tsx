import React, { useRef, useEffect } from 'react';
import { SCENES } from '../weddingData';
import { SceneTextOverlay } from './SceneTextOverlay';

interface CinemaViewportProps {
  currentSceneIndex: number;
  sceneProgress: number; // 0 to 1
  isPlaying: boolean;
}

export const CinemaViewport: React.FC<CinemaViewportProps> = ({
  currentSceneIndex,
  sceneProgress,
  isPlaying,
}) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Synchronize playback of active video
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;

      if (idx === currentSceneIndex) {
        if (video.paused && isPlaying) {
          video.play().catch(() => {});
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    });
  }, [currentSceneIndex, isPlaying]);

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] sm:h-auto sm:max-h-[880px] md:max-h-[920px] max-w-[480px] sm:aspect-[9/16] mx-auto sm:rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.85)] sm:border sm:border-[#C5A059]/35 bg-black">
      {/* Background Ambient Glow Behind Videos */}
      <div className="absolute -inset-4 bg-gradient-to-t from-[#C5A059]/10 via-transparent to-[#FAF8EE]/5 pointer-events-none blur-xl hidden sm:block" />

      {/* 10 Layered Video Elements for Seamless Crossfade */}
      {SCENES.map((scene, idx) => {
        const isActive = idx === currentSceneIndex;
        const opacity = isActive ? 1 : 0;
        const scale = isActive ? 1 + sceneProgress * 0.04 : 1;

        return (
          <div
            key={scene.id}
            className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out pointer-events-none"
            style={{
              opacity,
              zIndex: isActive ? 10 : 1,
            }}
          >
            <video
              ref={(el) => (videoRefs.current[idx] = el)}
              src={scene.videoSrc}
              muted
              playsInline
              loop
              autoPlay
              preload="auto"
              className="w-full h-full object-cover transition-transform duration-700 ease-out"
              style={{
                transform: `scale(${scale})`,
              }}
            />
          </div>
        );
      })}

      {/* Cinematic Vignette Overlay */}
      <div className="absolute inset-0 z-15 pointer-events-none cinematic-vignette" />

      {/* Delicate Luxury Outer Frame Lines (Desktop / Tablet) */}
      <div className="hidden sm:block absolute inset-3 border border-[#C5A059]/20 rounded-2xl pointer-events-none z-15" />
      <div className="hidden sm:block absolute inset-4 border border-white/5 rounded-xl pointer-events-none z-15" />

      {/* Choreographed On-Screen Text Overlay */}
      <SceneTextOverlay
        currentSceneIndex={currentSceneIndex}
        sceneProgress={sceneProgress}
      />
    </div>
  );
};
