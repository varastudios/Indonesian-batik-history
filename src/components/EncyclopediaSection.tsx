import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  Columns2,
  Grid2x2,
  List,
  RotateCcw,
  Search,
  X
} from 'lucide-react';
import { BatikMotif, PatternFamily } from '../types/batik';
import { MotifVisualFrame } from './BatikPatternSwatch';

interface EncyclopediaSectionProps {
  motifs: BatikMotif[];
  savedIds: string[];
  compareIds: string[];
  initialCollection?: string;
  onSelectMotif: (id: string) => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
}

const ALPHABET = ['All', 'B', 'C', 'G', 'K', 'L', 'M', 'N', 'P', 'S', 'T'];

const COLLECTIONS = [
  'All Collections',
  'Royal Keraton',
  'Coastal Pesisir',
  'Bridal & Ceremonial',
  'Botanical Garden',
  'Sacred Geometry',
  'Outer Archipelago'
];

const PATTERN_FAMILIES: ('All' | PatternFamily)[] = [
  'All',
  'Diagonal (Parang & Lereng)',
  'Geometric & Ceplok',
  'Botanical & Pesisir',
  'Maritime & Cloud',
  'Sacred Patchwork',
  'Calligraphic & Archipelago'
];

export const EncyclopediaSection: React.FC<EncyclopediaSectionProps> = ({
  motifs,
  savedIds,
  compareIds,
  initialCollection = 'All Collections',
  onSelectMotif,
  onToggleSave,
  onToggleCompare
}) => {
  const [query, setQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedFamily, setSelectedFamily] = useState<'All' | PatternFamily>('All');
  const [selectedCollection, setSelectedCollection] = useState(initialCollection);
  const [viewLayout, setViewLayout] = useState<'grid' | 'index'>('grid');

  const uniqueRegions = useMemo(() => {
    const map = new Map<string, string>();
    motifs.forEach((m) => map.set(m.regionLabel, m.regionLabel));
    return ['All', ...Array.from(map.keys()).sort()];
  }, [motifs]);

  const filteredMotifs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return motifs
      .filter((m) => {
        if (selectedLetter !== 'All' && !m.name.toUpperCase().startsWith(selectedLetter)) {
          return false;
        }
        if (selectedRegion !== 'All' && m.regionLabel !== selectedRegion) {
          return false;
        }
        if (selectedFamily !== 'All' && m.patternFamily !== selectedFamily) {
          return false;
        }
        if (
          selectedCollection !== 'All Collections' &&
          !m.collections.includes(selectedCollection)
        ) {
          return false;
        }
        if (!q) return true;
        const searchable = [
          m.name,
          m.subtitle,
          m.regionLabel,
          m.originCity,
          m.island,
          m.patternFamily,
          m.primaryTechnique,
          m.culturalMeaning,
          ...m.symbolism,
          ...m.colors.map((c) => c.name)
        ]
          .join(' ')
          .toLowerCase();
        return searchable.includes(q);
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [motifs, query, selectedLetter, selectedRegion, selectedFamily, selectedCollection]);

  const resetFilters = () => {
    setQuery('');
    setSelectedLetter('All');
    setSelectedRegion('All');
    setSelectedFamily('All');
    setSelectedCollection('All Collections');
  };

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedLetter !== 'All' ||
    selectedRegion !== 'All' ||
    selectedFamily !== 'All' ||
    selectedCollection !== 'All Collections';

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E2D6C5] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            CURATED CULTURAL ENCYCLOPEDIA
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Batik Discovery Library &amp; Motif Index
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
            Search across traditional motifs by name, regional origin, cultural symbolism,
            natural dye color, or wax-resist pattern family.
          </p>
        </div>

        {/* Layout Toggle */}
        <div className="flex items-center gap-1 self-start rounded-lg bg-[#EFE5D8] p-1">
          <button
            type="button"
            onClick={() => setViewLayout('grid')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              viewLayout === 'grid'
                ? 'bg-[#FBF8F3] text-[#2A1D19] shadow-xs'
                : 'text-[#6E5A54] hover:text-[#2A1D19]'
            }`}
          >
            <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Gallery</span>
          </button>
          <button
            type="button"
            onClick={() => setViewLayout('index')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              viewLayout === 'index'
                ? 'bg-[#FBF8F3] text-[#2A1D19] shadow-xs'
                : 'text-[#6E5A54] hover:text-[#2A1D19]'
            }`}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            <span>A–Z Ledger</span>
          </button>
        </div>
      </div>

      {/* Search & Multi-Facet Filters */}
      <div className="mt-7 space-y-5 rounded-2xl border border-[#E2D6C5] bg-[#F5EFE6]/70 p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          {/* Search Bar */}
          <div className="relative md:col-span-6">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5A54]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search motif, region, symbolism, color (e.g. sogan, wedding, Cirebon)..."
              aria-label="Search batik motifs"
              className="w-full rounded-lg border border-[#D5C7B6] bg-[#FBF8F3] py-2.5 pl-10 pr-9 text-sm text-[#2A1D19] placeholder:text-[#8E7A73] focus:border-[#9E5D68] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#6E5A54] hover:text-[#2A1D19]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Region Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              aria-label="Filter by regional origin"
              className="w-full cursor-pointer rounded-lg border border-[#D5C7B6] bg-[#FBF8F3] px-3 py-2.5 text-sm text-[#2A1D19] focus:border-[#9E5D68] focus:outline-none"
            >
              {uniqueRegions.map((reg) => (
                <option key={reg} value={reg}>
                  {reg === 'All' ? 'All Indonesian Regions' : reg}
                </option>
              ))}
            </select>
          </div>

          {/* Pattern Family Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedFamily}
              onChange={(e) => setSelectedFamily(e.target.value as 'All' | PatternFamily)}
              aria-label="Filter by pattern family"
              className="w-full cursor-pointer rounded-lg border border-[#D5C7B6] bg-[#FBF8F3] px-3 py-2.5 text-sm text-[#2A1D19] focus:border-[#9E5D68] focus:outline-none"
            >
              {PATTERN_FAMILIES.map((fam) => (
                <option key={fam} value={fam}>
                  {fam === 'All' ? 'All Pattern Families' : fam}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Curated Collections Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#6E5A54]">Collections:</span>
          {COLLECTIONS.map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => setSelectedCollection(col)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedCollection === col
                  ? 'bg-[#2A1D19] text-[#FBF8F3]'
                  : 'bg-[#FBF8F3] text-[#6E5A54] hover:bg-[#EAE0D2] hover:text-[#2A1D19]'
              }`}
            >
              {col}
            </button>
          ))}
        </div>

        {/* Alphabetical Index Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E0D3C2] pt-4">
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-2 text-xs font-medium text-[#6E5A54]">A–Z Index:</span>
            {ALPHABET.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`cursor-pointer rounded px-2 py-1 text-xs font-medium transition-colors ${
                  selectedLetter === letter
                    ? 'bg-[#9E5D68] text-[#FBF8F3]'
                    : 'text-[#6E5A54] hover:bg-[#EAE0D2] hover:text-[#2A1D19]'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#6E5A54]">
            <span className="tabular-nums">
              Showing <strong className="text-[#2A1D19]">{filteredMotifs.length}</strong> of{' '}
              {motifs.length} entries
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#9E5D68] hover:text-[#2A1D19]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Display */}
      {filteredMotifs.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/60 px-6 py-14 text-center">
          <p className="font-serif text-2xl font-medium text-[#2A1D19]">
            No matching batik entries found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6E5A54]">
            Try broadening your regional, alphabetical, or keyword filters to explore the full
            Indonesian batik archive.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-4 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#4F3A33]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Show All Motifs</span>
          </button>
        </div>
      ) : viewLayout === 'grid' ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMotifs.map((motif) => {
            const isSaved = savedIds.includes(motif.id);
            const isCompared = compareIds.includes(motif.id);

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
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6E5A54]">
                    <span>
                      {motif.regionLabel} · {motif.primaryTechnique}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">
                      {motif.accessionNo}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMotif(motif.id)}
                    className="mt-2 cursor-pointer text-left"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-[#2A1D19] transition-colors group-hover:text-[#9E5D68]">
                      {motif.name}
                    </h3>
                    <p className="mt-0.5 font-serif text-sm italic text-[#6E5A54]">
                      {motif.subtitle}
                    </p>
                  </button>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#4F3A33]">
                    {motif.culturalMeaning}
                  </p>

                  {/* Color Swatch Dots + Actions */}
                  <div className="mt-auto flex items-center justify-between border-t border-[#ECE2D4] pt-4">
                    <div className="flex items-center gap-1.5" aria-label="Traditional colors">
                      {motif.colors.map((c) => (
                        <span
                          key={c.name}
                          title={`${c.name} (${c.botanicalSource})`}
                          className="h-4 w-4 rounded-full border border-[#2A1D19]/15"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(motif.id)}
                        title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          isCompared
                            ? 'border-[#2A1D19] bg-[#2A1D19] text-[#FBF8F3]'
                            : 'border-[#DFD2C0] text-[#6E5A54] hover:border-[#2A1D19] hover:text-[#2A1D19]'
                        }`}
                      >
                        {isCompared ? (
                          <Check className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Columns2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{isCompared ? 'Comparing' : 'Compare'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSave(motif.id)}
                        aria-label={isSaved ? `Remove ${motif.name} from saved` : `Save ${motif.name}`}
                        className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                          isSaved
                            ? 'border-[#9E5D68] bg-[#F5E2E6] text-[#9E5D68]'
                            : 'border-[#DFD2C0] text-[#6E5A54] hover:border-[#9E5D68] hover:text-[#9E5D68]'
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#9E5D68]' : ''}`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Alphabetical Archival Ledger Table */
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3]">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2D6C5] bg-[#F5EFE6] text-xs font-medium text-[#6E5A54]">
                <th className="px-5 py-3.5">Accession</th>
                <th className="px-5 py-3.5">Motif Name</th>
                <th className="px-5 py-3.5">Regional Origin</th>
                <th className="px-5 py-3.5">Pattern Family</th>
                <th className="px-5 py-3.5">Primary Meaning</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE2D4]">
              {filteredMotifs.map((motif) => {
                const isSaved = savedIds.includes(motif.id);
                return (
                  <tr
                    key={motif.id}
                    className="transition-colors hover:bg-[#F5EFE6]/60"
                  >
                    <td className="px-5 py-4 font-mono text-xs tabular-nums text-[#6E5A54]">
                      {motif.accessionNo}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => onSelectMotif(motif.id)}
                        className="cursor-pointer text-left font-serif text-lg font-semibold text-[#2A1D19] hover:text-[#9E5D68]"
                      >
                        {motif.name}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-[#4F3A33]">{motif.regionLabel}</td>
                    <td className="px-5 py-4 text-[#6E5A54]">{motif.patternFamily}</td>
                    <td className="max-w-xs truncate px-5 py-4 text-[#6E5A54]">
                      {motif.symbolism[0]}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectMotif(motif.id)}
                          className="cursor-pointer rounded-md border border-[#D5C7B6] px-2.5 py-1 text-xs font-medium text-[#2A1D19] hover:border-[#9E5D68]"
                        >
                          Inspect
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(motif.id)}
                          aria-label={`Save ${motif.name}`}
                          className="cursor-pointer p-1.5 text-[#6E5A54] hover:text-[#9E5D68]"
                        >
                          <Bookmark
                            className={`h-4 w-4 ${
                              isSaved ? 'fill-[#9E5D68] text-[#9E5D68]' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
