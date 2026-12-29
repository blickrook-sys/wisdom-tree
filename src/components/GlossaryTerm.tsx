import { useState } from 'react';
import { GLOSSARY } from '../data/glossary';
import type { GlossaryTerm as GlossaryTermType } from '../data/glossary';

interface GlossaryTermProps {
  term: GlossaryTermType;
}

/**
 * Inline glossary term — tap or hover to reveal a plain-language definition.
 * Keeps body copy scannable while making jargon optional to dig into.
 */
export const GlossaryTerm = ({ term }: GlossaryTermProps) => {
  const [expanded, setExpanded] = useState(false);
  const definition = GLOSSARY[term];
  const hasDefinition = !!definition;

  return (
    <span
      className="glossary-term"
      onClick={() => setExpanded(!expanded)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded(!expanded);
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={expanded}
      aria-label={hasDefinition ? `${term}. ${definition}` : term}
    >
      {term}
      {hasDefinition && expanded && (
        <span className="glossary-definition">{definition}</span>
      )}
    </span>
  );
};
