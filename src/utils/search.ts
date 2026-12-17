import type { FilterKey, HermetiqueCard, SorciereCard } from '../types';

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const SUIT_SYNONYMS: Record<string, string[]> = {
  air: ['air', 'plume', 'plumes', 'epee', 'epees', 'glaive', 'glaives', 'sword', 'swords'],
  eau: ['eau', 'coupe', 'coupes', 'calice', 'calices', 'cup', 'cups'],
  feu: ['feu', 'baton', 'batons', 'baguette', 'baguettes', 'wand', 'wands', 'flamme'],
  terre: ['terre', 'pentacle', 'pentacles', 'denier', 'deniers', 'piece', 'pieces'],
};

const RANK_SYNONYMS: Record<number, string[]> = {
  1: ['1', 'as', 'un', 'ace'],
  2: ['2', 'deux'],
  3: ['3', 'trois'],
  4: ['4', 'quatre'],
  5: ['5', 'cinq'],
  6: ['6', 'six'],
  7: ['7', 'sept'],
  8: ['8', 'huit'],
  9: ['9', 'neuf'],
  10: ['10', 'dix'],
  11: ['11', 'valet', 'page'],
  12: ['12', 'cavalier', 'chevalier', 'knight'],
  13: ['13', 'reine', 'dame', 'queen'],
  14: ['14', 'roi', 'king'],
};

const MAJOR_EXTRA_SYNONYMS: Record<number, string[]> = {
  0: ['0', 'fou', 'le fou', 'mat', 'le mat'],
  1: ['1', 'bateleur', 'magicien', 'le magicien'],
  2: ['2', 'papesse', 'grande pretresse'],
  5: ['5', 'pape', 'hierophante'],
  6: ['6', 'amoureux', 'amants'],
  9: ['9', 'hermite', 'ermite'],
  10: ['10', 'roue', 'fortune'],
  13: ['13', 'mort', 'la mort', 'arcane sans nom'],
  16: ['16', 'tour', 'maison dieu'],
  20: ['20', 'jugement'],
  21: ['21', 'monde', 'univers'],
};

// =========================================================
// Tarot de la Sorcière et de la roue de l'année
// =========================================================
function buildSorciereMeta(card: SorciereCard) {
  const nameNorm = normalizeText(card.name);
  const subtitleNorm = card.subtitle ? normalizeText(card.subtitle) : '';
  const keywordsNorm = [
    ...card.keywords,
    ...card.traditionalKeywords,
    ...card.reversedKeywords,
  ]
    .map(normalizeText)
    .join(' ');
  const bodyNorm = normalizeText(card.description.join(' '));

  const aliasParts: string[] = [
    String(card.number),
    card.arcana === 'majeur'
      ? 'arcane majeur majeure majeurs majeures'
      : 'arcane mineur mineure mineurs mineures',
  ];

  if (card.roman) {
    aliasParts.push(card.roman.toLowerCase());
  }
  if (card.suit && SUIT_SYNONYMS[card.suit]) {
    aliasParts.push(...SUIT_SYNONYMS[card.suit]);
  }
  if (card.arcana === 'mineur' && RANK_SYNONYMS[card.number]) {
    aliasParts.push(...RANK_SYNONYMS[card.number]);
  }
  if (card.arcana === 'majeur' && MAJOR_EXTRA_SYNONYMS[card.number]) {
    aliasParts.push(...MAJOR_EXTRA_SYNONYMS[card.number]);
  }

  const aliasNorm = normalizeText(aliasParts.join(' '));
  return { nameNorm, subtitleNorm, keywordsNorm, bodyNorm, aliasNorm };
}

const sorciereCache = new WeakMap<SorciereCard, ReturnType<typeof buildSorciereMeta>>();

function getSorciereMeta(card: SorciereCard) {
  let cached = sorciereCache.get(card);
  if (!cached) {
    cached = buildSorciereMeta(card);
    sorciereCache.set(card, cached);
  }
  return cached;
}

