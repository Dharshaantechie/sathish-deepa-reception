import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { INVITATION } from '../data/invitation';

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

interface FlipUnitProps {
  label: string;
  value: string;
  index: number;
}

/**
 * Dimensional antique-gold 3D countdown cube card with smooth perspective flip tick,
 * depth bevel shadows, and subtle pointer/hover rotation.
 */
const CountdownUnit3D: React.FC<FlipUnitProps> = ({ label, value, index }) => (
  <motion.div
    whileHover={{ rotateX: 8, rotateY: index % 2 === 0 ? -6 : 6, y: -4 }}
    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
    className="countdown-3d-card preserve-3d group relative overflow-hidden rounded-xl border border-[#D4AF62]/60 bg-gradient-to-b from-[#3D0E17]/95 via-[#22070C]/95 to-[#140508]/98 px-2 py-4 sm:py-5"
    style={{
      transformStyle: 'preserve-3d',
      boxShadow:
        '0 14px 28px rgba(0, 0, 0, 0.62), 0 4px 0 #5C3D18, inset 0 1px 0 rgba(255, 238, 186, 0.35), inset 0 -10px 20px rgba(0, 0, 0, 0.55)',
    }}
  >
    {/* Subtle metallic horizontal split crease */}
    <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#D4AF62]/30 to-transparent" />

    {/* 3D flipping antique-gold number */}
    <div className="relative flex h-9 sm:h-12 items-center justify-center overflow-hidden perspective-1200">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ rotateX: -78, y: -14, opacity: 0 }}
          animate={{ rotateX: 0, y: 0, opacity: 1 }}
          exit={{ rotateX: 78, y: 14, opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl sm:text-4xl leading-none text-gold-shimmer tabular-nums drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
          style={{ backfaceVisibility: 'hidden', transformOrigin: 'center center' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>

    <p className="mt-2 font-royal text-[9px] sm:text-[11px] tracking-[0.22em] uppercase text-[#EED290]/90">
      {label}
    </p>
  </motion.div>
);

export const Countdown3D: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdown());

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="mt-12 border-t border-[#D4AF62]/25 pt-9 text-center">
      <p className="font-royal text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#EED290]">
        {countdown.passed ? 'The Celebration Is Here' : 'Counting Down To The Royal Reception'}
      </p>

      {!countdown.passed ? (
        <div className="perspective-1200 mt-6 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto">
          {[
            { label: 'Days', value: String(countdown.days) },
            { label: 'Hours', value: pad(countdown.hours) },
            { label: 'Minutes', value: pad(countdown.minutes) },
            { label: 'Seconds', value: pad(countdown.seconds) },
          ].map((item, idx) => (
            <CountdownUnit3D
              key={item.label}
              label={item.label}
              value={item.value}
              index={idx}
            />
          ))}
        </div>
      ) : (
        <p className="mt-3 font-body text-xl italic text-[#F5EBD7]">
          Thank you for joining us in celebrating Sathish Kumar &amp; Deepa Dharshini.
        </p>
      )}
    </div>
  );
};
