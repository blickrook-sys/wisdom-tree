/**
 * Content audit for Wisdom Tree entries (thinkers + schools).
 *
 * Runs as a dev-mode console check and as `npm run audit:entries`.
 * Guards the modal contract: every `plainTerms` bullet must have its own
 * job and must not echo `quote`, `coreQuestion`/`coreIdea`,
 * `commonMisconception`, or another bullet; every glossary term must be
 * defined in data/glossary.ts so Key Terms chips never show bare words.
 *
 * IDs, links (connection targets), and localStorage shape are never touched
 * by this check — it only reports.
 */

import { THINKERS } from './thinkers.ts';
import { SCHOOLS } from './schools.ts';
import { GLOSSARY } from './glossary.ts';
import type { Entry } from '../types';

export interface AuditProblem {
  entryId: string;
  kind: 'duplicate-id' | 'empty-bullet' | 'duplicate-bullet' | 'echoes-reserved' | 'example-repeats-quote' | 'undefined-glossary-term';
  detail: string;
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Reserved modal fields a bullet must not duplicate:
 * quote, the core question/idea, common misconception, and concept.
 */
const reservedTexts = (entry: Entry): string[] => {
  const core = entry.kind === 'school' ? entry.coreQuestion : entry.coreIdea;
  return [entry.quote, core, entry.commonMisconception, entry.concept].filter(Boolean) as string[];
};

/**
 * Returns one problem object per issue found. Empty array = all clear.
 */
export const auditEntries = (entries: Entry[]): AuditProblem[] => {
  const problems: AuditProblem[] = [];
  const seenIds = new Set<string>();

  for (const entry of entries) {
    if (seenIds.has(entry.id)) {
      problems.push({ entryId: entry.id, kind: 'duplicate-id', detail: `Duplicate entry id: ${entry.id}` });
    }
    seenIds.add(entry.id);

    const reserved = reservedTexts(entry).map(normalize);

    const bullets: string[] = entry.plainTerms || [];
    const seenBullets = new Set<string>();
    for (const bullet of bullets) {
      const n = normalize(bullet);
      if (!n) {
        problems.push({ entryId: entry.id, kind: 'empty-bullet', detail: 'Empty plainTerms bullet.' });
        continue;
      }
      if (seenBullets.has(n)) {
        problems.push({ entryId: entry.id, kind: 'duplicate-bullet', detail: `Duplicate plainTerms bullet: "${bullet}"` });
      }
      seenBullets.add(n);
      for (const r of reserved) {
        if (r && (n.includes(r) || r.includes(n))) {
          problems.push({
            entryId: entry.id,
            kind: 'echoes-reserved',
            detail: `plainTerms bullet echoes quote/core/misconception/concept: "${bullet}"`
          });
          break;
        }
      }
    }

    const exampleNorm = normalize(entry.example);
    const quoteNorm = normalize(entry.quote);
    if (exampleNorm && quoteNorm && (exampleNorm.includes(quoteNorm) || quoteNorm.includes(exampleNorm))) {
      problems.push({ entryId: entry.id, kind: 'example-repeats-quote', detail: 'Real-Life Example repeats the quote.' });
    }

    for (const term of entry.glossaryTerms || []) {
      if (!GLOSSARY[term]) {
        problems.push({ entryId: entry.id, kind: 'undefined-glossary-term', detail: `Glossary term "${term}" has no definition in data/glossary.ts.` });
      }
    }
  }

  return problems;
};

/** All entries wired up in the app. */
export const ALL_ENTRIES_FOR_AUDIT: Entry[] = [...THINKERS, ...SCHOOLS];

/** Dev-mode self check: runs when the app loads in development. */
if (typeof window !== 'undefined' && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  const problems = auditEntries(ALL_ENTRIES_FOR_AUDIT);
  // eslint-disable-next-line no-console
  if (problems.length) {
    // eslint-disable-next-line no-console
    console.warn(`Wisdom Tree entry audit: ${problems.length} problem(s)`, problems);
  } else {
    // eslint-disable-next-line no-console
    console.log('Wisdom Tree entry audit: all entries clean.');
  }
}
