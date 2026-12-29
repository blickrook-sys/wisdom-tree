import { GLOSSARY, GLOSSARY_TERMS, type GlossaryTerm } from '../data/glossary';

interface TermPillProps {
  term: GlossaryTerm;
}

/**
 * Subtle inline pill that reveals a one-line plain-language definition on hover
 * or focus. Stored cleanly in data (GLOSSARY), zero clutter in the main copy.
 */
export function TermPill({ term }: TermPillProps) {
  const definition = GLOSSARY[term];
  const hasDefinition = !!definition;

  return (
    <span
      className="term-pill"
      title={hasDefinition ? `${term}: ${definition}` : undefined}
      aria-label={hasDefinition ? `${term}. ${definition}` : term}
      tabIndex={hasDefinition ? 0 : -1}
      role="tooltip"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          // Browsers show the `title` tooltip on focus; keep behaviour native.
        }
      }}
    >
      {term}
    </span>
  );
}

export { GLOSSARY, GLOSSARY_TERMS };
