import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Compass, Search, X } from 'lucide-react';
import { ActiveSection, ArchipelagoRegion, BatikMotif } from '../types/batik';

interface SearchDrawerModalProps {
  isOpen: boolean;
  motifs: BatikMotif[];
  regions: ArchipelagoRegion[];
  savedIds: string[];
  onClose: () => void;
  onSelectMotif: (id: string) => void;
  onNavigate: (section: ActiveSection) => void;
}

export const SearchDrawerModal: React.FC<SearchDrawerModalProps> = ({
  isOpen,
  motifs,
  regions,
  savedIds,
  onClose,
  onSelectMotif,
  onNavigate
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const motifMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return motifs.slice(0, 6);
    return motifs.filter((m) =>
      [
        m.name,
        m.subtitle,
        m.regionLabel,
        m.originCity,
        m.patternFamily,
        m.primaryTechnique,
        m.culturalMeaning,
        ...m.symbolism,
        ...m.colors.map((c) => c.name)
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [motifs, searchTerm]);

  const regionMatches = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    return regions.filter((r) =>
      `${r.name} ${r.province} ${r.island} ${r.headline}`.toLowerCase().includes(q)
    );
  }, [regions, searchTerm]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#2A1D19]/45 px-4 pt-16 backdrop-blur-xs sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Pusaka Batik Archive"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DFD2C0] bg-[#FBF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E2D6C5] px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-[#9E5D68]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by motif, region, symbolism, natural dye color, or technique..."
            className="w-full bg-transparent text-sm text-[#2A1D19] placeholder:text-[#8E7A73] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="cursor-pointer rounded-md p-1.5 text-[#6E5A54] hover:bg-[#EFE5D8] hover:text-[#2A1D19]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5">
          {/* Quick Saved Collection Jump */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E4D8C8] bg-[#F5EFE6] px-4 py-3">
            <div className="flex items-center gap-2 text-xs text-[#4F3A33]">
              <Bookmark className="h-3.5 w-3.5 text-[#9E5D68]" aria-hidden="true" />
              <span>
                You have{' '}
                <strong className="tabular-nums text-[#2A1D19]">{savedIds.length}</strong>{' '}
                bookmarked motifs in your personal collection
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('saved');
                onClose();
              }}
              className="cursor-pointer text-xs font-medium text-[#9E5D68] hover:text-[#2A1D19]"
            >
              Open Saved →
            </button>
          </div>

          {regionMatches.length > 0 && (
            <div className="mb-5">
              <p className="mb-2 text-xs font-medium tracking-wider text-[#6E5A54]">
                MATCHING ARCHIPELAGO REGIONS
              </p>
              <div className="space-y-1.5">
                {regionMatches.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => {
                      onNavigate('map');
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#ECE2D4] bg-[#FBF8F3] px-3.5 py-2.5 text-left text-sm hover:border-[#9E5D68]"
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-[#2A1D19]">
                      <Compass className="h-3.5 w-3.5 text-[#9E5D68]" />
                      {reg.name} ({reg.province})
                    </span>
                    <span className="text-xs text-[#6E5A54]">View on Map →</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="mb-2 text-xs font-medium tracking-wider text-[#6E5A54]">
              {searchTerm.trim()
                ? `MOTIF ARCHIVE MATCHES (${motifMatches.length})`
                : 'FEATURED MOTIFS'}
            </p>

            {motifMatches.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#6E5A54]">
                No motifs matched “{searchTerm}”. Try “Parang”, “Cirebon”, “wedding”, or
                “sogan”.
              </p>
            ) : (
              <div className="divide-y divide-[#ECE2D4]">
                {motifMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onSelectMotif(m.id);
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-[#F5EFE6]/60"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-[#2A1D19]">
                        {m.name}
                      </p>
                      <p className="text-xs text-[#6E5A54]">
                        {m.regionLabel} · {m.patternFamily} · {m.primaryTechnique}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#9E5D68]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
