import { useMemo } from 'react';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import { getDateKey } from '../utils/dateUtils';
import type { Thinker, School, Entry } from '../types';

const ALL_ENTRIES: Entry[] = [...THINKERS, ...SCHOOLS];

// Derive a crisp, complete short takeaway for the anchor pill from the first
// plain term — a full clause rather than an arbitrary fragment. The badge now
// wraps, so we can show a complete first sentence instead of cutting it off.
const crispAnchor = (text: string): string => {
  // Take the first complete sentence.
  let sentence = text.split('. ')[0].split('.')[0].trim();

  // Don't split on em-dash — that removes half the statement.
  // Don't strip parentheticals aggressively — short clarifications add value.

  // Cap at a readable pill length; text wraps so longer is fine.
  if (sentence.length > 80) {
    sentence = sentence.slice(0, 80).replace(/\s+\S*$/, '').trim();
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