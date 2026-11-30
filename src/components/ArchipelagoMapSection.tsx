import React, { useState } from 'react';
import { Compass, MapPin } from 'lucide-react';
import { ArchipelagoRegion, BatikMotif } from '../types/batik';
import { MotifVisualFrame } from './BatikPatternSwatch';

interface ArchipelagoMapSectionProps {
  regions: ArchipelagoRegion[];
  motifs: BatikMotif[];
  onSelectMotif: (id: string) => void;
}

export const ArchipelagoMapSection: React.FC<ArchipelagoMapSectionProps> = ({
  regions,
  motifs,
  onSelectMotif
}) => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('yogyakarta');
  const [styleFilter, setStyleFilter] = useState<string>('All');

  const activeRegion =
    regions.find((r) => r.id === selectedRegionId) || regions[0];

  const regionalMotifs = motifs.filter((m) =>
    activeRegion.iconicMotifIds.includes(m.id)
  );

  const visibleRegions =
    styleFilter === 'All'
      ? regions
      : regions.filter((r) => r.styleCategory === styleFilter);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#E2D6C5] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            GEOGRAPHY OF INDONESIAN TEXTILES
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Interactive Batik Map of the Archipelago
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
            Select an island, province, or historic batik city below to examine how maritime
            trade routes, royal palaces, and local botanical environments shaped regional
            batik traditions.
          </p>
        </div>

        {/* Style Category Filter */}
        <div className="flex flex-wrap gap-1.5 rounded-lg bg-[#EFE5D8] p-1">
          {[
            'All',
            'Vorstenlanden (Royal Court)',
            'Pesisir (Coastal Trade)',
            'Priangan & West Java',
            'Outer Archipelago'
          ].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setStyleFilter(cat)}
              className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                styleFilter === cat
                  ? 'bg-[#FBF8F3] text-[#2A1D19] shadow-xs'
                  : 'text-[#6E5A54] hover:text-[#2A1D19]'
              }`}
            >
              {cat === 'All' ? 'All Traditions' : cat.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Cartographic Map Canvas */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]">
        <div className="relative overflow-x-auto p-4 sm:p-6">
          <svg
            viewBox="0 0 900 360"
            className="h-auto w-full min-w-[680px]"
            role="img"
            aria-label="Interactive map of Indonesian Batik regions"
          >
            {/* Subtle museum chart graticules */}
            <g stroke="#D9CBB9" strokeWidth="0.6" strokeDasharray="3 4">
              <line x1="20" y1="115" x2="880" y2="115" />
              <line x1="20" y1="220" x2="880" y2="220" />
              <line x1="220" y1="20" x2="220" y2="340" />
              <line x1="450" y1="20" x2="450" y2="340" />
              <line x1="680" y1="20" x2="680" y2="340" />
            </g>
            <text x="28" y="109" fill="#9E897E" fontSize="9" fontFamily="Plus Jakarta Sans">
              EQUATOR 0°
            </text>

            {/* Stylized Archipelago Island Silhouettes */}
            <g fill="#E5D8C5" stroke="#B7A38E" strokeWidth="1.2" strokeLinejoin="round">
              {/* Sumatra */}
              <path d="M52,64 C76,72 95,98 118,128 C142,158 175,188 198,218 C206,229 194,242 180,235 C154,222 128,196 104,165 C80,136 58,108 42,82 Z" />
              {/* Java */}
              <path d="M214,252 C248,250 288,252 332,256 C368,260 392,265 412,272 C416,282 402,290 382,289 C334,288 272,286 226,278 C210,275 206,260 214,252 Z" />
              {/* Madura */}
              <path d="M394,259 C408,257 422,260 426,267 C416,271 400,269 394,259 Z" />
              {/* Bali & Nusa Tenggara */}
              <path d="M428,278 C438,275 450,278 455,286 C446,292 434,290 428,278 Z" />
              <path d="M466,282 C486,280 510,282 528,288 C515,294 486,294 466,282 Z" />
              <path d="M538,286 C565,284 596,286 614,293 C595,299 560,298 538,286 Z" />
              {/* Kalimantan */}
              <path d="M324,116 C352,98 398,92 434,108 C452,126 456,158 442,188 C422,208 386,214 352,206 C332,196 318,162 324,116 Z" />
              {/* Sulawesi */}
              <path d="M488,128 C516,118 558,116 572,128 C562,140 538,140 534,154 C548,160 564,174 554,188 C540,186 528,176 520,186 C518,204 510,218 498,216 C488,204 494,182 488,162 C478,150 478,136 488,128 Z" />
              {/* Maluku Islands */}
              <path d="M614,132 C628,126 638,144 630,158 C620,162 610,148 614,132 Z" />
              <path d="M636,184 C656,178 674,184 672,196 C654,200 638,196 636,184 Z" />
              {/* Papua */}
              <path d="M694,158 C716,144 748,162 778,172 C814,180 854,194 868,224 C868,248 846,258 814,254 C784,250 756,238 726,220 C702,204 686,182 694,158 Z" />
            </g>

            {/* Island Labels */}
            <g fill="#7D675E" fontSize="10" fontFamily="Cormorant Garamond" fontStyle="italic">
              <text x="96" y="182">Sumatra</text>
              <text x="364" y="156">Kalimantan</text>
              <text x="502" y="152">Sulawesi</text>
              <text x="292" y="308">Java</text>
              <text x="432" y="308">Bali</text>
              <text x="760" y="256">Papua</text>
            </g>

            {/* Interactive Regional Pins */}
            {visibleRegions.map((reg) => {
              const isSelected = reg.id === activeRegion.id;
              return (
                <g
                  key={reg.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedRegionId(reg.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${reg.name} batik region`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedRegionId(reg.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={reg.mapX}
                      cy={reg.mapY}
                      r="14"
                      fill="#9E5D68"
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={reg.mapX}
                    cy={reg.mapY}
                    r={isSelected ? '6.5' : '4.8'}
                    fill={isSelected ? '#9E5D68' : '#2A1D19'}
                    stroke="#FBF8F3"
                    strokeWidth="1.6"
                  />
                  {isSelected && (
                    <text
                      x={reg.mapX}
                      y={reg.mapY - 12}
                      textAnchor="middle"
                      fill="#2A1D19"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans"
                    >
                      {reg.name}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible Quick Region Selector Strip */}
        <div className="border-t border-[#DFD2C0] bg-[#EFE5D8]/70 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-2 inline-flex items-center gap-1 text-xs font-medium text-[#6E5A54]">
              <Compass className="h-3.5 w-3.5 text-[#9E5D68]" aria-hidden="true" />
              <span>Regions:</span>
            </span>
            {visibleRegions.map((reg) => (
              <button
                key={reg.id}
                type="button"
                onClick={() => setSelectedRegionId(reg.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  reg.id === activeRegion.id
                    ? 'bg-[#2A1D19] text-[#FBF8F3]'
                    : 'bg-[#FBF8F3]/80 text-[#6E5A54] hover:bg-[#FBF8F3] hover:text-[#2A1D19]'
                }`}
              >
                {reg.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Region Detail Panel */}
      <div className="mt-8 grid gap-8 rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            {activeRegion.province.toUpperCase()} · {activeRegion.styleCategory.toUpperCase()}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19]">
            {activeRegion.name}
          </h3>
          <p className="mt-1 font-serif text-lg italic text-[#6E5A54]">
            {activeRegion.headline}
          </p>

          {/* Signature Palette Strip */}
          <div className="mt-5 flex items-center gap-3">
            <span className="text-xs font-medium text-[#6E5A54]">Regional Palette:</span>
            <div className="flex items-center gap-2">
              {activeRegion.signaturePalette.map((hex) => (
                <span
                  key={hex}
                  className="h-6 w-6 rounded-full border border-[#2A1D19]/15"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#4F3A33]">
            <div>
              <h4 className="font-serif text-base font-semibold text-[#2A1D19]">
                Cultural Background
              </h4>
              <p className="mt-1">{activeRegion.culturalBackground}</p>
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-[#2A1D19]">
                Traditional Dye &amp; Wax Techniques
              </h4>
              <p className="mt-1">{activeRegion.traditionalTechniques}</p>
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-[#2A1D19]">
                Local Craftsmanship
              </h4>
              <p className="mt-1">{activeRegion.localCraftsmanship}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-[#E6DACB] pt-4 text-xs text-[#6E5A54]">
            <MapPin className="h-3.5 w-3.5 text-[#9E5D68]" aria-hidden="true" />
            <span>
              Notable Craft Enclave:{' '}
              <strong className="text-[#2A1D19]">{activeRegion.featuredWorkshop}</strong>
            </span>
          </div>
        </div>

        {/* Regional Iconic Motifs */}
        <div className="lg:col-span-6">
          <h4 className="font-serif text-xl font-semibold text-[#2A1D19]">
            Iconic Motifs of {activeRegion.name}
          </h4>
          <p className="mt-1 text-xs text-[#6E5A54]">
            Click any specimen below to open its full archival dossier
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {regionalMotifs.map((motif) => (
              <button
                key={motif.id}
                type="button"
                onClick={() => onSelectMotif(motif.id)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-[#DFD2C0] bg-[#F5EFE6]/60 text-left transition-colors hover:border-[#9E5D68]"
              >
                <MotifVisualFrame motif={motif} />
                <div className="p-4">
                  <p className="text-[11px] text-[#6E5A54]">
                    {motif.patternFamily} · {motif.primaryTechnique}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#2A1D19] group-hover:text-[#9E5D68]">
                    {motif.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4F3A33]">
                    {motif.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