export function filterAndSearchSorciere(
  cards: SorciereCard[],
  filter: FilterKey,
  rawQuery: string
): SorciereCard[] {
  const byFilter = cards.filter((card) => {
    if (filter === 'all') return true;
    if (filter === 'majeur') return card.arcana === 'majeur';
    return card.suit === filter;
  });

  const query = normalizeText(rawQuery);
  if (!query) return byFilter;

  const tokens = query.split(' ').filter(Boolean);
  const scored: Array<{ card: SorciereCard; score: number }> = [];

  for (const card of byFilter) {
    const meta = getSorciereMeta(card);
    const searchableAll = `${meta.nameNorm} ${meta.aliasNorm} ${meta.subtitleNorm} ${meta.keywordsNorm} ${meta.bodyNorm}`;

    if (!tokens.every((token) => searchableAll.includes(token))) continue;

    let score = 0;
    if (meta.nameNorm === query) score += 200;
    else if (meta.nameNorm.startsWith(query)) score += 120;
    else if (meta.nameNorm.includes(query)) score += 90;

    for (const token of tokens) {
      if (meta.nameNorm.includes(token)) score += 45;
      else if (meta.aliasNorm.includes(token)) score += 30;
      else if (meta.subtitleNorm.includes(token)) score += 24;
      else if (meta.keywordsNorm.includes(token)) score += 18;
      else if (meta.bodyNorm.includes(token)) score += 5;
    }

    scored.push({ card, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.card);
}

export function getSorciereShortBadge(card: SorciereCard): string {
  if (card.arcana === 'majeur') {
    return card.roman ?? String(card.number);
  }
  switch (card.number) {
    case 1:
      return 'As';
    case 11:
      return 'Val';
    case 12:
      return 'Cav';
    case 13:
      return 'Rei';
    case 14:
      return 'Roi';
    default:
      return String(card.number);
  }
}

// =========================================================
// Tarot Hermétique (22 Arcanes Majeurs)
// =========================================================
function buildHermetiqueMeta(card: HermetiqueCard) {
  const nameNorm = normalizeText(card.name);
  const esotericNorm = normalizeText(card.esotericTitle);
  const hebrewNorm = normalizeText(
    `${card.hebrewLetter} ${card.hebrewMeaning} ${card.attribution ?? ''}`
  );
  const keywordsNorm = [...card.significations, ...card.reversed]
    .map(normalizeText)
    .join(' ');
  const bodyNorm = normalizeText(card.description);

  const aliasParts: string[] = [String(card.number), card.roman.toLowerCase()];
  if (MAJOR_EXTRA_SYNONYMS[card.number]) {
    aliasParts.push(...MAJOR_EXTRA_SYNONYMS[card.number]);
  }
  const aliasNorm = normalizeText(aliasParts.join(' '));

  return {
    nameNorm,
    esotericNorm,
    hebrewNorm,
    hebrewGlyph: card.hebrewGlyph,
    keywordsNorm,
    bodyNorm,
    aliasNorm,
  };
}

const hermetiqueCache = new WeakMap<HermetiqueCard, ReturnType<typeof buildHermetiqueMeta>>();

function getHermetiqueMeta(card: HermetiqueCard) {
  let cached = hermetiqueCache.get(card);
  if (!cached) {
    cached = buildHermetiqueMeta(card);
    hermetiqueCache.set(card, cached);
  }
  return cached;
}

export function searchHermetiqueCards(
  cards: HermetiqueCard[],
  rawQuery: string
): HermetiqueCard[] {
  const query = normalizeText(rawQuery);
  const rawTrim = rawQuery.trim();
  if (!query && !rawTrim) return cards;

  const tokens = query ? query.split(' ').filter(Boolean) : [];
  const scored: Array<{ card: HermetiqueCard; score: number }> = [];

  for (const card of cards) {
    const meta = getHermetiqueMeta(card);
    if (rawTrim && meta.hebrewGlyph === rawTrim) {
      scored.push({ card, score: 250 });
      continue;
    }

    const searchableAll = `${meta.nameNorm} ${meta.aliasNorm} ${meta.esotericNorm} ${meta.hebrewNorm} ${meta.keywordsNorm} ${meta.bodyNorm}`;
    if (!tokens.every((token) => searchableAll.includes(token))) continue;

    let score = 0;
    if (meta.nameNorm === query || String(card.number) === query) score += 200;
    else if (meta.nameNorm.startsWith(query)) score += 120;
    else if (meta.nameNorm.includes(query)) score += 90;

    for (const token of tokens) {
      if (meta.nameNorm.includes(token)) score += 45;
      else if (meta.aliasNorm.includes(token)) score += 35;
      else if (meta.hebrewNorm.includes(token)) score += 32;
      else if (meta.esotericNorm.includes(token)) score += 25;
      else if (meta.keywordsNorm.includes(token)) score += 18;
      else if (meta.bodyNorm.includes(token)) score += 5;
    }

    scored.push({ card, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.card);
}
