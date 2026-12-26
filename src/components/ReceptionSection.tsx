import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { CholaDivider, CornerOrnament, Kuthuvilakku } from './CholaMotifs';
import { Countdown3D } from './Countdown3D';

gsap.registerPlugin(ScrollTrigger);

export const ReceptionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const detailItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 3D heading rising from depth
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 50, rotateX: 28, transformPerspective: 1000 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              end: 'top 38%',
              scrub: 0.75,
            },
          }
        );
      }

      // Main temple plaque sweeping up from architectural 3D perspective
      if (plaqueRef.current) {
        gsap.fromTo(
          plaqueRef.current,
          { opacity: 0.15, y: 78, rotateX: 16, scale: 0.92, transformPerspective: 1200 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: plaqueRef.current,
              start: 'top 90%',
              end: 'top 36%',
              scrub: 0.85,
            },
          }
        );
      }

      // Calendar card rotating slightly from left 3D angle
      if (calendarRef.current) {
        gsap.fromTo(
          calendarRef.current,
          { rotateY: -22, x: -24, opacity: 0.3, transformPerspective: 900 },
          {
            rotateY: 0,
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: calendarRef.current,
              start: 'top 90%',
              end: 'top 50%',
              scrub: 0.75,
            },
          }
        );
      }

      // Staggered 3D depth typography for Date, Time & Venue
      if (detailItemsRef.current) {
        const items = detailItemsRef.current.querySelectorAll('.detail-3d-row');
        gsap.fromTo(
          items,
          { opacity: 0.1, x: 34, rotateY: 16, transformPerspective: 900 },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: detailItemsRef.current,
              start: 'top 90%',
              end: 'top 46%',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reception"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 perspective-1200"
      style={{
        background:
          'linear-gradient(180deg, rgba(20,7,9,0.58) 0%, rgba(53,11,18,0.44) 50%, rgba(20,7,9,0.58) 100%)',
      }}
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section header with 3D perspective lift */}
        <div
          ref={headingRef}
          className="flex flex-col items-center text-center preserve-3d will-change-transform"
        >
          <p className="font-tamil text-lg sm:text-2xl text-[#EED290] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {INVITATION.headingTa}
          </p>
          <h2 className="mt-2 font-royal text-2xl sm:text-4xl md:text-5xl tracking-[0.18em] text-gold-foil text-3d-gold">
            {INVITATION.headingEn}
          </h2>
          <CholaDivider className="mt-3" />
          <p className="mt-3 max-w-xl font-body text-base sm:text-xl italic text-[#F5EBD7]/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            Cordially requesting the honour of your graceful presence to bless the union of our beloved couple.
          </p>
        </div>

        {/* Ornamental royal temple invitation plaque */}
        <div ref={plaqueRef} className="mt-10 preserve-3d will-change-transform">
          <div className="royal-frame rounded-2xl bg-gradient-to-b from-[#2A090F]/88 via-[#1C0A0B]/88 to-[#15100D]/92 px-5 py-10 sm:px-12 sm:py-14 backdrop-blur-md">
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            {/* Decorative flanking Kuthuvilakku lamps */}
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <Kuthuvilakku className="w-8 sm:w-11 shrink-0" />
              <div className="text-center">
                <p className="font-royal text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#EED290]/85">
                  Groom
                </p>
                <p className="mt-1 font-display text-xl sm:text-3xl md:text-4xl tracking-[0.06em] text-gold-foil text-3d-gold">
                  {INVITATION.groom}
                </p>
                <div className="my-2.5 flex items-center justify-center gap-3">
                  <span className="h-px w-8 bg-[#D4AF62]/45" />
                  <span className="font-display text-lg sm:text-2xl text-[#EED290]">&amp;</span>
                  <span className="h-px w-8 bg-[#D4AF62]/45" />
                </div>
                <p className="font-royal text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#EED290]/85">
                  Bride
                </p>
                <p className="mt-1 font-display text-xl sm:text-3xl md:text-4xl tracking-[0.06em] text-gold-foil text-3d-gold">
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
              <div ref={calendarRef} className="will-change-transform">
                <motion.div
                  whileHover={{ rotateY: 8, rotateX: -6, scale: 1.04 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="mx-auto w-44 sm:w-48 animate-float-slow rounded-xl border border-[#D4AF62]/70 bg-gradient-to-b from-[#3B0D16] to-[#1A080A] p-1 shadow-[0_22px_46px_rgba(0,0,0,0.65)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="rounded-lg border border-[#D4AF62]/30 overflow-hidden text-center">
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
                      <p className="mt-1 font-display text-6xl leading-none text-gold-shimmer text-3d-gold">
                        {INVITATION.dateNumber}
                      </p>
                      <div className="my-2.5 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF62]/70 to-transparent" />
                      <p className="font-royal text-sm tracking-[0.32em] text-[#F5EBD7]">
                        {INVITATION.yearDisplay}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Event Details with 3D depth typography */}
              <div ref={detailItemsRef} className="space-y-5 text-center md:text-left">
                <div className="detail-3d-row flex flex-col items-center md:flex-row md:items-start gap-3 will-change-transform">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#350B12] text-[#EED290] shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                    <Calendar className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-royal text-[11px] tracking-[0.28em] uppercase text-[#EED290]/85">
                      Date
                    </p>
                    <p className="font-royal text-lg sm:text-2xl tracking-[0.1em] text-[#F5EBD7] text-3d-gold">
                      {INVITATION.dateDisplay}
                    </p>
                    <p className="font-body text-sm sm:text-base italic text-[#D4AF62]">
                      {INVITATION.dayDisplay}
                    </p>
                  </div>
                </div>

                <div className="detail-3d-row flex flex-col items-center md:flex-row md:items-start gap-3 will-change-transform">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#350B12] text-[#EED290] shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                    <Clock className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-royal text-[11px] tracking-[0.28em] uppercase text-[#EED290]/85">
                      Reception Time
                    </p>
                    <p className="font-royal text-lg sm:text-2xl tracking-[0.1em] text-[#F5EBD7] text-3d-gold">
                      {INVITATION.timeDisplay}{' '}
                      <span className="text-sm text-[#D4AF62]">{INVITATION.timeSub}</span>
                    </p>
                  </div>
                </div>

                <div className="detail-3d-row flex flex-col items-center md:flex-row md:items-start gap-3 will-change-transform">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF62]/50 bg-[#350B12] text-[#EED290] shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-royal text-[11px] tracking-[0.28em] uppercase text-[#EED290]/85">
                      Venue
                    </p>
                    <p className="font-royal text-lg sm:text-2xl tracking-[0.08em] text-gold-foil text-3d-gold">
                      {INVITATION.venue}
                    </p>
                    <p className="font-tamil text-sm sm:text-base text-[#EED290]/95">
                      {INVITATION.venueTa}
                    </p>
                  </div>
                </div>

                {/* Prominent Google Maps Navigation CTA */}
                <div className="detail-3d-row pt-2 will-change-transform">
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

            {/* Dimensional 3D Flip Countdown Timer */}
            <Countdown3D />
          </div>
        </div>
      </div>
    </section>
  );
};
