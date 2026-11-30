import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { BatikMotif } from '../types/batik';
import { MotifVisualFrame } from './BatikPatternSwatch';

interface CompareStudioSectionProps {
  motifs: BatikMotif[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onSetCompareIds: (ids: string[]) => void;
  onSelectMotif: (id: string) => void;
}

export const CompareStudioSection: React.FC<CompareStudioSectionProps> = ({
  motifs,
  compareIds,
  onToggleCompare,
  onSetCompareIds,
  onSelectMotif
}) => {
  const selectedMotifs = compareIds
    .map((id) => motifs.find((m) => m.id === id))
    .filter((m): m is BatikMotif => Boolean(m));

  const availableToAdd = motifs.filter((m) => !compareIds.includes(m.id));

  const handleAddMotif = (id: string) => {
    if (!id) return;
    if (compareIds.length < 3) {
      onSetCompareIds([...compareIds, id]);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#E2D6C5] pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#9E5D68]">
            CURATORIAL ANALYSIS MATRIX
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#2A1D19] sm:text-4xl">
            Side-by-Side Batik Comparison Studio
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6E5A54]">
            Place up to three motifs side by side to examine how regional origins, symbolic
            philosophy, natural dyes, and pattern structures contrast across Indonesia.
          </p>
        </div>

        {compareIds.length < 3 && availableToAdd.length > 0 && (
          <div className="flex items-center gap-2">
            <label htmlFor="add-compare-select" className="sr-only">
              Add motif to comparison
            </label>
            <select
              id="add-compare-select"
              defaultValue=""
              onChange={(e) => {
                handleAddMotif(e.target.value);
                e.target.value = '';
              }}
              className="cursor-pointer rounded-lg border border-[#D5C7B6] bg-[#FBF8F3] px-3.5 py-2 text-sm text-[#2A1D19] focus:border-[#9E5D68] focus:outline-none"
            >
              <option value="" disabled>
                + Add motif to compare ({compareIds.length}/3)
              </option>
              {availableToAdd.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.regionLabel})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Preset Quick Comparisons */}
      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-medium text-[#6E5A54]">Curated Pairings:</span>
        <button
          type="button"
          onClick={() => onSetCompareIds(['parang-rusak', 'mega-mendung', 'pekalongan-buketan'])}
          className="cursor-pointer rounded-md border border-[#DFD2C0] bg-[#F5EFE6] px-3 py-1.5 font-medium text-[#2A1D19] hover:border-[#9E5D68]"
        >
          Court vs. Pesisir (Parang · Mega Mendung · Buketan)
        </button>
        <button
          type="button"
          onClick={() => onSetCompareIds(['truntum', 'sidomukti', 'sidoasih'])}
          className="cursor-pointer rounded-md border border-[#DFD2C0] bg-[#F5EFE6] px-3 py-1.5 font-medium text-[#2A1D19] hover:border-[#9E5D68]"
        >
          Bridal Heritage (Truntum · Sidomukti · Sidoasih)
        </button>
        <button
          type="button"
          onClick={() => onSetCompareIds(['besurek', 'cendrawasih'])}
          className="cursor-pointer rounded-md border border-[#DFD2C0] bg-[#F5EFE6] px-3 py-1.5 font-medium text-[#2A1D19] hover:border-[#9E5D68]"
        >
          Sumatra vs. Papua (Besurek · Cendrawasih)
        </button>
      </div>

      {selectedMotifs.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#DFD2C0] bg-[#F5EFE6]/70 px-6 py-14 text-center">
          <p className="font-serif text-2xl font-medium text-[#2A1D19]">
            No motifs selected for comparison
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6E5A54]">
            Choose a curated pairing above or select motifs from the Encyclopedia to examine
            their craftsmanship and symbolism side by side.
          </p>
          <button
            type="button"
            onClick={() => onSetCompareIds(['parang-rusak', 'kawung'])}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-4 py-2 text-xs font-medium text-[#FBF8F3] hover:bg-[#4F3A33]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Load Parang Rusak vs. Kawung</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3]">
          <table className="w-full min-w-[740px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2D6C5] bg-[#F5EFE6]/75 align-top">
                <th className="w-44 p-5 text-xs font-medium uppercase tracking-wider text-[#6E5A54]">
                  Attribute
                </th>
                {selectedMotifs.map((motif) => (
                  <th key={motif.id} className="p-5 font-normal">
                    <div className="group overflow-hidden rounded-xl border border-[#DFD2C0] bg-[#FBF8F3]">
                      <button
                        type="button"
                        onClick={() => onSelectMotif(motif.id)}
                        className="w-full cursor-pointer text-left"
                      >
                        <MotifVisualFrame motif={motif} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectMotif(motif.id)}
                          className="cursor-pointer text-left font-serif text-2xl font-semibold text-[#2A1D19] hover:text-[#9E5D68]"
                        >
                          {motif.name}
                        </button>
                        <p className="text-xs text-[#6E5A54]">{motif.regionLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(motif.id)}
                        aria-label={`Remove ${motif.name} from comparison`}
                        className="cursor-pointer rounded-md p-1.5 text-[#6E5A54] hover:bg-[#EFE5D8] hover:text-[#9E5D68]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE2D4] align-top">
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Origin &amp; Island</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5 text-[#2A1D19]">
                    {m.originCity}, {m.island}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Pattern Family</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5 text-[#2A1D19]">
                    {m.patternFamily}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Historical Era</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5 text-[#4F3A33]">
                    {m.era}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Natural Dye Palette</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5">
                    <div className="space-y-2">
                      {m.colors.map((c) => (
                        <div key={c.name} className="flex items-center gap-2">
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-[#2A1D19]/15"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span className="text-xs text-[#2A1D19]">{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Cultural Meaning</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5 leading-relaxed text-[#4F3A33]">
                    {m.culturalMeaning}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Pattern Structure</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5 leading-relaxed text-[#4F3A33]">
                    {m.patternStructure}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-5 font-medium text-[#6E5A54]">Traditional Uses</td>
                {selectedMotifs.map((m) => (
                  <td key={m.id} className="p-5 leading-relaxed text-[#4F3A33]">
                    {m.traditionalUses}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
