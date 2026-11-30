import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { ActiveSection } from '../types/batik';
import { buildCleanUrl } from '../utils/router';

interface NavbarProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  onOpenSearch: () => void;
  savedCount: number;
}

const PRIMARY_LINKS: { id: ActiveSection; label: string }[] = [
  { id: 'home', label: 'Discover' },
  { id: 'encyclopedia', label: 'Encyclopedia' },
  { id: 'map', label: 'Archipelago' },
  { id: 'history-heritage', label: 'Heritage' },
  { id: 'journal', label: 'Journal' }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  savedCount
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, id: ActiveSection) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8CBB8]/80 bg-[#FBF8F3]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={buildCleanUrl('home')}
          onClick={(e) => handleNav(e, 'home')}
          className="font-serif text-2xl font-semibold tracking-tight text-[#2A1D19] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Pusaka Batik
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {PRIMARY_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={buildCleanUrl(link.id)}
                onClick={(e) => handleNav(e, link.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#2A1D19]'
                    : 'text-[#6E5A54] hover:text-[#2A1D19]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#9E5D68] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2A1D19] px-4 py-2 text-xs font-medium text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors hover:bg-[#4F3A33]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search Archive</span>
            {savedCount > 0 && (
              <span className="tabular-nums text-[#EED1D6]">· {savedCount}</span>
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D8CBB8] text-[#2A1D19] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D8CBB8] bg-[#FBF8F3] px-5 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'home' as ActiveSection, label: 'Home' },
              { id: 'encyclopedia' as ActiveSection, label: 'Encyclopedia' },
              { id: 'map' as ActiveSection, label: 'Indonesia Map' },
              { id: 'recognition' as ActiveSection, label: 'Visual Recognition' },
              { id: 'compare' as ActiveSection, label: 'Compare Motifs' },
              { id: 'craft-colors' as ActiveSection, label: 'Craft & Colors' },
              { id: 'history-heritage' as ActiveSection, label: 'History & UNESCO' },
              { id: 'journal' as ActiveSection, label: 'Journal' },
              { id: 'quiz' as ActiveSection, label: 'Knowledge Quiz' },
              { id: 'saved' as ActiveSection, label: `Saved (${savedCount})` },
              { id: 'about' as ActiveSection, label: 'About Archive' }
            ].map((item) => (
              <a
                key={item.id}
                href={buildCleanUrl(item.id)}
                onClick={(e) => handleNav(e, item.id)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#EFE5D8] text-[#2A1D19]'
                    : 'text-[#6E5A54] hover:bg-[#F5EFE6]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

interface SubNavRailProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
  savedCount: number;
  compareCount: number;
}

const SUB_TABS: { id: ActiveSection; label: string }[] = [
  { id: 'home', label: 'Botanical Gallery' },
  { id: 'encyclopedia', label: 'Motif Encyclopedia' },
  { id: 'map', label: 'Indonesia Map' },
  { id: 'recognition', label: 'Pattern Recognition' },
  { id: 'compare', label: 'Compare Studio' },
  { id: 'craft-colors', label: 'Craft & Dye Colors' },
  { id: 'history-heritage', label: 'History & Heritage' },
  { id: 'journal', label: 'Editorial Journal' },
  { id: 'quiz', label: 'Knowledge Quiz' },
  { id: 'saved', label: 'Saved Collection' },
  { id: 'about', label: 'About Us' }
];

export const SubNavRail: React.FC<SubNavRailProps> = ({
  activeSection,
  onNavigate,
  savedCount,
  compareCount
}) => {
  return (
    <div className="border-b border-[#E4D8C8] bg-[#F5EFE6]/70">
      <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-5 py-2.5 sm:px-8">
        {SUB_TABS.map((tab) => {
          const isActive = activeSection === tab.id;
          let suffix = '';
          if (tab.id === 'saved' && savedCount > 0) suffix = ` (${savedCount})`;
          if (tab.id === 'compare' && compareCount > 0) suffix = ` (${compareCount})`;

          return (
            <a
              key={tab.id}
              href={buildCleanUrl(tab.id)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                  return;
                }
                e.preventDefault();
                onNavigate(tab.id);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#2A1D19] text-[#FBF8F3]'
                  : 'text-[#6E5A54] hover:bg-[#EAE0D2]/80 hover:text-[#2A1D19]'
              }`}
            >
              {tab.label}
              {suffix && <span className="tabular-nums opacity-85">{suffix}</span>}
            </a>
          );
        })}
      </div>
    </div>
  );
};
