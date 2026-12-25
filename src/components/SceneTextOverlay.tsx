import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SCENES, WEDDING_DETAILS } from '../weddingData';
import { Calendar, Clock, MapPin, Sparkles, Heart, Mail } from 'lucide-react';

interface SceneTextOverlayProps {
  currentSceneIndex: number;
  sceneProgress: number; // 0 to 1 within current scene
}

export const SceneTextOverlay: React.FC<SceneTextOverlayProps> = ({
  currentSceneIndex,
}) => {
  const scene = SCENES[currentSceneIndex] || SCENES[0];

  return (
    <div
      className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 sm:p-8 z-20 text-center"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
        paddingBottom: 'max(4.5rem, calc(env(safe-area-inset-bottom) + 4.5rem))',
      }}
    >
      {/* Top Header / Subtle Scene Badge */}
      <div className="w-full flex justify-center pt-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`badge-${currentSceneIndex}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full glass-panel-light text-[9px] sm:text-xs tracking-[0.22em] uppercase text-[#D5BA86] border border-[#C5A059]/30"
          >
            <Sparkles className="w-2.5 sm:w-3 h-2.5 sm:h-3 text-[#D4AF37] shrink-0" />
            <span className="truncate max-w-[170px] sm:max-w-none">{scene.badge || 'ADAM & JAMIE'}</span>
            <span className="text-[#C5A059]/40">•</span>
            <span>20.06.2027</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center Cinematic Content */}
      <div className="my-auto w-full max-w-md mx-auto flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {/* SCENE 1: OPENING */}
          {scene.id === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="glass-panel rounded-2xl p-5 sm:p-8 w-full shadow-2xl"
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.35em' }}
                animate={{ opacity: 1, letterSpacing: '0.2em' }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D5BA86] font-medium mb-2.5"
              >
                An Invitation to Celebrate
              </motion.p>

              <div className="w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto my-2.5" />

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="font-serif text-2xl sm:text-4xl text-[#FAF8EE] tracking-wide font-normal italic"
              >
                A Beautiful Beginning
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ duration: 1.0, delay: 0.7 }}
                className="font-script text-xl sm:text-2xl text-[#E6C875] mt-3"
              >
                Adam &amp; Jamie
              </motion.p>
            </motion.div>
          )}

          {/* SCENE 2: THE ENVELOPE OPENS */}
          {scene.id === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.75 }}
              className="glass-panel rounded-2xl p-5 sm:p-8 w-full shadow-2xl"
            >
              <div className="flex justify-center mb-3">
                <Heart className="w-4 sm:w-5 h-4 sm:h-5 text-[#C5A059] animate-pulse" />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.25 }}
                className="font-serif italic text-lg sm:text-2xl text-[#FAF8EE] leading-relaxed font-light"
              >
                &ldquo;Some moments are meant to be treasured forever.&rdquo;
              </motion.p>
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4" />
            </motion.div>
          )}

          {/* SCENE 3: THE INVITATION REVEAL */}
          {scene.id === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.8 }}
              className="glass-panel rounded-2xl p-5 sm:p-9 w-full shadow-2xl border border-[#C5A059]/40"
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#D5BA86] font-medium mb-3"
              >
                Together with their families
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="my-2.5"
              >
                <h1 className="font-serif text-3xl sm:text-5xl tracking-[0.1em] text-[#FAF8EE] font-light">
                  ADAM <span className="text-[#C5A059] font-serif font-normal">&amp;</span> JAMIE
                </h1>
              </motion.div>

              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-3" />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="text-[10px] sm:text-xs text-[#FAF8EE]/80 uppercase tracking-[0.18em]"
              >
                Request the pleasure of your company
              </motion.p>
            </motion.div>
          )}

          {/* SCENE 4: THE FLORAL TRANSITION */}
          {scene.id === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.75 }}
              className="glass-panel rounded-2xl p-5 sm:p-8 w-full shadow-2xl"
            >
              <p className="font-script text-2xl sm:text-3xl text-[#E6C875] mb-1.5">Love &amp; Devotion</p>
              <h2 className="font-serif text-xl sm:text-3xl text-[#FAF8EE] font-normal italic tracking-wide">
                Two hearts. One beautiful journey.
              </h2>
              <div className="w-14 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-3.5" />
            </motion.div>
          )}

          {/* SCENE 5: THE WEDDING RINGS */}
          {scene.id === 5 && (
            <motion.div
              key="scene-5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="glass-panel rounded-2xl p-5 sm:p-8 w-full shadow-2xl"
            >
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-serif text-2xl sm:text-4xl text-[#FAF8EE] tracking-[0.1em] font-normal uppercase"
              >
                Together Forever
              </motion.h2>

              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto my-3" />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-serif italic text-base sm:text-xl text-[#EFE4CD] font-light leading-relaxed"
              >
                Two lives, one love, one unforgettable day.
              </motion.p>
            </motion.div>
          )}

          {/* SCENE 6: THE VENUE REVEAL */}
          {scene.id === 6 && (
            <motion.div
              key="scene-6"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="glass-panel rounded-2xl p-5 sm:p-8 w-full shadow-2xl border border-[#C5A059]/40"
            >
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#D5BA86] mb-1.5 font-medium">
                The Estate &amp; Grounds
              </p>
              <h1 className="font-serif text-xl sm:text-3xl text-[#FAF8EE] tracking-[0.12em] font-medium uppercase leading-snug">
                THE GRAND ROSE ESTATE
              </h1>
              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-2.5" />
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#FAF8EE]/90 tracking-wider uppercase">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span>Beverly Hills, California</span>
              </div>
            </motion.div>
          )}

          {/* SCENE 7: THE CEREMONY */}
          {scene.id === 7 && (
            <motion.div
              key="scene-7"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.8 }}
              className="glass-panel rounded-2xl p-4 sm:p-7 w-full shadow-2xl text-left border border-[#C5A059]/30"
            >
              <div className="text-center mb-3">
                <p className="text-[9px] tracking-[0.25em] text-[#D5BA86] uppercase font-semibold">PART I</p>
                <h2 className="font-serif text-xl sm:text-2xl text-[#FAF8EE] tracking-[0.1em] font-light uppercase">
                  THE WEDDING CEREMONY
                </h2>
                <div className="w-14 h-[1px] bg-[#C5A059]/50 mx-auto mt-1.5" />
              </div>

              <div className="space-y-2.5 text-xs divide-y divide-white/10">
                <div className="flex items-center gap-2.5 pt-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase text-[#D5BA86] tracking-wider">Date</p>
                    <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">Saturday, 20 June 2027</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase text-[#D5BA86] tracking-wider">Time</p>
                    <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">4:30 PM (Promptly)</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[9px] uppercase text-[#D5BA86] tracking-wider">Location</p>
                    <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">The Grand Rose Estate</p>
                    <p className="text-[11px] text-[#FAF8EE]/70 font-sans leading-tight">1200 Rosewood Avenue, Beverly Hills, California</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 8: THE RECEPTION */}
          {scene.id === 8 && (
            <motion.div
              key="scene-8"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.8 }}
              className="glass-panel rounded-2xl p-4 sm:p-7 w-full shadow-2xl text-left border border-[#C5A059]/30"
            >
              <div className="text-center mb-3">
                <p className="text-[9px] tracking-[0.25em] text-[#D5BA86] uppercase font-semibold">PART II</p>
                <h2 className="font-serif text-xl sm:text-2xl text-[#FAF8EE] tracking-[0.1em] font-light uppercase">
                  THE CELEBRATION CONTINUES
                </h2>
                <div className="w-14 h-[1px] bg-[#C5A059]/50 mx-auto mt-1.5" />
              </div>

              <div className="space-y-2.5 text-xs divide-y divide-white/10">
                <div className="flex items-center gap-2.5 pt-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase text-[#D5BA86] tracking-wider">Evening Celebration</p>
                    <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">Reception at 7:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 pt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[9px] uppercase text-[#D5BA86] tracking-wider">Ballroom</p>
                    <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">The Grand Rose Ballroom</p>
                    <p className="text-[11px] text-[#FAF8EE]/70 font-sans">Dinner, Cocktails &amp; Dancing</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase text-[#D5BA86] tracking-wider">Attire</p>
                    <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">Black Tie Dress Code</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* SCENE 9: THE GRAND INVITATION */}
          {scene.id === 9 && (
            <motion.div
              key="scene-9"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.8 }}
              className="glass-panel rounded-2xl p-5 sm:p-8 w-full shadow-2xl border border-[#C5A059]/40"
            >
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#D5BA86] mb-2.5 font-medium">
                Our Cordial Invitation
              </p>

              <blockquote className="font-serif italic text-sm sm:text-base text-[#FAF8EE] leading-relaxed font-light my-3">
                &ldquo;{WEDDING_DETAILS.invitationMessage}&rdquo;
              </blockquote>

              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto my-3" />

              <h2 className="font-serif text-2xl sm:text-4xl tracking-[0.12em] text-[#FAF8EE] font-light mt-1.5">
                ADAM <span className="text-[#C5A059]">&amp;</span> JAMIE
              </h2>
            </motion.div>
          )}

          {/* SCENE 10: THE FINAL INVITATION CARD (FULL DETAILS) */}
          {scene.id === 10 && (
            <motion.div
              key="scene-10"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.85 }}
              className="glass-panel rounded-2xl p-4 sm:p-7 w-full shadow-2xl border border-[#C5A059]/50 overflow-y-auto max-h-[75dvh] text-center"
            >
              {/* Couple Names */}
              <h1 className="font-serif text-2xl sm:text-4xl tracking-[0.12em] text-[#FAF8EE] font-light pt-1">
                ADAM &amp; JAMIE
              </h1>

              <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D5BA86] font-medium my-1.5">
                JOYFULLY INVITE YOU TO CELEBRATE THEIR WEDDING
              </p>

              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto my-2" />

              <p className="font-serif text-base sm:text-lg text-[#FAF8EE] tracking-wide font-normal">
                SATURDAY, 20 JUNE 2027
              </p>

              <div className="my-2.5 py-2.5 border-y border-white/10 space-y-2 text-xs">
                <div>
                  <span className="text-[#D5BA86] font-medium tracking-wider uppercase text-[9px]">CEREMONY — </span>
                  <span className="text-[#FAF8EE] font-serif font-medium">4:30 PM</span>
                  <p className="text-[#FAF8EE]/95 font-serif text-sm">THE GRAND ROSE ESTATE</p>
                  <p className="text-[10px] sm:text-[11px] text-[#FAF8EE]/70 font-sans">1200 Rosewood Avenue, Beverly Hills, California</p>
                </div>

                <div className="pt-1.5 border-t border-white/5">
                  <span className="text-[#D5BA86] font-medium tracking-wider uppercase text-[9px]">RECEPTION — </span>
                  <span className="text-[#FAF8EE] font-serif font-medium">7:00 PM</span>
                  <p className="text-[#FAF8EE]/95 font-serif text-sm">THE GRAND ROSE BALLROOM</p>
                  <p className="text-[10px] sm:text-[11px] text-[#FAF8EE]/70 font-sans">DRESS CODE — BLACK TIE</p>
                </div>
              </div>

              <div className="bg-[#FAF8EE]/5 rounded-xl p-2.5 border border-[#C5A059]/25 mb-2.5">
                <p className="text-[9px] uppercase tracking-widest text-[#D5BA86] font-semibold mb-0.5">
                  RSVP BY 1 JUNE 2027
                </p>
                <p className="text-[11px] text-[#FAF8EE]/90">
                  CONTACT — <span className="font-medium text-[#FAF8EE]">OLIVIA WILLIAMS</span>
                </p>
                <a
                  href={`mailto:${WEDDING_DETAILS.rsvpEmail}?subject=RSVP%20for%20Adam%20and%20Jamie's%20Wedding`}
                  className="inline-flex items-center gap-1 text-[11px] text-[#E6C875] hover:text-[#FAF8EE] underline decoration-[#C5A059]/50 mt-0.5 pointer-events-auto transition-colors break-all"
                >
                  <Mail className="w-3 h-3 shrink-0" />
                  <span>{WEDDING_DETAILS.rsvpEmail}</span>
                </a>
              </div>

              <p className="font-script text-lg sm:text-xl text-[#E6C875] leading-relaxed">
                &ldquo;{WEDDING_DETAILS.closingMessage}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Spacer */}
      <div className="w-full h-8 pointer-events-none" />
    </div>
  );
};
