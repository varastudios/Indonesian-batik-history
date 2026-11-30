import React, { useEffect, useState } from 'react';
import { ARCHIPELAGO_REGIONS } from './data/regions';
import { BATIK_MOTIFS } from './data/motifs';
import { ActiveSection } from './types/batik';
import { Navbar, SubNavRail } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeShowcase } from './components/HomeShowcase';
import { ScrollRootsDivider } from './components/BotanicalAtmosphere';
import { EncyclopediaSection } from './components/EncyclopediaSection';
import { MotifDetailView } from './components/MotifDetailView';
import { ArchipelagoMapSection } from './components/ArchipelagoMapSection';
import { VisualRecognitionSection } from './components/VisualRecognitionSection';
import { CompareStudioSection } from './components/CompareStudioSection';
import { CraftAndColorsSection } from './components/CraftAndColorsSection';
import { HistoryHeritageSection } from './components/HistoryHeritageSection';
import { AboutArchiveSection, JournalSection } from './components/JournalAndAboutSection';
import { QuizSection, SavedCollectionSection } from './components/QuizAndSavedSection';
import { SearchDrawerModal } from './components/SearchDrawerModal';
import { buildCleanUrl, getPageTitle, parseLocationRoute } from './utils/router';

const STORAGE_SAVED_KEY = 'pusaka_batik_saved_v1';

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseLocationRoute(
          window.location.pathname,
          window.location.search,
          window.location.hash
        )
      : { section: 'home' as ActiveSection, motifId: null };

  const [activeSection, setActiveSection] = useState<ActiveSection>(initialRoute.section);
  const [selectedMotifId, setSelectedMotifId] = useState<string | null>(initialRoute.motifId);
  const [collectionPreset, setCollectionPreset] = useState<string>(
    initialRoute.collection || 'All Collections'
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return ['parang-rusak', 'mega-mendung', 'pekalongan-buketan'];
  });

  const [compareIds, setCompareIds] = useState<string[]>([
    'parang-rusak',
    'mega-mendung'
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Normalize legacy hash URLs to clean paths on initial visit
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const parsed = parseLocationRoute(
        window.location.pathname,
        window.location.search,
        window.location.hash
      );
      const cleanUrl = buildCleanUrl(parsed.section, parsed.motifId, parsed.collection);
      window.history.replaceState({}, '', cleanUrl);
    }
  }, []);

  // Sync browser Back / Forward buttons via popstate
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocationRoute(
        window.location.pathname,
        window.location.search,
        window.location.hash
      );
      setActiveSection(parsed.section);
      setSelectedMotifId(parsed.motifId);
      setCollectionPreset(parsed.collection || 'All Collections');
      scrollTopSmooth();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selectedMotif = selectedMotifId
    ? BATIK_MOTIFS.find((m) => m.id === selectedMotifId) || null
    : null;

  // Update browser document title, canonical URL, OpenGraph & JSON-LD per route
  useEffect(() => {
    const title = getPageTitle(activeSection, selectedMotif?.name);
    const description = selectedMotif
      ? selectedMotif.culturalMeaning.slice(0, 155)
      : 'Explore traditional Indonesian batik motifs, regional origins across the archipelago, natural dye symbolism, and centuries of canting craftsmanship.';
    const currentUrl = window.location.origin + window.location.pathname;

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', currentUrl);

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', currentUrl);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    const jsonLdEl = document.getElementById('pusaka-jsonld');
    if (jsonLdEl) {
      const schema = selectedMotif
        ? {
            '@context': 'https://schema.org',
            '@type': 'VisualArtwork',
            name: selectedMotif.name,
            description,
            url: currentUrl,
            artform: 'Batik Textile Art',
            isPartOf: {
              '@type': 'WebSite',
              name: 'Pusaka Batik',
              url: window.location.origin
            }
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: title,
            description,
            url: currentUrl,
            isPartOf: {
              '@type': 'WebSite',
              name: 'Pusaka Batik',
              url: window.location.origin
            }
          };
      jsonLdEl.textContent = JSON.stringify(schema);
    }
  }, [activeSection, selectedMotif]);

  const handleNavigate = (section: ActiveSection, collectionFilter?: string) => {
    const nextCollection =
      collectionFilter || (section !== 'encyclopedia' ? 'All Collections' : collectionPreset);
    setSelectedMotifId(null);
    setActiveSection(section);
    setCollectionPreset(nextCollection);

    const nextUrl = buildCleanUrl(section, null, nextCollection);
    const currentUrl = window.location.pathname + window.location.search;
    if (currentUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    scrollTopSmooth();
  };

  const handleSelectMotif = (id: string) => {
    setSelectedMotifId(id);
    const nextUrl = buildCleanUrl('encyclopedia', id);
    const currentUrl = window.location.pathname + window.location.search;
    if (currentUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    scrollTopSmooth();
  };

  const handleToggleSave = (id: string) => {
    const motif = BATIK_MOTIFS.find((m) => m.id === id);
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      if (motif) {
        showToast(
          exists
            ? `Removed ${motif.name} from Saved Collection`
            : `Saved ${motif.name} to your Collection`
        );
      }
      return next;
    });
  };

  const handleToggleCompare = (id: string) => {
    const motif = BATIK_MOTIFS.find((m) => m.id === id);
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        if (motif) showToast(`Removed ${motif.name} from Compare Studio`);
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast('Compare Studio holds up to 3 motifs — replacing oldest entry');
        return [...prev.slice(1), id];
      }
      if (motif) showToast(`Added ${motif.name} to Compare Studio`);
      return [...prev, id];
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F3] text-[#2A1D19]">
      <Navbar
        activeSection={activeSection}
        onNavigate={(sec) => handleNavigate(sec)}
        onOpenSearch={() => setSearchOpen(true)}
        savedCount={savedIds.length}
      />

      <SubNavRail
        activeSection={activeSection}
        onNavigate={(sec) => handleNavigate(sec)}
        savedCount={savedIds.length}
        compareCount={compareIds.length}
      />

      <main className="flex-1">
        {selectedMotif ? (
          <MotifDetailView
            motif={selectedMotif}
            allMotifs={BATIK_MOTIFS}
            isSaved={savedIds.includes(selectedMotif.id)}
            isCompared={compareIds.includes(selectedMotif.id)}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onSelectMotif={handleSelectMotif}
            onBack={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                handleNavigate('encyclopedia');
              }
            }}
            onOpenCompare={() => handleNavigate('compare')}
          />
        ) : (
          <>
            {activeSection === 'home' && (
              <>
                <HeroSection
                  onNavigate={(sec) => handleNavigate(sec)}
                  onSelectMotifId={handleSelectMotif}
                />
                <HomeShowcase
                  motifs={BATIK_MOTIFS}
                  savedIds={savedIds}
                  onSelectMotif={handleSelectMotif}
                  onToggleSave={handleToggleSave}
                  onNavigate={handleNavigate}
                />
                <ScrollRootsDivider label="Indonesian Archipelago Map · 14 Regional Traditions" />
                <ArchipelagoMapSection
                  regions={ARCHIPELAGO_REGIONS}
                  motifs={BATIK_MOTIFS}
                  onSelectMotif={handleSelectMotif}
                />
                <ScrollRootsDivider label="Craftsmanship · Canting Tulis & Natural Botanical Dyes" />
                <CraftAndColorsSection />
                <ScrollRootsDivider label="Chronicles of Nusantara · UNESCO 2009 Heritage" />
                <HistoryHeritageSection />
                <ScrollRootsDivider label="Cultural Discourse · The Pusaka Batik Journal" />
                <JournalSection
                  motifs={BATIK_MOTIFS}
                  onSelectMotif={handleSelectMotif}
                />
                <AboutArchiveSection />
              </>
            )}

            {activeSection === 'encyclopedia' && (
              <EncyclopediaSection
                key={collectionPreset}
                motifs={BATIK_MOTIFS}
                savedIds={savedIds}
                compareIds={compareIds}
                initialCollection={collectionPreset}
                onSelectMotif={handleSelectMotif}
                onToggleSave={handleToggleSave}
                onToggleCompare={handleToggleCompare}
              />
            )}

            {activeSection === 'map' && (
              <ArchipelagoMapSection
                regions={ARCHIPELAGO_REGIONS}
                motifs={BATIK_MOTIFS}
                onSelectMotif={handleSelectMotif}
              />
            )}

            {activeSection === 'recognition' && (
              <VisualRecognitionSection
                motifs={BATIK_MOTIFS}
                onSelectMotif={handleSelectMotif}
              />
            )}

            {activeSection === 'compare' && (
              <CompareStudioSection
                motifs={BATIK_MOTIFS}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onSetCompareIds={setCompareIds}
                onSelectMotif={handleSelectMotif}
              />
            )}

            {activeSection === 'craft-colors' && <CraftAndColorsSection />}

            {activeSection === 'history-heritage' && <HistoryHeritageSection />}

            {activeSection === 'journal' && (
              <JournalSection
                motifs={BATIK_MOTIFS}
                onSelectMotif={handleSelectMotif}
              />
            )}

            {activeSection === 'quiz' && <QuizSection />}

            {activeSection === 'saved' && (
              <SavedCollectionSection
                motifs={BATIK_MOTIFS}
                savedIds={savedIds}
                onSelectMotif={handleSelectMotif}
                onToggleSave={handleToggleSave}
                onToggleCompare={handleToggleCompare}
                onExploreEncyclopedia={() => handleNavigate('encyclopedia')}
              />
            )}

            {activeSection === 'about' && <AboutArchiveSection />}
          </>
        )}
      </main>

      {/* Quiet Curatorial Footer */}
      <footer className="border-t border-[#E2D6C5] bg-[#F5EFE6]">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#2A1D19]">
                Pusaka Batik
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#6E5A54]">
                An archival Indonesian cultural encyclopedia dedicated to preserving traditional
                wax-resist motifs, regional identities, and botanical dye wisdom.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs sm:grid-cols-3 md:col-span-7">
              <div className="space-y-2">
                <p className="font-semibold text-[#2A1D19]">Explore Archive</p>
                <a
                  href={buildCleanUrl('encyclopedia')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('encyclopedia');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Motif Encyclopedia
                </a>
                <a
                  href={buildCleanUrl('map')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('map');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Archipelago Map
                </a>
                <a
                  href={buildCleanUrl('recognition')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('recognition');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Pattern Recognition
                </a>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-[#2A1D19]">Cultural Study</p>
                <a
                  href={buildCleanUrl('craft-colors')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('craft-colors');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Classification &amp; Dyes
                </a>
                <a
                  href={buildCleanUrl('history-heritage')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('history-heritage');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  History &amp; UNESCO 2009
                </a>
                <a
                  href={buildCleanUrl('journal')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('journal');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Cultural Journal
                </a>
              </div>

              <div className="space-y-2">
                <p className="font-semibold text-[#2A1D19]">Visitor Tools</p>
                <a
                  href={buildCleanUrl('compare')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('compare');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Compare Motifs
                </a>
                <a
                  href={buildCleanUrl('quiz')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('quiz');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  Knowledge Quiz
                </a>
                <a
                  href={buildCleanUrl('about')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate('about');
                  }}
                  className="block text-[#6E5A54] hover:text-[#2A1D19]"
                >
                  About Us
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E0D3C2] pt-6 text-xs text-[#6E5A54]">
            <span>© 2026 Pusaka Batik Cultural Archive · Non-Commercial Educational Platform</span>
            <span>UNESCO Intangible Cultural Heritage of Humanity (2009)</span>
          </div>
        </div>
      </footer>

      <SearchDrawerModal
        isOpen={searchOpen}
        motifs={BATIK_MOTIFS}
        regions={ARCHIPELAGO_REGIONS}
        savedIds={savedIds}
        onClose={() => setSearchOpen(false)}
        onSelectMotif={handleSelectMotif}
        onNavigate={(sec) => handleNavigate(sec)}
      />

      {/* Subtle Interactive Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-[#DFD2C0] bg-[#2A1D19] px-4 py-2.5 text-xs font-medium text-[#FBF8F3] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
