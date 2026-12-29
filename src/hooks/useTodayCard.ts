import { useMemo } from 'react';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import { getDateKey } from '../utils/dateUtils';
import type { Thinker, School, Entry } from '../types';

const ALL_ENTRIES: Entry[] = [...THINKERS, ...SCHOOLS];

// Derive a crisp, complete short takeaway for the anchor pill from the first
// plain term — a full clause rather than an arbitrary 3-word fragment.
const crispAnchor = (text: string): string => {
  const sentence = text.split('. ')[0].split('.')[0].trim();
  if (sentence.length <= 34) return sentence;
  return sentence.slice(0, 34).replace(/\s+\S*$/, '') || sentence;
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