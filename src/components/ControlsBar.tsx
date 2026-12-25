import React from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, Sparkles, Video } from 'lucide-react';
import { SCENES } from '../weddingData';

interface ControlsBarProps {
  currentSceneIndex: number;
  totalScenes: number;
  overallProgress: number; // 0 to 1
  isMuted: boolean;
  isPlaying: boolean;
  onToggleMute: () => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onOpenRsvp: () => void;
  onOpenRemotionPlayer: () => void;
  onJumpToScene: (index: number) => void;
}

export const ControlsBar: React.FC<ControlsBarProps> = ({
  currentSceneIndex,
  totalScenes,
  overallProgress,
  isMuted,
  isPlaying,
  onToggleMute,
  onTogglePlay,
  onReplay,
  onOpenRsvp,
  onOpenRemotionPlayer,
  onJumpToScene,
}) => {
  const currentScene = SCENES[currentSceneIndex] || SCENES[0];

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 w-[94%] max-w-lg z-40 flex flex-col gap-1.5 sm:gap-2 pointer-events-auto"
      style={{
        bottom: 'max(0.75rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Upper Status Bar: Current Scene & Progress Bar */}
      <div className="glass-panel rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-1.5 sm:gap-2 text-left truncate mr-2">
          <span className="font-serif text-[#D4AF37] text-xs sm:text-sm font-semibold tracking-wider">
            {String(currentSceneIndex + 1).padStart(2, '0')}&nbsp;/&nbsp;{String(totalScenes).padStart(2, '0')}
          </span>
          <span className="text-white/30 text-xs">•</span>
          <span className="text-[10px] sm:text-xs tracking-[0.14em] uppercase text-[#FAF8EE] truncate font-medium">
            {currentScene.title}
          </span>
        </div>

        {/* Scene Dots for Fast Jumping (Tablet & Desktop) */}
        <div className="hidden xs:flex items-center gap-1 sm:gap-1.5 shrink-0">
          {SCENES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => onJumpToScene(idx)}
              aria-label={`Jump to scene ${idx + 1}`}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                idx === currentSceneIndex
                  ? 'w-4 sm:w-5 bg-[#D4AF37]'
                  : idx < currentSceneIndex
                  ? 'w-1.5 bg-[#C5A059]/60'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Thin Gold Progress Line */}
      <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#D5BA86] via-[#D4AF37] to-[#E6C875] transition-all duration-200"
          style={{ width: `${Math.min(100, Math.max(0, overallProgress * 100))}%` }}
        />
      </div>

      {/* Main Action Buttons - Touch friendly (min 44px height) */}
      <div className="glass-panel rounded-2xl px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between shadow-2xl gap-1.5">
        {/* Left: Audio & Playback Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Subtle Speaker Audio Control */}
          <button
            onClick={onToggleMute}
            className={`min-h-[42px] px-2.5 sm:px-3 rounded-xl transition-all duration-300 flex items-center gap-1.5 active:scale-95 ${
              !isMuted
                ? 'bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/40 shadow-sm'
                : 'text-white/50 hover:text-white/80 bg-white/5 border border-white/10'
            }`}
            title={isMuted ? 'Sound Off — Click to Turn On' : 'Sound On — Click to Mute'}
            aria-label={isMuted ? 'Sound Off — Click to Turn On' : 'Sound On — Click to Mute'}
          >
            {!isMuted ? (
              <>
                <Volume2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-[10px] tracking-wider uppercase font-semibold text-[#FAF8EE]">Sound ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-white/50 shrink-0" />
                <span className="text-[10px] tracking-wider uppercase font-medium text-white/50">Sound OFF</span>
              </>
            )}
          </button>

          {/* Auto-Play / Pause Toggle */}
          <button
            onClick={onTogglePlay}
            className={`min-h-[42px] px-2.5 sm:px-3 rounded-xl transition-all duration-300 flex items-center gap-1.5 active:scale-95 ${
              isPlaying
                ? 'bg-[#C5A059] text-black font-semibold'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            title={isPlaying ? 'Pause Auto-Play' : 'Start Auto-Play'}
            aria-label={isPlaying ? 'Pause Auto-Play' : 'Start Auto-Play'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-black shrink-0" />
                <span className="text-[10px] tracking-wider uppercase font-semibold">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span className="text-[10px] tracking-wider uppercase font-semibold">Play</span>
              </>
            )}
          </button>

          {/* Replay Button */}
          <button
            onClick={onReplay}
            className="min-h-[42px] min-w-[42px] p-2 rounded-xl text-white/70 hover:text-white bg-white/5 hover:bg-white/10 active:scale-95 transition-colors flex items-center justify-center"
            title="Replay Invitation"
            aria-label="Replay Invitation"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          </button>

          {/* Video Modal Trigger */}
          <button
            onClick={onOpenRemotionPlayer}
            className="min-h-[42px] px-2.5 rounded-xl text-[#D4AF37] bg-[#C5A059]/10 hover:bg-[#C5A059]/20 border border-[#C5A059]/30 active:scale-95 transition-colors flex items-center gap-1"
            title="Open 1080×1920 Video Player"
            aria-label="Open Video Player"
          >
            <Video className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden md:inline text-[10px] tracking-wider uppercase font-semibold">Video</span>
          </button>
        </div>

        {/* Right: RSVP & Details Button */}
        <button
          onClick={onOpenRsvp}
          className="min-h-[42px] px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-[#D5BA86] to-[#C5A059] text-black font-semibold text-[11px] sm:text-xs tracking-wider uppercase shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 fill-black shrink-0" />
          <span>RSVP</span>
        </button>
      </div>
    </div>
  );
};
