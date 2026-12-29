import { useMemo } from 'react';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import { getDateKey } from '../utils/dateUtils';
import type { Thinker, School, Entry } from '../types';

const ALL_ENTRIES: Entry[] = [...THINKERS, ...SCHOOLS];

// Derive a crisp, complete short takeaway for the anchor pill from the first
// plain term — a full clause rather than an arbitrary 3-word fragment.
const crispAnchor = (text: string): string => {
  // Take the first sentence
  let sentence = text.split('. ')[0].split('.')[0].trim();

  // Strip parenthetical content for brevity
  const parenIdx = sentence.indexOf('(');
  if (parenIdx > 8) {
    sentence = sentence.slice(0, parenIdx).trim();
  }

  // Split on em-dash for a shorter, punchier phrase
  const dashIdx = sentence.indexOf(' — ');
  if (dashIdx > 8) {
    sentence = sentence.slice(0, dashIdx).trim();
  }

  // If still too long, try comma-separated clauses
  if (sentence.length > 45) {
    const commaIdx = sentence.indexOf(', ');
    if (commaIdx > 8) {
      sentence = sentence.slice(0, commaIdx).trim();
    }
  }

  // Hard cap: if still too long, truncate at the nearest word boundary
  if (sentence.length > 45) {
    sentence = sentence.slice(0, 45).replace(/\s+\S*$/, '').trim();
  }

  // Capitalize first letter
  if (sentence.length > 0) {
    sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
  }

  return sentence || 'Remember This';
};

export const useTodayCard = (cardIndex: number, cardDate: string) => {
  const today = getDateKey();
  const isNewDay = cardDate !== today;

  // Seeded, per-day random index so the first card of the day isn't always Stoicism.
  // Deterministic for a given date — reloads on the same day show the same card.
  let dateHash = 0;
  for (let i = 0; i < today.length; i++) {
    dateHash = ((dateHash << 5) - dateHash) + today.charCodeAt(i);
    dateHash |= 0;
  }
  const seededIndex = Math.abs(dateHash) % ALL_ENTRIES.length;
  const effectiveIndex = isNewDay ? seededIndex : cardIndex;

  const entry = useMemo(() => {
    if (ALL_ENTRIES.length === 0) return null;
    return ALL_ENTRIES[effectiveIndex % ALL_ENTRIES.length];
  }, [effectiveIndex]);

  const getCardData = () => {
    if (!entry) return null;

    if ('type' in entry && entry.type === 'philosophers' && 'kind' in entry && entry.kind === 'school') {
      const school = entry as School;
      return {
        name: school.name,
        concept: school.concept,
        quote: school.quote,
        coreIdea: school.coreQuestion,
        opposes: school.opposes,
        practice: school.practice,
        anchor: school.anchor,
        fieldExample: school.example,
        avatar: '📚',
        branch: school.branch
      };
    }

    const thinker = entry as Thinker;
    return {
      name: thinker.name,
      concept: thinker.concept,
      quote: thinker.quote,
      coreIdea: thinker.coreIdea,
      opposes: thinker.opposes,
      practice: thinker.practice,
      anchor: crispAnchor(thinker.plainTerms[0]) || 'Remember This',
      fieldExample: thinker.example,
      avatar: thinker.avatar,
      branch: thinker.branch
    };
  };

  const cardData = getCardData();

  return {
    entry,
    cardData,
    isNewDay,
    effectiveIndex,
    totalEntries: ALL_ENTRIES.length
  };
};