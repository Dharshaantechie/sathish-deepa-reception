import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { CholaDivider, CholaPillar, CornerOrnament, Kuthuvilakku } from './CholaMotifs';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function getCountdown(): CountdownState {
  const target = new Date(INVITATION.receptionIso).getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export const ReceptionSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdown());

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="reception"
      className="relative overflow-hidden bg-chola-maroon py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Top gradient seam from Hero */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#15100D] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#15100D] to-transparent" />

      {/* Side architectural pillars */}
      <CholaPillar side="left" className="hidden lg:block absolute left-0 top-0 h-full w-16 opacity-65" />
      <CholaPillar side="right" className="hidden lg:block absolute right-0 top-0 h-full w-16 opacity-65" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="flex flex-col items-center text-center"
        >
          <p className="font-tamil text-lg sm:text-2xl text-[#EED290] tracking-wide">
            {INVITATION.headingTa}
          </p>
          <h2 className="mt-2 font-royal text-2xl sm:text-4xl md:text-5xl tracking-[0.18em] text-gold-foil">
            {INVITATION.headingEn}
          </h2>
          <CholaDivider className="mt-3" />
          <p className="mt-3 max-w-xl font-body text-base sm:text-xl italic text-[#F5EBD7]/85">
            Cordially requesting the honour of your graceful presence to bless the union of our beloved couple.
          </p>
        </motion.div>

        {/* Ornamental royal temple invitation plaque */}
        <motion.div
          initial={{ opacity: 0, y: 34, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-1200 mt-10"
        >
          <div className="royal-frame rounded-2xl bg-gradient-to-b from-[#2A090F]/95 via-[#1C0A0B]/95 to-[#15100D]/96 px-5 py-10 sm:px-12 sm:py-14 backdrop-blur-sm">
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            {/* Decorative flanking Kuthuvilakku lamps */}
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <Kuthuvilakku className="w-8 sm:w-11 shrink-0" />
              <div className="text-center">
                <p className="font-royal text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#D4AF62]/80">
                  Groom
                </p>
                <p className="mt-1 font-display text-xl sm:text-3xl md:text-4xl tracking-[0.06em] text-gold-foil">
                  {INVITATION.groom}
                </p>
                <div className="my-2.5 flex items-center justify-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF62]/45" />
                  <span className="font-display text-lg sm:text-2xl text-[#EED290]">&amp;</span>
                  <span className="h-px w-8 bg-[#D4AF62]/45" />
                </div>
                <p className="font-royal text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#D4AF62]/80">
                  Bride
                </p>
                <p className="mt-1 font-display text-xl sm:text-3xl md:text-4xl tracking-[0.06em] text-gold-foil">
                  {INVITATION.bride}
                </p>
              </div>
              <Kuthuvilakku className="w-8 sm:w-11 shrink-0" />
            </div>

            <div className="my-9 flex justify-center">
              <CholaDivider className="opacity-75" />
            </div>

            {/* Animated Royal Calendar Card + Time & Venue grid */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12">
              {/* Animated Chola Calendar Illustration */}
              <motion.div
                whileHover={{ rotateY: 6, rotateX: -4, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="mx-auto w-44 sm:w-48 animate-float-slow rounded-xl border border-[#D4AF62]/70 bg-gradient-to-b from-[#3B0D16] to-[#1A080A] p-1 shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
              >
                <div className="rounded-lg border border-[#D4AF62]/30 overflow-hidden text-center">
                  {/* Calendar binding rings */}
                  <div className="relative bg-gradient-to-r from-[#98713C] via-[#EED290] to-[#98713C] py-2 text-[#1A0A06]">
                    <div className="absolute -top-0.5 left-6 h-2.5 w-2.5 rounded-full bg-[#15100D] border border-[#FFF1C9]" />
                    <div className="absolute -top-0.5 right-6 h-2.5 w-2.5 rounded-full bg-[#15100D] border border-[#FFF1C9]" />
                    <span className="font-royal text-xs font-bold tracking-[0.28em] uppercase">
                      {INVITATION.monthDisplay}
                    </span>
                  </div>
                  <div className="py-5 px-3">
                    <p className="font-royal text-[10px] tracking-[0.3em] uppercase text-[#D4AF62]/85">
                      {INVITATION.dayDisplay}
                    </p>
                    <p className="mt-1 font-display text-6xl leading-none text-gold-shimmer">
                      {INVITATION.dateNumber}
                    </p>
                    <div className="my-2.5 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF62]/70 to-transparent" />
                    <p className="font-royal text-sm tracking-[0.32em] text-[#F5EBD7]">
                      {INVITATION.yearDisplay}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Event Details */}
              <div className="space-y-5 text-center md:text-left">
                <div className="flex flex-col items-center md:flex-row md:items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#350B12] text-[#EED290]">
                    <Calendar className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-royal text-[11px] tracking-[0.28em] uppercase text-[#D4AF62]/80">
                      Date
                    </p>
                    <p className="font-royal text-lg sm:text-2xl tracking-[0.1em] text-[#F5EBD7]">
                      {INVITATION.dateDisplay}
                    </p>
                    <p className="font-body text-sm sm:text-base italic text-[#D4AF62]">
                      {INVITATION.dayDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:flex-row md:items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#350B12] text-[#EED290]">
                    <Clock className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-royal text-[11px] tracking-[0.28em] uppercase text-[#D4AF62]/80">
                      Reception Time
                    </p>
                    <p className="font-royal text-lg sm:text-2xl tracking-[0.1em] text-[#F5EBD7]">
                      {INVITATION.timeDisplay} <span className="text-sm text-[#D4AF62]">{INVITATION.timeSub}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:flex-row md:items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#350B12] text-[#EED290]">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-royal text-[11px] tracking-[0.28em] uppercase text-[#D4AF62]/80">
                      Venue
                    </p>
                    <p className="font-royal text-lg sm:text-2xl tracking-[0.08em] text-gold-foil">
                      {INVITATION.venue}
                    </p>
                    <p className="font-tamil text-sm sm:text-base text-[#EED290]/90">
                      {INVITATION.venueTa}
                    </p>
                  </div>
                </div>

                {/* Prominent Google Maps Navigation CTA */}
                <div className="pt-2">
                  <a
                    href={INVITATION.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#EED290]/80 bg-gradient-to-r from-[#98713C] via-[#D4AF62] to-[#98713C] px-7 py-3 font-royal text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#1A0806] shadow-[0_10px_28px_rgba(212,175,98,0.35)] transition hover:scale-[1.03] hover:brightness-110"
                  >
                    <MapPin className="h-4 w-4" />
                    Navigate via Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Live Royal Countdown Timer */}
            <div className="mt-12 border-t border-[#D4AF62]/25 pt-9 text-center">
              <p className="font-royal text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#D4AF62]">
                {countdown.passed ? 'The Celebration Is Here' : 'Counting Down To The Royal Reception'}
              </p>

              {!countdown.passed ? (
                <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto">
                  {[
                    { label: 'Days', value: String(countdown.days) },
                    { label: 'Hours', value: pad(countdown.hours) },
                    { label: 'Minutes', value: pad(countdown.minutes) },
                    { label: 'Seconds', value: pad(countdown.seconds) },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#D4AF62]/40 bg-[#15100D]/75 px-2 py-3.5 sm:py-4 shadow-[inset_0_0_20px_rgba(212,175,98,0.08)]"
                    >
                      <p className="font-display text-2xl sm:text-4xl leading-none text-gold-shimmer tabular-nums">
                        {item.value}
                      </p>
                      <p className="mt-1.5 font-royal text-[9px] sm:text-[11px] tracking-[0.2em] uppercase text-[#D4AF62]/85">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 font-body text-xl italic text-[#F5EBD7]">
                  Thank you for joining us in celebrating Sathish Kumar &amp; Deepa Dharshini.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
