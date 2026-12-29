import React, { useEffect, useRef, useState } from 'react';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import { AtlasIcon, branchLabels, branchEmblems } from './Icons';
import { GLOSSARY } from '../data/glossary';
import type { Entry, Thinker, School, Connection } from '../types';

interface ModalProps {
  isOpen: boolean;
  entry: Entry | null;
  onClose: () => void;
  compareMode: boolean;
  compareEntry1: Entry | null;
  compareEntry2: Entry | null;
  onCompareToggle: (enabled: boolean) => void;
  onCompareSelect: (slot: 1 | 2, entry: Entry) => void;
  onBreadcrumbBranch?: (branchKey: string | null) => void;
}

const ALL_ENTRIES: Entry[] = [...THINKERS, ...SCHOOLS] as Entry[];

const titleCase = (s: string) =>
  s
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

/**
 * Deterministic fallback emblem mapped by entry id, then branch, then tradition.
 * Guarantees no modal ever renders an empty or off-brand graphic.
 */
const getFallbackEmblem = (entry: Entry): React.ReactNode => {
  // 1. Try AtlasIcon by entry id (covers all 10 thinker IDs and all 46 school IDs).
  //    AtlasIcon always returns a valid element (generic circle if unknown).
  const byId = AtlasIcon({ name: entry.id as Parameters<typeof AtlasIcon>[0]['name'], size: 36, 'aria-hidden': true });
  const el = React.isValidElement(byId) ? (byId as React.ReactElement) : null;
  const children = el ? React.Children.toArray(el.props.children) : [];
  const hasAnyMark = children.some((c: any) => c && typeof c === 'object' && c.type && typeof c.type === 'string' && c.type !== 'span');
  if (el && hasAnyMark) return byId;

  // 2. Try branch emblem (meaning / ego / connection / mind)
  const branchEmblem = (branchEmblems as Record<string, React.ReactNode>)[entry.branch];
  if (branchEmblem) return React.cloneElement(branchEmblem as React.ReactElement, { width: 36, height: 36 });

  // 3. Generic circle fallback
  return (
    <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
};

/**
 * Clickable/expandable glossary term pill. Shows the term; click or Enter/Space
 * reveals the plain-language gloss from GLOSSARY.
 */
const GlossaryTermPill = ({ term, style }: { term: string; style?: React.CSSProperties }) => {
  const [expanded, setExpanded] = useState(false);
  const definition = GLOSSARY[term];
  const hasDefinition = !!definition;

  return (
    <span
      className="term-pill"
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
      style={{
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        flexDirection: expanded ? 'column' : 'row',
        flexWrap: 'wrap',
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        borderRadius: '0.5rem',
        padding: '0.25rem 0.625rem',
        border: '1px solid rgba(0, 0, 0, 0.1)',
        ...style,
      }}
    >
      {term}
      {hasDefinition && (
        <span
          style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginLeft: '0.125rem',
          }}
        >
          {expanded ? ' ▲' : ' ▾'}
        </span>
      )}
      {hasDefinition && expanded && (
        <span
          className="term-gloss"
          style={{
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
            fontStyle: 'italic',
            marginTop: '0.25rem',
            width: '100%',
          }}
        >
          — {definition}
        </span>
      )}
    </span>
  );
};

const renderBreadcrumb = (entry: Entry) => {
  const parts: { label: string; branchKey: string | null }[] = [];
  if (entry.kind === 'school') {
    parts.push({ label: entry.tradition ?? '', branchKey: null });
    parts.push({ label: entry.era ?? '', branchKey: null });
    parts.push({ label: branchLabels[entry.branch] || entry.branch, branchKey: entry.branch });
  } else {
    parts.push({ label: entry.tradition ?? '', branchKey: null });
    parts.push({ label: entry.era ?? '', branchKey: null });
    parts.push({ label: branchLabels[entry.branch] || entry.branch, branchKey: entry.branch });
  }
  return parts;
};

