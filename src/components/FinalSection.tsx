import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INVITATION } from '../data/invitation';
import { CholaDivider, Kuthuvilakku } from './CholaMotifs';

gsap.registerPlugin(ScrollTrigger);

export const FinalSection: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0.12, y: 60, scale: 0.92, rotateX: 16, transformPerspective: 1100 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.8,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden pt-28 pb-32 sm:pt-36 sm:pb-36 px-5 text-center perspective-1200"
      style={{
        background:
          'linear-gradient(180deg, rgba(20,7,9,0.26) 0%, rgba(38,7,13,0.30) 55%, rgba(18,4,7,0.52) 100%)',
      }}
    >
      {/* Soft antique-gold radial ambient glow — uncluttered, no large architectural silhouettes */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 60%, rgba(212,175,98,0.14) 0%, rgba(53,11,18,0.22) 55%, rgba(21,10,12,0) 100%)',
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center preserve-3d will-change-transform"
      >
        <div className="flex flex-col items-center">
          <div className="flex items-end gap-5 sm:gap-8">
            <Kuthuvilakku className="w-8 sm:w-10" />
            <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#D4AF62]/70 bg-[#350B12]/78 shadow-[0_0_34px_rgba(212,175,98,0.34)] backdrop-blur-sm">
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

          <h3 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] text-gold-shimmer text-3d-gold">
            {INVITATION.groom}
          </h3>
          <span className="my-1 font-display text-xl sm:text-2xl text-[#D4AF62]">&amp;</span>
          <h3 className="font-display text-2xl sm:text-4xl md:text-5xl tracking-[0.06em] text-gold-shimmer text-3d-gold">
            {INVITATION.bride}
          </h3>

          <p className="mt-5 font-royal text-xs tracking-[0.26em] uppercase text-[#F5EBD7]/85">
            {INVITATION.dateDisplay} &bull; {INVITATION.venue}
          </p>
        </div>

        <p className="mt-14 font-body text-xs tracking-widest uppercase text-[#EED290]/75">
          Inspired by the timeless architectural heritage of Thanjavur
        </p>
      </div>
    </footer>
  );
};
