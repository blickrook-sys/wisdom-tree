/**
 * Content-audit check for Wisdom Tree entries (thinkers + schools).
 *
 * Usage: npm run audit:entries
 *
 * Exits 0 when every entry passes, 1 when problems are found.
 * Prints each problem with its entry id so the data can be fixed.
 * Never changes IDs, links, or localStorage shape — it only reports.
 */

import { auditEntries, ALL_ENTRIES_FOR_AUDIT } from '../src/data/audit.ts';

const problems = auditEntries(ALL_ENTRIES_FOR_AUDIT);

if (problems.length) {
  console.log(`Entry audit: ${problems.length} problem(s) found`);
  for (const p of problems) {
    console.log(`  [${p.kind}] ${p.entryId}: ${p.detail}`);
  }
  process.exit(1);
}

console.log(`Entry audit: all clear across ${ALL_ENTRIES_FOR_AUDIT.length} entries`);
process.exit(0);
