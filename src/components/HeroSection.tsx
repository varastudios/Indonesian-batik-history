import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ActiveSection } from '../types/batik';
import { BotanicalCanopy, PinkGlitterField } from './BotanicalAtmosphere';

interface HeroSectionProps {
  onNavigate: (section: ActiveSection) => void;
  onSelectMotifId: (motifId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onSelectMotifId
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-[#E2D6C5] bg-gradient-to-b from-[#FBF8F3] via-[#F7F1E9] to-[#F5EFE6]">
      {/* Signature Animated Indonesian Tropical Canopy & Subtle Shimmer */}
      <BotanicalCanopy />
      <PinkGlitterField />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
              INDONESIAN CULTURAL ENCYCLOPEDIA · EST. 2009 UNESCO HERITAGE
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#2A1D19] sm:text-5xl lg:text-[3.5rem]">
              Living Heritage Woven in Wax &amp; Botanical Memory
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4F3A33]">
              Step inside an archival Indonesian botanical garden of hand-drawn{' '}
              <em>canting</em> artistry. Trace centuries of royal palace geometry,
              coastal port florals, natural root dyes, and sacred regional motifs across
              the archipelago.
            </p>

            {/* Primary & Secondary Discovery Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('encyclopedia')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-5 py-3 text-sm font-medium text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#4F3A33]"
              >
                <span>Explore Batik</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('recognition')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#C6B39F] bg-[#FBF8F3]/90 px-4 py-3 text-sm font-medium text-[#2A1D19] whitespace-nowrap shrink-0 transition-colors hover:border-[#9E5D68] hover:bg-[#F5E2E6]/45"
              >
                <Sparkles className="h-4 w-4 text-[#9E5D68]" aria-hidden="true" />
                <span>Discover Motifs</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('history-heritage')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-transparent px-3.5 py-3 text-sm font-medium text-[#6E5A54] whitespace-nowrap shrink-0 transition-colors hover:text-[#2A1D19]"
              >
                <BookOpen className="h-4 w-4 text-[#A67E46]" aria-hidden="true" />
                <span>Learn Our Heritage</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E0D3C2] pt-5 text-xs text-[#6E5A54]">
              <button
                type="button"
                onClick={() => onSelectMotifId('parang-rusak')}
                className="cursor-pointer transition-colors hover:text-[#9E5D68]"
              >
                Featured: <span className="font-medium text-[#2A1D19]">Parang Rusak</span>
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onSelectMotifId('mega-mendung')}
                className="cursor-pointer transition-colors hover:text-[#9E5D68]"
              >
                Cirebon: <span className="font-medium text-[#2A1D19]">Mega Mendung</span>
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('map')}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#9E5D68] transition-colors hover:text-[#2A1D19]"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Archipelago Map</span>
              </button>
            </div>
          </motion.div>

          {/* Right Archival Textile Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#EFE5D8] shadow-[0_20px_50px_-24px_rgba(42,29,25,0.22)]">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_batik_garden_1796043493207.jpg"
                  alt="Authentic Indonesian hand-drawn batik textiles draped in a sunlit tropical botanical courtyard"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full min-h-[300px] w-full object-cover lg:min-h-[420px]"
                />
              ) : (
                <div className="flex min-h-[340px] items-center justify-center bg-gradient-to-br from-[#F5E2E6] via-[#EFE5D8] to-[#D8CBB8] p-10 text-center">
                  <div>
                    <p className="font-serif text-2xl text-[#2A1D19]">
                      Pusaka Batik Archival Pavilion
                    </p>
                    <p className="mt-2 text-sm text-[#6E5A54]">
                      Hand-drawn Sogan, Pesisir &amp; Botanical Textile Collection
                    </p>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1D19]/80 via-[#2A1D19]/30 to-transparent p-6">
                <p className="font-serif text-sm italic text-[#FBF8F3]/95">
                  Fig. 1 — Hand-drawn Javanese sogan and coastal floral kain panjang curated in
                  natural courtyard light.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Curatorial Provenance Strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#DDD0BE] pt-8 sm:grid-cols-4">
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#2A1D19]">18</p>
            <p className="mt-1 text-xs text-[#6E5A54]">Iconic Motifs Catalogued</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#2A1D19]">14</p>
            <p className="mt-1 text-xs text-[#6E5A54]">Archipelago Regional Styles</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#2A1D19]">2009</p>
            <p className="mt-1 text-xs text-[#6E5A54]">UNESCO Heritage Inscription</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#2A1D19]">6</p>
            <p className="mt-1 text-xs text-[#6E5A54]">Botanical Dye Traditions</p>
          </div>
        </div>
      </div>
    </section>
  );
};
