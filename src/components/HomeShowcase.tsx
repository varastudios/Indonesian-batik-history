import React from 'react';
import {
  ArrowRight,
  Bookmark,
  Columns2,
  Compass,
  Eye,
  GraduationCap,
  Palette
} from 'lucide-react';
import { ActiveSection, BatikMotif } from '../types/batik';
import { MotifVisualFrame } from './BatikPatternSwatch';
import { ScrollRootsDivider } from './BotanicalAtmosphere';

interface HomeShowcaseProps {
  motifs: BatikMotif[];
  savedIds: string[];
  onSelectMotif: (id: string) => void;
  onToggleSave: (id: string) => void;
  onNavigate: (section: ActiveSection, collectionFilter?: string) => void;
}

const FEATURED_COLLECTIONS = [
  {
    name: 'Royal Keraton',
    subtitle: 'Yogyakarta & Surakarta Palaces',
    description:
      'Regulated court geometry—Parang, Kawung, and Truntum—bathed in meditative sogan brown and ivory.'
  },
  {
    name: 'Coastal Pesisir',
    subtitle: 'Pekalongan, Cirebon, Lasem & Madura',
    description:
      'Sunlit maritime florals, seven-layered clouds, and dusty-rose mengkudu dyes born of port exchange.'
  },
  {
    name: 'Bridal & Ceremonial',
    subtitle: 'Woven Blessings for Life Passages',
    description:
      'Sidomukti, Sidoasih, and Ceplok Grompol worn to invoke harmony, affection, and enduring grace.'
  },
  {
    name: 'Outer Archipelago',
    subtitle: 'Sumatra, Bali, Kalimantan & Papua',
    description:
      'Calligraphic Besurek, protective Gringsing scales, and Cendrawasih plumes beyond Java.'
  }
];

export const HomeShowcase: React.FC<HomeShowcaseProps> = ({
  motifs,
  savedIds,
  onSelectMotif,
  onToggleSave,
  onNavigate
}) => {
  const signatureIds = [
    'parang-rusak',
    'mega-mendung',
    'kawung',
    'pekalongan-buketan',
    'truntum',
    'cendrawasih'
  ];
  const featuredMotifs = signatureIds
    .map((id) => motifs.find((m) => m.id === id))
    .filter((m): m is BatikMotif => Boolean(m));

  return (
    <div className="bg-[#FBF8F3]">
      {/* Scroll-Driven Growing Botanical Roots Transition */}
      <ScrollRootsDivider label="Rooted in Nusantara Soil · Living Botanical Heritage" />

      {/* Chapter 1: Featured Iconic Specimens */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2D6C5] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
              CURATED ARCHIVAL SPECIMENS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
              Signature Motifs of Indonesia
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('encyclopedia')}
            className="inline-flex cursor-pointer items-center gap-2 self-start text-sm font-medium text-[#9E5D68] transition-colors hover:text-[#2A1D19]"
          >
            <span>Browse All 18 Motifs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredMotifs.map((motif) => {
            const isSaved = savedIds.includes(motif.id);
            return (
              <div
                key={motif.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] transition-colors hover:border-[#B5727C]"
              >
                <button
                  type="button"
                  onClick={() => onSelectMotif(motif.id)}
                  className="cursor-pointer text-left"
                >
                  <MotifVisualFrame motif={motif} />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs text-[#6E5A54]">
                    <span>
                      {motif.regionLabel} · {motif.era.split(' (')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(motif.id)}
                      aria-label={isSaved ? `Remove ${motif.name} from saved` : `Save ${motif.name}`}
                      className="cursor-pointer p-1 text-[#6E5A54] hover:text-[#9E5D68]"
                    >
                      <Bookmark
                        className={`h-4 w-4 ${
                          isSaved ? 'fill-[#9E5D68] text-[#9E5D68]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMotif(motif.id)}
                    className="mt-1.5 cursor-pointer text-left"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-[#2A1D19] transition-colors group-hover:text-[#9E5D68]">
                      {motif.name}
                    </h3>
                    <p className="font-serif text-sm italic text-[#6E5A54]">
                      {motif.subtitle}
                    </p>
                  </button>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#4F3A33]">
                    {motif.culturalMeaning}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-[#ECE2D4] pt-4">
                    <div className="flex items-center gap-1.5">
                      {motif.colors.map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className="h-3.5 w-3.5 rounded-full border border-[#2A1D19]/15"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectMotif(motif.id)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#2A1D19] hover:text-[#9E5D68]"
                    >
                      <span>Examine Dossier</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ScrollRootsDivider label="Across Islands, Palaces & Coastal Ports" />

      {/* Chapter 2: Curated Regional & Thematic Collections */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            THEMATIC MOTIF COLLECTIONS
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Enter by Tradition &amp; Cultural Lineage
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_COLLECTIONS.map((col, idx) => (
            <button
              key={col.name}
              type="button"
              onClick={() => onNavigate('encyclopedia', col.name)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/70 p-6 text-left transition-colors hover:border-[#9E5D68] hover:bg-[#F5E2E6]/35"
            >
              <div>
                <p className="font-mono text-xs tabular-nums text-[#9E5D68]">
                  0{idx + 1} · COLLECTION
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2A1D19]">
                  {col.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#A67E46]">
                  {col.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4F3A33]">
                  {col.description}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#2A1D19] group-hover:text-[#9E5D68]">
                <span>Open Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Chapter 3: Interactive Discovery Studios Grid */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8">
        <div className="rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/75 p-7 sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
              INTERACTIVE CULTURAL STUDIOS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19]">
              Tools for Visual Discovery &amp; Study
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="cursor-pointer rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5 text-left transition-colors hover:border-[#9E5D68]"
            >
              <Compass className="h-5 w-5 text-[#9E5D68]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#2A1D19]">
                Indonesia Map
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E5A54]">
                Explore 14 batik centers from Aceh &amp; Sumatra to Solo, Cirebon, Madura,
                and Papua.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('recognition')}
              className="cursor-pointer rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5 text-left transition-colors hover:border-[#9E5D68]"
            >
              <Eye className="h-5 w-5 text-[#9E5D68]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#2A1D19]">
                Pattern Recognition
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E5A54]">
                Distinguish Parang vs. Lereng, Sekar Jagad vs. Tambal, and microscopic{' '}
                <em>isen-isen</em>.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="cursor-pointer rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5 text-left transition-colors hover:border-[#9E5D68]"
            >
              <Columns2 className="h-5 w-5 text-[#9E5D68]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#2A1D19]">
                Compare Motifs
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E5A54]">
                Place up to three motifs side by side to contrast geometry, dyes, and
                symbolism.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('craft-colors')}
              className="cursor-pointer rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-5 text-left transition-colors hover:border-[#9E5D68]"
            >
              <Palette className="h-5 w-5 text-[#9E5D68]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#2A1D19]">
                Craft &amp; Dye Colors
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E5A54]">
                Learn Tulis vs. Cap vs. Printing and decode natural sogan, indigo, and
                mengkudu dyes.
              </p>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2D6C5] pt-5">
            <div className="flex items-center gap-2 text-xs text-[#4F3A33]">
              <GraduationCap className="h-4 w-4 text-[#9E5D68]" aria-hidden="true" />
              <span>
                Ready to test your eye? Try our 8-question Batik Knowledge Challenge.
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#2A1D19] px-4 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#4F3A33]"
            >
              <span>Start Knowledge Quiz</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
