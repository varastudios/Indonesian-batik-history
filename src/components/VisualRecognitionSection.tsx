import React, { useState } from 'react';
import { Eye, Layers, Sparkles } from 'lucide-react';
import { BatikMotif } from '../types/batik';
import { BatikPatternSvg } from './BatikPatternSwatch';

interface VisualRecognitionSectionProps {
  motifs: BatikMotif[];
  onSelectMotif: (id: string) => void;
}

interface RecognitionPair {
  id: string;
  title: string;
  subtitle: string;
  leftId: string;
  rightId: string;
  keyDifference: string;
  leftCues: string[];
  rightCues: string[];
}

const RECOGNITION_PAIRS: RecognitionPair[] = [
  {
    id: 'parang-vs-lereng',
    title: 'Parang Rusak vs. Lereng Garutan',
    subtitle: 'Distinguishing royal court wave-blades from Priangan mountain slopes',
    leftId: 'parang-rusak',
    rightId: 'lereng-garut',
    keyDifference:
      'Both run along a 45° diagonal, but Parang features unbroken S-curved blade hooks separated by diamond mlinjon beads, while Lereng uses smooth, unhooked floral or linear bands on airy gumading cream.',
    leftCues: [
      'Hooked interlocking S-waves (mata parang)',
      'Strict diamond mlinjon dividers',
      'Deep sogan & ivory contrast (Keraton)'
    ],
    rightCues: [
      'Unhooked gentle diagonal ribbons',
      'Warm ivory "gumading" ground',
      'Playful floral & leaf accents (Priangan)'
    ]
  },
  {
    id: 'sekar-vs-tambal',
    title: 'Sekar Jagad vs. Tambal',
    subtitle: 'Reading curved archipelago cells versus triangular healing patchwork',
    leftId: 'sekar-jagad',
    rightId: 'tambal',
    keyDifference:
      'Both combine dozens of miniature batik motifs in a single cloth. Sekar Jagad encloses patterns inside organic, rounded map-like cells; Tambal aligns patterns inside sharp triangular patchwork seams.',
    leftCues: [
      'Rounded, undulating island compartments',
      'Symbolizes beauty in global diversity',
      'Softer curvilinear rhythm'
    ],
    rightCues: [
      'Crisp geometric triangular tiles',
      'Symbolizes spiritual healing & mending',
      'Sharp alternating light/dark diagonals'
    ]
  },
  {
    id: 'kawung-vs-nitik',
    title: 'Kawung vs. Nitik',
    subtitle: 'Intersecting palm ellipses versus woven square-dot grids',
    leftId: 'kawung',
    rightId: 'nitik',
    keyDifference:
      'Kawung uses smooth continuous elliptical palm lobes filled with fine dots. Nitik builds its star flowers entirely out of tiny individual square dots (titik) mimicking woven silk threads.',
    leftCues: [
      'Continuous oval almond petals',
      'Four-lobed sugar-palm geometry',
      'Clear sweeping wax outlines'
    ],
    rightCues: [
      'Pixel-like matrix of square dots',
      'No continuous contour lines',
      'Inspired by Gujarati Patola silk weaves'
    ]
  },
  {
    id: 'sidomukti-vs-sidoasih',
    title: 'Sidomukti vs. Sidoasih',
    subtitle: 'Bridal twin motifs of noble prosperity and enduring affection',
    leftId: 'sidomukti',
    rightId: 'sidoasih',
    keyDifference:
      'Both share Solo’s golden sogan diamond lattice. Sidomukti emphasizes meru mountain shrines and majestic wings for dignified prosperity; Sidoasih softens the grid with intertwining tendrils and blossoms for love.',
    leftCues: [
      'Architectural meru thrones & wings',
      'Warm golden sogan emphasis',
      'Worn during primary wedding vows'
    ],
    rightCues: [
      'Flowing botanical tendrils (lung-lungan)',
      'Delicate floral rosettes inside cells',
      'Worn for affectionate wedding harmony'
    ]
  }
];

const ISEN_ISEN_ELEMENTS = [
  {
    name: 'Cecek',
    meaning: 'Single or clustered rice-grain stippled dots',
    role: 'Fills inside petals (Kawung) or creates starry background luminosity without overpowering the primary outline.'
  },
  {
    name: 'Sawut',
    meaning: 'Fine parallel hair-like feather strokes',
    role: 'Adds directional movement to bird wings, flower petals, and coastal leaf veins.'
  },
  {
    name: 'Mlinjon',
    meaning: 'Small four-pointed diamond seed dividers',
    role: 'Separates diagonal wave bands in Parang motifs, anchoring royal structural symmetry.'
  },
  {
    name: 'Ukel',
    meaning: 'Spiraling botanical fern tendrils',
    role: 'Softens geometric lattices (Sidomukti, Sekar Jagad) with living tropical movement.'
  }
];

