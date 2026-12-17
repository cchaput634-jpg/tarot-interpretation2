export type DeckId = 'sorciere' | 'hermetique';

export type ArcanaType = 'majeur' | 'mineur';
export type SuitType = 'air' | 'eau' | 'feu' | 'terre';
export type FilterKey = 'all' | 'majeur' | SuitType;

export interface SorciereCard {
  id: string;
  arcana: ArcanaType;
  suit: SuitType | null;
  number: number;
  roman: string | null;
  rank: string | null;
  name: string;
  subtitle: string | null;
  keywords: string[];
  traditionalKeywords: string[];
  reversedKeywords: string[];
  description: string[];
  page: number | null;
}

export interface HermetiqueCard {
  id: string;
  number: number;
  roman: string;
  name: string;
  esotericTitle: string;
  hebrewLetter: string;
  hebrewMeaning: string;
  hebrewGlyph: string;
  attribution: string | null;
  description: string;
  significations: string[];
  reversed: string[];
  page: number;
}

export interface ReadingShortcut {
  deckId: DeckId;
  cardId: string;
  addedAt: number;
}

export interface DeckMeta {
  id: DeckId;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  cardCount: number;
  statusBarColor: string;
  accent: string;
}

export const DECK_META: Record<DeckId, DeckMeta> = {
  sorciere: {
    id: 'sorciere',
    title: "Tarot de la Sorcière et de la roue de l'année",
    shortTitle: 'Sorcière',
    subtitle: '78 Arcanes · Majeurs, Sabbats & 4 Éléments',
    description:
      "Grimoire complet des 78 lames, mots clés traditionnels, correspondances de la roue de l'année et sens inversé.",
    cardCount: 78,
    statusBarColor: '#0E0B09',
    accent: '#C9914A',
  },
  hermetique: {
    id: 'hermetique',
    title: 'Tarot Hermétique',
    shortTitle: 'Hermétique',
    subtitle: '22 Arcanes Majeurs · Kabbale & Golden Dawn',
    description:
      'Symbolique gravée des 22 arcanes majeurs, lettres hébraïques, titres ésotériques, significations et sens inversé.',
    cardCount: 22,
    statusBarColor: '#090A0D',
    accent: '#C8CFD8',
  },
};

export const DECK_ORDER: DeckId[] = ['sorciere', 'hermetique'];

export interface SuitMeta {
  key: FilterKey;
  label: string;
  shortLabel: string;
  count: number;
  accent: string;
}

export const SUIT_META: Record<FilterKey, SuitMeta> = {
  all: {
    key: 'all',
    label: 'Toutes les cartes',
    shortLabel: 'Toutes',
    count: 78,
    accent: '#C9914A',
  },
  majeur: {
    key: 'majeur',
    label: 'Arcanes Majeurs',
    shortLabel: 'Majeurs',
    count: 22,
    accent: '#D9A65E',
  },
  air: {
    key: 'air',
    label: 'Air · Épées',
    shortLabel: 'Air',
    count: 14,
    accent: '#90B3BA',
  },
  eau: {
    key: 'eau',
    label: 'Eau · Coupes',
    shortLabel: 'Eau',
    count: 14,
    accent: '#7D9EC2',
  },
  feu: {
    key: 'feu',
    label: 'Feu · Bâtons',
    shortLabel: 'Feu',
    count: 14,
    accent: '#D17D56',
  },
  terre: {
    key: 'terre',
    label: 'Terre · Pentacles',
    shortLabel: 'Terre',
    count: 14,
    accent: '#8FA874',
  },
};

export const FILTER_ORDER: FilterKey[] = [
  'all',
  'majeur',
  'air',
  'eau',
  'feu',
  'terre',
];

export const SECTION_ORDER: Array<Exclude<FilterKey, 'all'>> = [
  'majeur',
  'air',
  'eau',
  'feu',
  'terre',
];
