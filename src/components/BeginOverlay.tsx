import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, Sparkles, ChevronDown } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingData';

interface BeginOverlayProps {
  onBegin: (e?: React.MouseEvent | React.TouchEvent) => void;
}

export const BeginOverlay: React.FC<BeginOverlayProps> = ({ onBegin }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#0e0d0b] via-[#090807] to-[#040403] text-center"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Ambient background glow */}
      <div className="absolute w-[360px] sm:w-[500px] h-[360px] sm:h-[500px] rounded-full bg-[#C5A059]/10 blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="relative max-w-sm sm:max-w-md w-full glass-panel rounded-3xl p-6 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.9)] border border-[#C5A059]/40 flex flex-col items-center">
        {/* Subtle decorative line */}
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mb-5" />

        {/* Small top label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D5BA86] font-medium mb-3"
        >
          An Invitation to Celebrate
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-3xl sm:text-4xl text-[#FAF8EE] tracking-[0.12em] font-light leading-tight"
        >
          ADAM <span className="text-[#C5A059] font-serif font-normal">&amp;</span> JAMIE
        </motion.h1>

        {/* Full Names Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xs sm:text-sm text-[#EFE4CD] tracking-[0.16em] uppercase mt-2 font-light"
        >
          {WEDDING_DETAILS.groom} &amp; {WEDDING_DETAILS.bride}
        </motion.p>

        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent my-4 sm:my-5" />

        {/* Date and Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-base sm:text-lg text-[#FAF8EE] tracking-wide"
        >
          Saturday, 20 June 2027
        </motion.p>
        <p className="text-[11px] sm:text-xs text-[#FAF8EE]/70 tracking-wider uppercase mt-1">
          The Grand Rose Estate • Beverly Hills
        </p>

        <div className="w-full my-5 sm:my-6" />

        {/* Enter Button - "Begin Experience" as requested */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBegin}
          onTouchEnd={onBegin}
          className="w-full min-h-[48px] py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#D5BA86] via-[#D4AF37] to-[#C5A059] text-black font-semibold tracking-[0.2em] text-xs uppercase shadow-[0_10px_30px_rgba(197,160,89,0.35)] hover:shadow-[0_12px_40px_rgba(197,160,89,0.5)] transition-all flex items-center justify-center gap-2 group cursor-pointer active:scale-95"
          aria-label="Begin Experience"
        >
          <Sparkles className="w-4 h-4 fill-black shrink-0" />
          <span>Begin Experience</span>
          <Volume2 className="w-4 h-4 ml-1 opacity-70 group-hover:opacity-100 shrink-0" />
        </motion.button>

        {/* Instruction */}
        <p className="text-[11px] text-[#FAF8EE]/55 mt-4 tracking-wider flex items-center justify-center gap-1.5">
          <span>Scroll to explore or sit back with Auto-Play</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#C5A059] shrink-0" />
        </p>
      </div>
    </motion.div>
  );
};
