import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { INVITATION } from '../data/invitation';
import { CholaDivider, CornerOrnament } from './CholaMotifs';

interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  captionEn: string;
  captionTa: string;
  objectPosition: string;
  aspectClass: string;
  extraScale?: string;
}

const COUPLE_PHOTOS: PhotoItem[] = [
  {
    id: 'photo-1',
    src: INVITATION.media.photo1,
    alt: 'Sathish Kumar and Deepa Dharshini standing together in traditional royal purple attire',
    captionEn: 'Together in Grace',
    captionTa: 'இரு மனங்கள் இணையும் தருணம்',
    objectPosition: 'object-[50%_18%]',
    aspectClass: 'aspect-[4/4.4]',
  },
  {
    id: 'photo-2',
    src: INVITATION.media.photo2,
    alt: 'Sathish Kumar and Deepa Dharshini smiling warmly together',
    captionEn: 'Forever Begins Here',
    captionTa: 'என்றென்றும் இணைந்திருக்கும் அன்பு',
    // Gently frames both Sathish and Deepa without cropping faces or heads
    objectPosition: 'object-[36%_18%]',
    aspectClass: 'aspect-[4/4.4]',
  },
];

export const GallerySection: React.FC = () => {
  const [selected, setSelected] = useState<PhotoItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-chola-stone py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#15100D] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#15100D] to-transparent" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="flex flex-col items-center text-center"
        >
          <p className="font-royal text-[11px] sm:text-xs tracking-[0.4em] uppercase text-[#D4AF62]">
            Cherished Portraits
          </p>
          <h2 className="mt-2 font-royal text-2xl sm:text-4xl md:text-5xl tracking-[0.16em] text-gold-foil">
            Sathish &amp; Deepa
          </h2>
          <CholaDivider className="mt-3" />
          <p className="mt-3 max-w-lg font-body text-base sm:text-xl italic text-[#F5EBD7]/82">
            Moments captured from our journey toward a lifetime together. Tap any portrait to view full screen.
          </p>
        </motion.div>

        {/* Two genuine uploaded couple photographs in 3D antique gold frames */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 perspective-1200">
          {COUPLE_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 36, rotateY: idx === 0 ? 5 : -5 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotateX: 2, rotateY: idx === 0 ? 2 : -2 }}
              className="group relative"
            >
              <button
                type="button"
                onClick={() => setSelected(photo)}
                className="royal-frame block w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#350B12] to-[#15100D] p-3 sm:p-4 text-left transition shadow-[0_22px_55px_rgba(0,0,0,0.6)] cursor-pointer"
                aria-label={`Expand photograph: ${photo.captionEn}`}
              >
                <CornerOrnament position="tl" />
                <CornerOrnament position="tr" />
                <CornerOrnament position="bl" />
                <CornerOrnament position="br" />

                <div className={`relative w-full overflow-hidden rounded-xl border border-[#D4AF62]/35 bg-[#15100D] ${photo.aspectClass}`}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${photo.objectPosition} cinematic-photo-grade transition-transform duration-700 ease-out group-hover:scale-[1.045]`}
                  />

                  {/* Subtle warm gold vignette without covering faces */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(21,16,13,0.06) 0%, rgba(21,16,13,0) 55%, rgba(21,16,13,0.68) 100%)',
                    }}
                  />

                  {/* Expand icon */}
                  <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EED290]/60 bg-[#15100D]/65 text-[#EED290] opacity-85 backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-[#350B12]/90">
                    <Expand className="h-4 w-4" />
                  </span>

                  {/* Subtle bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-royal text-sm sm:text-base tracking-[0.18em] uppercase text-[#FFF1C9] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                      {photo.captionEn}
                    </p>
                    <p className="font-tamil text-xs sm:text-sm text-[#EED290]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                      {photo.captionTa}
                    </p>
                  </div>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Click-to-expand Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0706]/94 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selected.captionEn}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF62]/60 bg-[#350B12]/80 text-[#FFF1C9] transition hover:bg-[#4F151E] cursor-pointer"
              aria-label="Close expanded photo"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] max-w-3xl overflow-hidden rounded-2xl border border-[#D4AF62]/65 bg-[#15100D] p-2 sm:p-3 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="max-h-[76vh] w-auto rounded-xl object-contain cinematic-photo-grade mx-auto"
              />
              <div className="pt-3 pb-1 text-center">
                <p className="font-royal text-sm tracking-[0.2em] uppercase text-[#FFF1C9]">
                  {selected.captionEn}
                </p>
                <p className="font-tamil text-xs text-[#EED290]">{selected.captionTa}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
