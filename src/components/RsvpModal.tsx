import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, Mail, User, Check, Copy } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingData';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RsvpModal: React.FC<RsvpModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const downloadCalendarFile = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Adam & Jamie Wedding//EN',
      'BEGIN:VEVENT',
      'UID:wedding-adam-jamie-20270620@adamandjamie.example',
      'DTSTAMP:20261125T120000Z',
      'DTSTART:20270620T233000Z', // 4:30 PM PDT is 23:30 UTC
      'DTEND:20270621T060000Z',
      'SUMMARY:Wedding of Adam Williams & Jamie Anderson',
      'DESCRIPTION:Together with their families, Adam & Jamie joyfully invite you to celebrate their wedding day. Dress Code: Black Tie. Reception to follow at The Grand Rose Ballroom.',
      'LOCATION:The Grand Rose Estate, 1200 Rosewood Avenue, Beverly Hills, CA 90210, USA',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Adam_and_Jamie_Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const copyDetails = () => {
    const text = `Adam & Jamie Wedding\nDate: ${WEDDING_DETAILS.weddingDate}\nCeremony: ${WEDDING_DETAILS.ceremonyTime} at ${WEDDING_DETAILS.ceremonyVenue}\nReception: ${WEDDING_DETAILS.receptionTime} at ${WEDDING_DETAILS.receptionVenue}\nDress Code: ${WEDDING_DETAILS.dressCode}\nRSVP by ${WEDDING_DETAILS.rsvpDeadline} to ${WEDDING_DETAILS.rsvpEmail}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
          paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg glass-panel rounded-3xl p-5 sm:p-7 max-h-[88dvh] overflow-y-auto border border-[#C5A059]/40 shadow-2xl text-left"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close RSVP modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-5 pr-8 pl-8 sm:px-0">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF8EE] tracking-wider uppercase">
              WEDDING DETAILS &amp; RSVP
            </h2>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D5BA86] mt-1 font-medium">
              {WEDDING_DETAILS.groom} &amp; {WEDDING_DETAILS.bride}
            </p>
            <div className="w-16 h-[1px] bg-[#C5A059] mx-auto mt-2" />
          </div>

          {/* Details list */}
          <div className="space-y-3 sm:space-y-3.5 text-xs sm:text-sm">
            {/* Date & Time */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
              <Calendar className="w-4 sm:w-5 h-4 sm:h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] tracking-wider uppercase text-[#D5BA86] font-semibold">Wedding Date</p>
                <p className="font-serif text-base sm:text-lg text-[#FAF8EE] font-medium">{WEDDING_DETAILS.weddingDate}</p>
                <p className="text-xs text-[#FAF8EE]/70 mt-0.5">Ceremony begins promptly at {WEDDING_DETAILS.ceremonyTime}</p>
              </div>
            </div>

            {/* Venue & Location */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
              <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] tracking-wider uppercase text-[#D5BA86] font-semibold">Venues &amp; Address</p>
                <p className="font-serif text-base sm:text-lg text-[#FAF8EE] font-medium">{WEDDING_DETAILS.ceremonyVenue}</p>
                <p className="text-xs text-[#FAF8EE]/80">{WEDDING_DETAILS.ceremonyAddress}</p>
                <div className="mt-2 pt-2 border-t border-white/10">
                  <p className="font-serif text-sm sm:text-base text-[#FAF8EE]">Reception at {WEDDING_DETAILS.receptionTime}</p>
                  <p className="text-xs text-[#FAF8EE]/80">{WEDDING_DETAILS.receptionVenue}</p>
                </div>
              </div>
            </div>

            {/* Dress code & RSVP */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
              <User className="w-4 sm:w-5 h-4 sm:h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <div className="w-full">
                <p className="text-[10px] tracking-wider uppercase text-[#D5BA86] font-semibold">Attire &amp; RSVP</p>
                <p className="font-serif text-base sm:text-lg text-[#FAF8EE]">{WEDDING_DETAILS.dressCode}</p>
                
                <div className="mt-2 pt-2 border-t border-white/10 text-xs text-[#FAF8EE]/90">
                  <p>Kindly reply by <strong className="text-[#D4AF37]">{WEDDING_DETAILS.rsvpDeadline}</strong></p>
                  <p className="mt-0.5">Contact: {WEDDING_DETAILS.rsvpContact}</p>
                  <a
                    href={`mailto:${WEDDING_DETAILS.rsvpEmail}?subject=RSVP%20for%20Adam%20and%20Jamie's%20Wedding`}
                    className="inline-flex items-center gap-1.5 text-[#E6C875] hover:underline mt-1 font-medium break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{WEDDING_DETAILS.rsvpEmail}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Action buttons - Mobile touch optimized */}
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-2">
            <a
              href={`mailto:${WEDDING_DETAILS.rsvpEmail}?subject=RSVP%20for%20Adam%20and%20Jamie's%20Wedding`}
              className="flex-1 min-h-[44px] py-3 px-4 rounded-xl bg-gradient-to-r from-[#D5BA86] to-[#C5A059] text-black font-semibold text-xs tracking-wider uppercase text-center hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>Send RSVP Email</span>
            </a>

            <button
              onClick={downloadCalendarFile}
              className="min-h-[44px] py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-[#FAF8EE] font-medium text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Add to Calendar</span>
            </button>

            <button
              onClick={copyDetails}
              className="min-h-[44px] py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 text-white/80 font-medium text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-green-400 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
