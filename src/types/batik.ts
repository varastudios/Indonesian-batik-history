export type PatternFamily =
  | 'Diagonal (Parang & Lereng)'
  | 'Geometric & Ceplok'
  | 'Botanical & Pesisir'
  | 'Maritime & Cloud'
  | 'Sacred Patchwork'
  | 'Calligraphic & Archipelago';

export type BatikTechnique = 'Batik Tulis' | 'Batik Cap' | 'Batik Kombinasi';

export type SvgPatternType =
  | 'parang-rusak'
  | 'kawung'
  | 'mega-mendung'
  | 'buketan'
  | 'truntum'
  | 'sidomukti'
  | 'sekar-jagad'
  | 'tambal'
  | 'lereng-garut'
  | 'ceplok-grompol'
  | 'nitik'
  | 'sidoasih'
  | 'gringsing'
  | 'tiga-negeri'
  | 'gentongan'
  | 'pring-sedapur'
  | 'besurek'
  | 'cendrawasih'
  | 'pucuk-rebung';

export interface MotifColor {
  name: string;
  hex: string;
  botanicalSource: string;
}

export interface BatikMotif {
  id: string;
  accessionNo: string;
  name: string;
  subtitle: string;
  regionId: string;
  regionLabel: string;
  island: string;
  originCity: string;
  patternFamily: PatternFamily;
  era: string;
  primaryTechnique: BatikTechnique;
  imageUrl?: string;
  svgPatternType: SvgPatternType;
  colors: MotifColor[];
  culturalMeaning: string;
  symbolism: string[];
  historicalBackground: string;
  patternStructure: string;
  visualMarkers: string[];
  traditionalUses: string;
  interestingFacts: string[];
  collections: string[];
  isForbiddenKeraton?: boolean;
}

export interface ArchipelagoRegion {
  id: string;
  name: string;
  province: string;
  island: string;
  mapX: number;
  mapY: number;
  styleCategory: 'Vorstenlanden (Royal Court)' | 'Pesisir (Coastal Trade)' | 'Priangan & West Java' | 'Outer Archipelago';
  signaturePalette: string[];
  headline: string;
  culturalBackground: string;
  traditionalTechniques: string;
  localCraftsmanship: string;
  iconicMotifIds: string[];
  featuredWorkshop: string;
}

export interface BatikClassificationItem {
  id: string;
  name: string;
  indonesianTerm: string;
  authenticityGrade: string;
  productionTime: string;
  waxMethod: string;
  visualCharacteristics: string[];
  materials: string;
  historicalSignificance: string;
  identificationTip: string;
}

export interface ColorSymbolismItem {
  id: string;
  name: string;
  javaneseName: string;
  hex: string;
  secondaryHex: string;
  naturalSource: string;
  regionDominance: string;
  culturalMeaning: string;
  spiritualSignificance: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  yearSort: string;
  title: string;
  eraCategory: string;
  summary: string;
  culturalShift: string;
  keyArtifactOrMotif: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  pullQuote: string;
  paragraphs: string[];
  marginNoteTitle: string;
  marginNoteBody: string;
  relatedMotifId: string;
}

export interface ArtisanCommunity {
  id: string;
  name: string;
  location: string;
  established: string;
  specialty: string;
  description: string;
  preservationEffort: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  motifId?: string;
  svgPreview?: SvgPatternType;
  imageUrl?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: 'Pattern Recognition' | 'Regional Origin' | 'Cultural Symbolism' | 'Craft & UNESCO';
}

export type ActiveSection =
  | 'home'
  | 'encyclopedia'
  | 'map'
  | 'recognition'
  | 'compare'
  | 'craft-colors'
  | 'history-heritage'
  | 'journal'
  | 'quiz'
  | 'saved'
  | 'about';
