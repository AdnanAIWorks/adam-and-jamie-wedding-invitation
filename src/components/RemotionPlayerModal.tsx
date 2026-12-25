import React from 'react';
import { X, Download, Video, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface RemotionPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RemotionPlayerModal: React.FC<RemotionPlayerModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
          paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.35 }}
          className="relative w-full max-w-xl max-h-[92dvh] glass-panel rounded-3xl p-4 sm:p-6 flex flex-col items-center border border-[#C5A059]/40 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="w-full flex items-center justify-between pb-3 border-b border-white/10 mb-2 sm:mb-3">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-serif text-sm sm:text-base text-[#FAF8EE] tracking-wider uppercase font-medium">
                1080 × 1920 Video Master
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close video player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Player Container */}
          <div className="w-full flex-1 flex items-center justify-center overflow-hidden rounded-2xl bg-black border border-[#C5A059]/25 shadow-inner">
            <div className="w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16] relative">
              <video
                src="/video/adam-and-jamie-wedding-invitation.mp4"
                controls
                autoPlay
                playsInline
                loop
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Footer Controls & Direct MP4 Download */}
          <div className="w-full mt-2.5 pt-2.5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-1.5 text-white/70 text-[11px]">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>1080 × 1920 Vertical 9:16 • 42s • 30 FPS • H.264</span>
            </div>

            <a
              href="/video/adam-and-jamie-wedding-invitation.mp4"
              download="Adam_and_Jamie_Wedding_Invitation.mp4"
              className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D5BA86] to-[#C5A059] text-black font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all text-xs"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download MP4 Video</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
