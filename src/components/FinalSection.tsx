import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Share2 } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { BrihadeeswararSilhouette, CholaDivider, Kuthuvilakku } from './CholaMotifs';

interface FinalSectionProps {
  onReplayIntro: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({ onReplayIntro }) => {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsappText = encodeURIComponent(
    `You are cordially invited to the Wedding Reception of ${INVITATION.groomDisplay} & ${INVITATION.brideDisplay}\n` +
      `Date: ${INVITATION.dateDisplay} | Time: ${INVITATION.timeDisplay}\n` +
      `Venue: ${INVITATION.venue}\n` +
      `Location: ${INVITATION.mapsUrl}\n\n` +
      `Open Invitation: ${shareUrl}`
  );

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#15100D] via-[#26070D] to-[#120407] pt-24 pb-28 sm:pt-32 sm:pb-32 px-5 text-center">
      {/* Brihadeeswarar-inspired stepped vimana silhouette backdrop */}
      <BrihadeeswararSilhouette className="absolute inset-x-0 bottom-0 h-[78%] w-full opacity-55" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-end gap-5 sm:gap-8">
            <Kuthuvilakku className="w-8 sm:w-10" />
            <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#D4AF62]/70 bg-[#350B12]/75 shadow-[0_0_30px_rgba(212,175,98,0.28)]">
              <span className="font-display text-lg sm:text-2xl text-gold-shimmer">
                {INVITATION.coupleMonogram}
              </span>
            </div>
            <Kuthuvilakku className="w-8 sm:w-10" />
          </div>

          <CholaDivider className="mt-6" />

          <p className="mt-6 font-body text-2xl sm:text-4xl italic leading-snug text-[#F5EBD7] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            &ldquo;{INVITATION.closingEn}&rdquo;
          </p>

          <p className="mt-4 font-tamil text-base sm:text-2xl leading-relaxed text-[#EED290] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            &ldquo;{INVITATION.closingTa}&rdquo;
          </p>

          <div className="my-8 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF62] to-transparent" />

          <p className="font-royal text-[11px] tracking-[0.38em] uppercase text-[#EED290]/95">
            With Love &amp; Gratitude
          </p>

          <h3 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] text-gold-shimmer drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
            {INVITATION.groom}
          </h3>
          <span className="my-1 font-display text-xl sm:text-2xl text-[#D4AF62]">&amp;</span>
          <h3 className="font-display text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] text-gold-shimmer drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
            {INVITATION.bride}
          </h3>

          <p className="mt-5 font-royal text-xs tracking-[0.26em] uppercase text-[#F5EBD7]/75">
            {INVITATION.dateDisplay} &bull; {INVITATION.venue}
          </p>

          {/* Actions: Share on WhatsApp & Replay Opening */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/70 bg-[#350B12]/80 px-5 py-2.5 font-royal text-xs tracking-[0.2em] uppercase text-[#FFF1C9] backdrop-blur-sm transition hover:border-[#EED290] hover:bg-[#4F151E]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#EED290]" />
              Share via WhatsApp
            </a>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/40 bg-[#15100D]/70 px-5 py-2.5 font-royal text-xs tracking-[0.2em] uppercase text-[#D4AF62] backdrop-blur-sm transition hover:border-[#EED290] hover:text-[#FFF1C9] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Temple Opening
            </button>
          </div>
        </motion.div>

        <p className="mt-14 font-body text-xs tracking-widest uppercase text-[#EED290]/75">
          Inspired by the timeless architectural heritage of Thanjavur
        </p>
      </div>
    </footer>
  );
};
