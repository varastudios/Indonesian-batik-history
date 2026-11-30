import { ActiveSection } from '../types/batik';

export interface RouteState {
  section: ActiveSection;
  motifId: string | null;
  collection?: string;
}

const VALID_SECTIONS: ActiveSection[] = [
  'home',
  'encyclopedia',
  'map',
  'recognition',
  'compare',
  'craft-colors',
  'history-heritage',
  'journal',
  'quiz',
  'saved',
  'about'
];

export function buildCleanUrl(
  section: ActiveSection,
  motifId?: string | null,
  collection?: string
): string {
  if (motifId) {
    return `/motif/${encodeURIComponent(motifId)}`;
  }
  if (section === 'home') {
    return '/';
  }
  if (section === 'encyclopedia' && collection && collection !== 'All Collections') {
    return `/encyclopedia?collection=${encodeURIComponent(collection)}`;
  }
  return `/${section}`;
}

export function parseLocationRoute(
  pathname: string,
  search = '',
  hash = ''
): RouteState {
  // Support legacy hash links smoothly if someone opens an older #/... URL
  const targetPath =
    pathname === '/' && hash.startsWith('#/')
      ? hash.slice(1).split('?')[0]
      : pathname;
  const targetSearch =
    pathname === '/' && hash.includes('?')
      ? '?' + hash.split('?')[1]
      : search;

  const segments = targetPath.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { section: 'home', motifId: null };
  }

  if (segments[0] === 'motif' && segments[1]) {
    return {
      section: 'encyclopedia',
      motifId: decodeURIComponent(segments[1])
    };
  }

  const maybeSection = segments[0] as ActiveSection;
  if (VALID_SECTIONS.includes(maybeSection)) {
    let collection: string | undefined;
    if (targetSearch) {
      const params = new URLSearchParams(targetSearch);
      const col = params.get('collection');
      if (col) collection = col;
    }
    return {
      section: maybeSection,
      motifId: null,
      collection
    };
  }

  return { section: 'home', motifId: null };
}

export function getPageTitle(section: ActiveSection, motifName?: string | null): string {
  if (motifName) {
    return `${motifName} — Pusaka Batik`;
  }
  const labels: Record<ActiveSection, string> = {
    home: 'Pusaka Batik — Indonesian Batik Heritage & Botanical Archive',
    encyclopedia: 'Batik Encyclopedia — Pusaka Batik',
    map: 'Indonesian Archipelago Batik Map — Pusaka Batik',
    recognition: 'Visual Pattern Recognition — Pusaka Batik',
    compare: 'Batik Comparison Studio — Pusaka Batik',
    'craft-colors': 'Craftsmanship & Natural Dye Colors — Pusaka Batik',
    'history-heritage': 'History, UNESCO 2009 & Heritage — Pusaka Batik',
    journal: 'Editorial Journal — Pusaka Batik',
    quiz: 'Batik Knowledge Challenge — Pusaka Batik',
    saved: 'Saved Batik Collection — Pusaka Batik',
    about: 'About the Archive — Pusaka Batik'
  };
  return labels[section];
}