export const Modal = ({
  isOpen,
  entry,
  onClose,
  compareMode,
  compareEntry1,
  compareEntry2,
  onCompareToggle,
  onCompareSelect,
  onBreadcrumbBranch
}: ModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      previousActiveElement.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
        return;
      }
      if (!isOpen || e.key !== 'Tab') return;
      const panel = modalRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      e.preventDefault();
      const nodes = Array.from(focusable);
      const idx = nodes.indexOf(document.activeElement as HTMLElement);
      const target = e.shiftKey
        ? nodes[(idx - 1 + nodes.length) % nodes.length]
        : nodes[(idx + 1) % nodes.length];
      target.focus();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !entry) return null;

  const isThinker = entry.kind === 'thinker';
  const thinker = isThinker ? (entry as Thinker) : null;
  const school = !isThinker ? (entry as School) : null;

  const name = isThinker ? thinker!.name : school!.name;
  const quote = isThinker ? thinker!.quote : school!.quote;
  const coreIdea = isThinker ? thinker!.coreIdea : school!.coreQuestion;
  const example = isThinker ? thinker!.example : school!.example;
  const plainTerms = isThinker ? thinker!.plainTerms : school!.plainTerms;
  const connections = entry.connections || [];
  const avatarEl = getFallbackEmblem(entry);
  const glossaryTerms = entry.glossaryTerms || [];

  const commonMisconception = isThinker
    ? thinker!.commonMisconception || thinker!.plainTerms[3] || ''
    : school!.commonMisconception;

  const breadcrumbParts = renderBreadcrumb(entry);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleBreadcrumbClick = (branchKey: string | null) => {
    onClose();
    onBreadcrumbBranch?.(branchKey);
  };

  return (
    <div
      className="modal-overlay active"
      id="thinkerModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={handleOverlayClick}
    >
      <div className="modal-panel" ref={modalRef} tabIndex={-1}>
        <div className="modal-header">
          <h2 id="modalTitle">{name}</h2>
          <button className="modal-close" id="modalClose" onClick={onClose} aria-label="Close details" type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="modal-breadcrumb" id="modalBreadcrumb" aria-label="Thinker trail">
          {breadcrumbParts.map((part, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span aria-hidden="true">/</span>}
              <button
                className="breadcrumb-part"
                type="button"
                onClick={() => handleBreadcrumbClick(part.branchKey)}
              >
                {part.label}
              </button>
            </React.Fragment>
          ))}
        </div>
        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'flexStart', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <div className="modal-avatar" aria-hidden="true">
              {avatarEl}
            </div>
            <div className="modal-header-info">
              <h3 className="modal-name">{name}</h3>
            </div>
          </div>

          {glossaryTerms.length > 0 && (
            <div className="modal-key-terms" style={{ marginBottom: '1rem' }}>
              <span className="key-terms-label">Key Terms &amp; Plain Glosses</span>
              <div
                className="key-terms-list"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}
              >
                {glossaryTerms.map((term) => (
                  <GlossaryTermPill
                    key={term}
                    term={term}
                    style={{ marginRight: '0.5rem', marginBottom: '0.25rem' }}
                  />
                ))}
              </div>
            </div>
          )}

          <p className="modal-quote">"{quote}"</p>

          <div className="modal-section">
            <div className="modal-section-label">{isThinker ? 'Core Idea' : 'Core Question'}</div>
            <p className="modal-section-text">{coreIdea}</p>
          </div>

          <div className="modal-section">
            <div className="modal-section-label">Common Misconception</div>
            <p className="modal-section-text">{commonMisconception}</p>
          </div>

          <div className="modal-section">
            <div className="modal-section-label">In Plain Terms</div>
            <ul className="modal-plain-terms">
              {plainTerms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <div className="modal-section-label">Real-Life Example</div>
            <p className="modal-section-text">{example}</p>
          </div>

          <div className="modal-connections">
            {connections.map((conn: Connection) => (
              <button
                key={`${conn.type}-${conn.target}`}
                className={`conn-btn ${conn.type === 'contrasts' ? 'contrast' : ''}`}
                onClick={() => {
                  const targetEntry = ALL_ENTRIES.find(e => e.id === conn.target);
                  if (targetEntry) onCompareSelect(compareEntry2 ? 1 : 2, targetEntry);
                }}
                type="button"
              >
                {conn.label.replace(/(Pairs well with: |Contrasts with: |Related thinker: |Compare with )(.+)/i, (_m, prefix, name) => prefix + titleCase(name))}
              </button>
            ))}
          </div>

          <div className="compare-toggle">
            <input
              type="checkbox"
              id="compareToggle"
              aria-label="Enable compare mode"
              checked={compareMode}
              onChange={(e) => onCompareToggle(e.target.checked)}
            />
            <label htmlFor="compareToggle">Compare Two Entries</label>
          </div>

          {compareMode && (
            <div className="compare-selectors">
              <div className="compare-select">
                <label htmlFor="compareSelect1">First Entry</label>
                <select
                  id="compareSelect1"
                  aria-label="Select first entry to compare"
                  value={compareEntry1?.id || ''}
                  onChange={(e) => {
                    const target = ALL_ENTRIES.find(entry => entry.id === e.target.value);
                    if (target) onCompareSelect(1, target);
                  }}
                >
                  <option value="">Choose...</option>
                  {ALL_ENTRIES.map(e => (
                    <option key={e.id} value={e.id}>{e.name}</option>
                  ))}
                </select>
              </div>
              <div className="compare-select">
                <label htmlFor="compareSelect2">Second Entry</label>
                <select
                  id="compareSelect2"
                  aria-label="Select second entry to compare"
                  value={compareEntry2?.id || ''}
                  onChange={(e) => {
                    const target = ALL_ENTRIES.find(entry => entry.id === e.target.value);
                    if (target) onCompareSelect(2, target);
                  }}
                >
                  <option value="">Choose...</option>
                  {ALL_ENTRIES.map(e => (
                    <option key={e.id} value={e.id}>{e.name}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {(compareEntry1 || compareEntry2) && (
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Aspect</th>
                  <th>{compareEntry1?.name || 'Select first'}</th>
                  <th>{compareEntry2?.name || 'Select second'}</th>
                </tr>
              </thead>
              <tbody>
                {compareEntry1 && compareEntry2 && [
                  { key: 'suffering', label: 'On Suffering' },
                  { key: 'desire', label: 'On Desire' },
                  { key: 'people', label: 'On People' }
                ].map(({ key, label }) => (
                  <tr key={key}>
                    <td>{label}</td>
                    <td>{(compareEntry1 as any).compare?.[key] || '—'}</td>
                    <td>{(compareEntry2 as any).compare?.[key] || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
