import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Columns2,
  Eye,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { BatikMotif } from '../types/batik';
import { BatikPatternSvg } from './BatikPatternSwatch';

interface MotifDetailViewProps {
  motif: BatikMotif;
  allMotifs: BatikMotif[];
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onSelectMotif: (id: string) => void;
  onBack: () => void;
  onOpenCompare: () => void;
}

export const MotifDetailView: React.FC<MotifDetailViewProps> = ({
  motif,
  allMotifs,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onSelectMotif,
  onBack,
  onOpenCompare
}) => {
  const [viewMode, setViewMode] = useState<'photo' | 'geometry'>(
    motif.imageUrl ? 'photo' : 'geometry'
  );
  const [zoomed, setZoomed] = useState(false);
  const [imgError, setImgError] = useState(false);

  const relatedMotifs = allMotifs
    .filter(
      (m) =>
        m.id !== motif.id &&
        (m.regionId === motif.regionId || m.patternFamily === motif.patternFamily)
    )
    .slice(0, 3);

  const palette: [string, string, string] = [
    motif.colors[0]?.hex || '#3A241C',
    motif.colors.find((c) => c.hex.toLowerCase() > '#c')?.hex || '#F4ECDD',
    motif.colors[1]?.hex || '#B5727C'
  ];

  const showingPhoto = viewMode === 'photo' && Boolean(motif.imageUrl) && !imgError;

  return (
    <article className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2D6C5] pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6E5A54] transition-colors hover:text-[#2A1D19]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Archive</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleSave(motif.id)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              isSaved
                ? 'border-[#9E5D68] bg-[#F5E2E6] text-[#2A1D19]'
                : 'border-[#D5C7B6] bg-[#FBF8F3] text-[#2A1D19] hover:border-[#9E5D68]'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#9E5D68] text-[#9E5D68]' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Saved in Collection' : 'Save Motif'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(motif.id)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              isCompared
                ? 'border-[#2A1D19] bg-[#2A1D19] text-[#FBF8F3]'
                : 'border-[#D5C7B6] bg-[#FBF8F3] text-[#2A1D19] hover:border-[#2A1D19]'
            }`}
          >
            {isCompared ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isCompared ? 'Added to Compare' : 'Compare Motif'}</span>
          </button>

          {isCompared && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="cursor-pointer rounded-lg bg-[#9E5D68] px-3.5 py-2 text-xs font-medium text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#844B55]"
            >
              Open Compare Studio
            </button>
          )}
        </div>
      </div>

      {/* Main Split Exhibition Layout */}
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
        {/* Left Textile Artwork Viewer */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#EFE5D8]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              {showingPhoto ? (
                <img
                  src={motif.imageUrl}
                  alt={`${motif.name} textile specimen`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                    zoomed ? 'scale-140 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                />
              ) : (
                <div
                  onClick={() => setZoomed((z) => !z)}
                  className={`h-full w-full transition-transform duration-500 ease-out ${
                    zoomed ? 'scale-140 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                  }`}
                >
                  <BatikPatternSvg type={motif.svgPatternType} palette={palette} />
                </div>
              )}
            </div>

            {/* Viewer Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD2C0] bg-[#F5EFE6] px-4 py-3">
              <div className="flex items-center gap-1 rounded-lg bg-[#EAE0D2] p-1">
                {motif.imageUrl && !imgError && (
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      viewMode === 'photo'
                        ? 'bg-[#FBF8F3] text-[#2A1D19] shadow-xs'
                        : 'text-[#6E5A54] hover:text-[#2A1D19]'
                    }`}
                  >
                    Archival Textile
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setViewMode('geometry')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewMode === 'geometry' || !motif.imageUrl || imgError
                      ? 'bg-[#FBF8F3] text-[#2A1D19] shadow-xs'
                      : 'text-[#6E5A54] hover:text-[#2A1D19]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pattern Structure</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D5C7B6] bg-[#FBF8F3] px-3 py-1.5 text-xs font-medium text-[#2A1D19] transition-colors hover:border-[#9E5D68]"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Zoom</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Weave (1.4x)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="mt-3 font-serif text-sm italic text-[#6E5A54]">
            Fig. — {motif.name} ({motif.accessionNo}), documented regional specimen from{' '}
            {motif.originCity}, {motif.island}.
          </p>

          {/* Characteristic Botanical Colors */}
          <div className="mt-8 rounded-2xl border border-[#E2D6C5] bg-[#F5EFE6]/75 p-6">
            <h2 className="font-serif text-xl font-semibold text-[#2A1D19]">
              Characteristic Natural Dye Palette
            </h2>
            <p className="mt-1 text-xs text-[#6E5A54]">
              Traditional pigments and botanical mordants defining {motif.name}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {motif.colors.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] p-3.5"
                >
                  <div
                    className="h-10 w-full rounded-lg border border-[#2A1D19]/10"
                    style={{ backgroundColor: c.hex }}
                  />
                  <p className="mt-2.5 text-sm font-medium text-[#2A1D19]">{c.name}</p>
                  <p className="font-mono text-[11px] tabular-nums text-[#6E5A54]">
                    {c.hex}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#6E5A54]">
                    {c.botanicalSource}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Accession Dossier & Cultural Narrative */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-wider text-[#9E5D68] tabular-nums">
            {motif.accessionNo} · {motif.regionLabel}
          </p>

          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#2A1D19] sm:text-5xl">
            {motif.name}
          </h1>
          <p className="mt-2 font-serif text-xl italic text-[#6E5A54]">{motif.subtitle}</p>

          {motif.isForbiddenKeraton && (
            <p className="mt-3 text-xs font-medium text-[#9E5D68]">
              Historical Classification: Batik Larangan (Forbidden Royal Court Motif)
            </p>
          )}

          {/* Accession Metadata Definition List */}
          <dl className="mt-6 divide-y divide-[#E4D8C8] border-y border-[#E4D8C8] text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6E5A54]">Origin</dt>
              <dd className="text-right font-medium text-[#2A1D19]">
                {motif.originCity}, {motif.island}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6E5A54]">Pattern Family</dt>
              <dd className="text-right font-medium text-[#2A1D19]">{motif.patternFamily}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6E5A54]">Historical Era</dt>
              <dd className="text-right font-medium text-[#2A1D19]">{motif.era}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6E5A54]">Primary Craft</dt>
              <dd className="text-right font-medium text-[#2A1D19]">
                {motif.primaryTechnique}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#6E5A54]">Curated Collections</dt>
              <dd className="text-right font-medium text-[#2A1D19]">
                {motif.collections.join(' · ')}
              </dd>
            </div>
          </dl>

          {/* Cultural Meaning */}
          <div className="mt-7 space-y-6 text-[15px] leading-relaxed text-[#4F3A33]">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#2A1D19]">
                Cultural Meaning &amp; Philosophy
              </h2>
              <p className="mt-2">{motif.culturalMeaning}</p>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
                Core Symbolism
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm">
                {motif.symbolism.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E5D68]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
                Historical Background
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{motif.historicalBackground}</p>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
                Pattern Structure &amp; Visual Identifiers
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{motif.patternStructure}</p>
              <ul className="mt-2.5 space-y-1 text-xs text-[#6E5A54]">
                {motif.visualMarkers.map((marker) => (
                  <li key={marker}>• {marker}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
                Traditional Uses
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{motif.traditionalUses}</p>
            </div>

            <div className="rounded-xl border border-[#DFD2C0] bg-[#F5E2E6]/35 p-5">
              <h3 className="font-serif text-lg font-semibold text-[#2A1D19]">
                Archival Notes &amp; Interesting Facts
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#4F3A33]">
                {motif.interestingFacts.map((fact) => (
                  <li key={fact} className="leading-relaxed">
                    — {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Motifs */}
      {relatedMotifs.length > 0 && (
        <section className="mt-14 border-t border-[#E2D6C5] pt-10">
          <h2 className="font-serif text-2xl font-semibold text-[#2A1D19]">
            Related Motifs in Lineage &amp; Region
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {relatedMotifs.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectMotif(rel.id)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-[#DFD2C0] bg-[#FBF8F3] text-left transition-colors hover:border-[#9E5D68]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE5D8]">
                  {rel.imageUrl ? (
                    <img
                      src={rel.imageUrl}
                      alt={rel.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <BatikPatternSvg
                      type={rel.svgPatternType}
                      palette={[
                        rel.colors[0]?.hex || '#3A241C',
                        rel.colors.find((c) => c.hex.toLowerCase() > '#c')?.hex || '#F4ECDD',
                        rel.colors[1]?.hex || '#B5727C'
                      ]}
                    />
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#6E5A54]">
                    {rel.regionLabel} · {rel.patternFamily}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#2A1D19]">
                    {rel.name}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