export const VisualRecognitionSection: React.FC<VisualRecognitionSectionProps> = ({
  motifs,
  onSelectMotif
}) => {
  const [activePairId, setActivePairId] = useState(RECOGNITION_PAIRS[0].id);
  const [showPatternOverlay, setShowPatternOverlay] = useState(true);

  const pair =
    RECOGNITION_PAIRS.find((p) => p.id === activePairId) || RECOGNITION_PAIRS[0];
  const leftMotif = motifs.find((m) => m.id === pair.leftId)!;
  const rightMotif = motifs.find((m) => m.id === pair.rightId)!;

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="border-b border-[#E2D6C5] pb-8">
        <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
          VISUAL MOTIF RECOGNITION LAB
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
          How to Read &amp; Distinguish Batik Patterns
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
          Train your eye to recognize structural geometry, diagonal vs. orthogonal grids, and
          microscopic <em>isen-isen</em> filler details across closely related Indonesian
          motifs.
        </p>
      </div>

      {/* Pair Selector Tabs */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {RECOGNITION_PAIRS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePairId(item.id)}
              className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                item.id === pair.id
                  ? 'bg-[#2A1D19] text-[#FBF8F3]'
                  : 'border border-[#DFD2C0] bg-[#FBF8F3] text-[#6E5A54] hover:border-[#9E5D68] hover:text-[#2A1D19]'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowPatternOverlay((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D5C7B6] bg-[#F5EFE6] px-3.5 py-2 text-xs font-medium text-[#2A1D19] transition-colors hover:border-[#9E5D68]"
        >
          <Layers className="h-3.5 w-3.5 text-[#9E5D68]" aria-hidden="true" />
          <span>{showPatternOverlay ? 'Viewing: Structural Geometry' : 'Viewing: Archival Photo'}</span>
        </button>
      </div>

      {/* Side-by-Side Visual Recognition Arena */}
      <div className="mt-6 rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/70 p-6 sm:p-8">
        <div className="text-center">
          <h3 className="font-serif text-2xl font-semibold text-[#2A1D19]">
            {pair.title}
          </h3>
          <p className="mt-1 text-sm text-[#6E5A54]">{pair.subtitle}</p>
        </div>

        <div className="mt-7 grid gap-8 md:grid-cols-2">
          {[
            { motif: leftMotif, cues: pair.leftCues },
            { motif: rightMotif, cues: pair.rightCues }
          ].map(({ motif, cues }) => {
            const palette: [string, string, string] = [
              motif.colors[0]?.hex || '#3A241C',
              motif.colors.find((c) => c.hex.toLowerCase() > '#c')?.hex || '#F4ECDD',
              motif.colors[1]?.hex || '#B5727C'
            ];

            return (
              <div
                key={motif.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#DFD2C0] bg-[#FBF8F3]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE5D8]">
                  {!showPatternOverlay && motif.imageUrl ? (
                    <img
                      src={motif.imageUrl}
                      alt={motif.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <BatikPatternSvg type={motif.svgPatternType} palette={palette} />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6E5A54]">{motif.regionLabel}</span>
                    <button
                      type="button"
                      onClick={() => onSelectMotif(motif.id)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#9E5D68] hover:text-[#2A1D19]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Full Dossier</span>
                    </button>
                  </div>

                  <h4 className="mt-1 font-serif text-2xl font-semibold text-[#2A1D19]">
                    {motif.name}
                  </h4>

                  <ul className="mt-3 space-y-1.5 text-sm text-[#4F3A33]">
                    {cues.map((cue) => (
                      <li key={cue} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E5D68]"
                        />
                        <span>{cue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Diagnostic Summary */}
        <div className="mt-7 rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#9E5D68]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CURATOR’S KEY DISTINCTION</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#2A1D19]">
            {pair.keyDifference}
          </p>
        </div>
      </div>

      {/* Micro-Elements: Isen-Isen Decoder */}
      <div className="mt-12">
        <h3 className="font-serif text-2xl font-semibold text-[#2A1D19]">
          Micro-Anatomy: Repeated Decorative Fillers (<em>Isen-Isen</em>)
        </h3>
        <p className="mt-1 text-sm text-[#6E5A54]">
          Every Indonesian batik motif combines its primary framework (<em>klowongan</em>)
          with intricate filler motifs drawn using ultra-fine canting spouts.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ISEN_ISEN_ELEMENTS.map((el) => (
            <div
              key={el.name}
              className="rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5"
            >
              <h4 className="font-serif text-xl font-semibold text-[#2A1D19]">
                {el.name}
              </h4>
              <p className="mt-1 text-xs font-medium text-[#9E5D68]">{el.meaning}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4F3A33]">{el.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
