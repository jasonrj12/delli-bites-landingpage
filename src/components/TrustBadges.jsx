import React, { useState, useEffect } from 'react';
import { ShieldCheck, Maximize2, X } from 'lucide-react';
import { TRUST_BADGES, DRIVE_CDN } from '../data/restaurantData';

const FSA_SCALE = [0, 1, 2, 3, 4, 5];

export default function TrustBadges() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const fsaBadge = TRUST_BADGES[0];

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  if (!fsaBadge) return null;

  return (
    <section
      aria-label="Food Hygiene Rating"
      className="border-y border-white/10 bg-[#120e0b] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left: FSA Rating Details & Visual 0–5 Scale */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8cc63f]/10 border border-[#8cc63f]/30 text-[11px] uppercase tracking-[0.22em] text-[#a3d95b] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8cc63f]" />
              <span>{fsaBadge.authority}</span>
            </div>

            <div className="space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#f5f0e6] leading-tight">
                {fsaBadge.name}{' '}
                <span className="italic text-[#e59a35]">- {fsaBadge.status}</span>
              </h2>
              <p className="text-sm sm:text-base text-[#c9c0b3] font-light leading-relaxed max-w-2xl">
                {fsaBadge.description}
              </p>
            </div>

            {/* Official-style FSA 0–5 Rating Strip */}
            <div className="pt-1 flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#8cc63f] text-black shadow-lg shadow-black/40">
                <div className="flex items-center gap-1.5">
                  {FSA_SCALE.map((num) => {
                    const isAchieved = num === fsaBadge.rating;
                    return (
                      <span
                        key={num}
                        className={`flex items-center justify-center rounded-full font-bold transition-transform ${
                          isAchieved
                            ? 'w-9 h-9 bg-black text-white text-lg ring-2 ring-black/20'
                            : 'w-6 h-6 border border-black/50 text-black/75 text-xs'
                        }`}
                      >
                        {num}
                      </span>
                    );
                  })}
                </div>
                <span className="ml-2 pl-2.5 border-l border-black/25 text-[11px] font-extrabold uppercase tracking-wider leading-tight">
                  Very
                  <br />
                  Good
                </span>
              </div>

              <div className="text-xs text-[#9b9185] space-y-0.5">
                <span className="block font-medium text-[#f5f0e6]">
                  {fsaBadge.subtitle}
                </span>
                <span className="block text-[11px] tracking-wide">
                  Operated with local authority • food.gov.uk/ratings
                </span>
              </div>
            </div>
          </div>

          {/* Right: Prominent FSA Rating Certificate Image */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="View full FSA Food Hygiene Rating 5 certificate"
              className="group relative w-full max-w-[260px] sm:max-w-[300px] rounded-xl overflow-hidden border border-[#d97706]/30 hover:border-[#d97706]/70 bg-black/60 shadow-2xl shadow-black/70 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#d97706]"
            >
              <img
                src={DRIVE_CDN(fsaBadge.id)}
                alt="Delli Bites Food Standards Agency Food Hygiene Rating 5 Certificate"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-sm border border-white/15 text-[10px] uppercase tracking-wider text-[#f5f0e6] opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3 text-[#e59a35]" />
                <span>View</span>
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Certificate Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="FSA Food Hygiene Rating 5 Certificate"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-2xl overflow-hidden border border-white/15 bg-[#0e0b09] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close FSA certificate view"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 border border-white/20 text-[#f5f0e6] hover:text-[#e59a35] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={DRIVE_CDN(fsaBadge.id)}
              alt="Delli Bites Food Standards Agency Food Hygiene Rating 5 Certificate"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
