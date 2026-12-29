import { useState } from 'react';
import { AtlasIcon } from '../components/Icons';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SITUATIONS } from '../data/situations';
import { getThinkerById } from '../data/thinkers';
import type { Situation } from '../types';

// Lens tags for each situation
const situationLenses: Record<string, string[]> = {
  stubborn: ['Adler \u00b7 Separation of Tasks', 'Rogers \u00b7 Unconditional Regard', 'Stoicism \u00b7 Dichotomy of Control', 'Jung \u00b7 Shadow Projection'],
  stuck: ['Taoism \u00b7 Wu Wei', 'Nietzsche \u00b7 Amor Fati', 'Adler \u00b7 Task Separation', 'Camus \u00b7 Absurd Freedom'],
  pride: ['Stoicism \u00b7 Judgment vs Event', 'Adler \u00b7 Horizontal Relations', 'Jung \u00b7 Shadow Integration', 'Spinoza \u00b7 Adequate Ideas'],
  checkin: ['Frankl \u00b7 Will to Meaning', 'Rogers \u00b7 Congruence', 'Taoism \u00b7 Wu Wei', 'Spinoza \u00b7 Understanding Causes'],
  overthinking: ['Stoicism \u00b7 Present Moment', 'Spinoza \u00b7 Adequate Ideas', 'Taoism \u00b7 Stillness', 'Camus \u00b7 Lucid Action']
};

interface SituationsViewProps {
  onOpenModal: (entry: import('../types').Entry) => void;
}

const getAvatarSVG = (avatar: string) => {
  // Emoji avatars (stored on Thinker/School entries) → SVG icons, mirroring TodayView's map
  const emojiAvatars: Record<string, React.ReactNode> = {
    '🏛️': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 21v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8M8 15h8M12 3v4M8 21h8"/></svg>,
    '🏜️': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L4 7v10l8 5 8-5V7L12 2z"/><path d="M12 7v10"/></svg>,
    '⚡': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    '🕊️': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><path d="M14 10l-4 4-2-2"/></svg>,
    '🌊': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 16c0-3 3-5 6-5s6 2 6 5"/><path d="M2 12c0-3 3-5 6-5s6 2 6 5"/><path d="M2 8c0-3 3-5 6-5s6 2 6 5"/></svg>,
    '☯️': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20 10 10 0 0 1 0-20z"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="16" r="2"/></svg>,
    '🔗': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
    '🤝': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2z"/><path d="M7 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7z"/><path d="M15 7h4a2 2 0 0 1 2 2v6a2 2 0 0 1 2 2h-4"/></svg>,
    '🌑': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20z"/><circle cx="12" cy="12" r="4"/></svg>,
    '💚': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  };
  const thinkerAvatars: Record<string, React.ReactNode> = {
    stoicism: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 21v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8M8 15h8M12 3v4M8 21h8"/></svg>,
    camus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L4 7v10l8 5 8-5V7L12 2z"/><path d="M12 7v10"/></svg>,
    nietzsche: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    frankl: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><path d="M14 10l-4 4-2-2"/></svg>,
    schopenhauer: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 16c0-3 3-5 6-5s6 2 6 5"/><path d="M2 12c0-3 3-5 6-5s6 2 6 5"/><path d="M2 8c0-3 3-5 6-5s6 2 6 5"/></svg>,
    taoism: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20 10 10 0 0 1 0-20z"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="16" r="2"/></svg>,
    spinoza: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
    adler: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2-2v6a2 2 0 0 1-2 2h-2z"/><path d="M7 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7z"/><path d="M15 7h4a2 2 0 0 1 2 2v6a2 2 0 0 1 2 2h-4"/></svg>,
    jung: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20z"/><circle cx="12" cy="12" r="4"/></svg>,
    rogers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  };
  return emojiAvatars[avatar] ?? thinkerAvatars[avatar] ?? <span style={{ fontSize: '1.5rem' }}>{avatar}</span>;
};

export const SituationsView = (_props: SituationsViewProps) => {
  const [activeSituation, setActiveSituation] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const { saveToNotebook } = useLocalStorage();

  const handleSendToToday = (situation: Situation) => {
    const reflexSide = situation.reflexVsGrounded.find(s => s.side === 'reflex');
    const groundedSide = situation.reflexVsGrounded.find(s => s.side === 'grounded');

    const practiceText = groundedSide
      ? groundedSide.items.join(' | ')
      : situation.script;

    saveToNotebook({
      id: `saved-${Date.now()}`,
      thinkerId: 'custom',
      thinkerName: situation.label,
      concept: situation.hint,
      quote: situation.script,
      anchor: 'Send to Practice',
      coreIdea: situation.perspectives[0]?.text || '',
      opposes: reflexSide?.items.join(', ') || '',
      practice: practiceText,
      fieldExample: '',
      savedAt: Date.now(),
      branch: 'connection',
      type: 'thinker'
    });
  };

  const handleCopyScript = (script: string, situationId: string) => {
    navigator.clipboard.writeText(script);
    setCopied(situationId);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSaveScript = (situation: Situation) => {
    saveToNotebook({
      id: `saved-${Date.now()}`,
      thinkerId: 'custom',
      thinkerName: `${situation.label} \u2014 Script`,
      concept: situation.hint,
      quote: situation.script,
      anchor: 'Saved Script',
      coreIdea: situation.perspectives[0]?.text || '',
      opposes: '',
      practice: situation.script,
      fieldExample: '',
      savedAt: Date.now(),
      branch: 'connection',
      type: 'thinker'
    });
  };

  if (activeSituation) {
    const situation = SITUATIONS.find(s => s.id === activeSituation);
    if (!situation) return null;

    const reflexSide = situation.reflexVsGrounded.find(s => s.side === 'reflex');
    const groundedSide = situation.reflexVsGrounded.find(s => s.side === 'grounded');
    const lenses = situationLenses[situation.id] || [];

    return (
      <>
        <article className="situation-detail">
          <header className="detail-header">
            <div className="detail-breadcrumb">
              <button className="back-btn" type="button" onClick={() => setActiveSituation(null)} aria-label="Back to all situations">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                <span>All Situations</span>
              </button>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <span className="breadcrumb-current">{situation.label}</span>
            </div>
            <h1 className="detail-title">{situation.label}</h1>
          </header>

          <div className="detail-meta">
            <p className="detail-hint">{situation.hint}</p>
            <div className="lens-pills" aria-label="Philosophical lenses">
              {lenses.map((lens, i) => (
                <span key={i} className="lens-pill">{lens}</span>
              ))}
            </div>
          </div>

          <section className="perspectives-section" aria-labelledby="perspectives-heading">
            <h2 id="perspectives-heading" className="section-heading"><span className="step-number">01</span> Perspectives</h2>
            <div className="perspectives">
              {situation.perspectives.map((perspective, i) => {
                const thinker = getThinkerById(perspective.thinker);
                return (
                  <article key={i} className="perspective-card">
                    <header className="perspective-header">
                      {thinker && (
                        <div className="mini-avatar" aria-hidden="true">
                          {getAvatarSVG(thinker.avatar)}
                        </div>
                      )}
                      <div className="perspective-meta">
                        <span className="perspective-thinker">{thinker?.shortLabel || perspective.thinker}</span>
                        {thinker && <span className="perspective-tradition">{thinker.tradition} · {thinker.era}</span>}
                      </div>
                    </header>
                    <p className="perspective-text">{perspective.text}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="shift-section" aria-labelledby="shift-heading">
            <h2 id="shift-heading" className="section-heading"><span className="step-number">02</span> Reflex vs. Grounded</h2>
            <div className="shift-grid">
              {reflexSide && (
                <div className="shift-col reflex">
                  <header className="shift-header">
                    <span className="shift-label">REFLEX</span>
                    <span className="shift-tag" aria-label="Automatic reaction">Reactive</span>
                  </header>
                  <ul className="shift-items">
                    {reflexSide.items.map((item, i) => (
                      <li key={i} className="shift-item">{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {groundedSide && (
                <div className="shift-col grounded">
                  <header className="shift-header">
                    <span className="shift-label">GROUNDED</span>
                    <span className="shift-tag" aria-label="Intentional response">Intentional</span>
                  </header>
                  <ul className="shift-items">
                    {groundedSide.items.map((item, i) => (
                      <li key={i} className="shift-item">{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          <section className="script-section" aria-labelledby="script-heading">
            <header className="script-header">
              <span className="step-number">03</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M16 2v4M8 14h8M8 18h6"/></svg>
              <span id="script-heading">Script to Use</span>
            </header>
            <blockquote className="script-text">"{situation.script}"</blockquote>
            <div className="script-actions">
              <button
                className={`btn btn-secondary ${copied === situation.id ? 'copied' : ''}`}
                type="button"
                onClick={() => handleCopyScript(situation.script, situation.id)}
                aria-label={copied === situation.id ? 'Copied to clipboard' : 'Copy script to clipboard'}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                <span>{copied === situation.id ? 'Copied' : 'Copy Script'}</span>
              </button>
              <button className="btn btn-accent" type="button" onClick={() => handleSendToToday(situation)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
                Send to Today's Practice
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => handleSaveScript(situation)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-5a2 2 0 0 1 2-2h2"/></svg>
                Save Script
              </button>
            </div>
          </section>
        </article>
      </>
    );
  }

  return (
    <>
      <header className="situations-masthead">
        <div className="masthead-content">
          <div className="masthead-text">
            <h1 className="masthead-title">Situations &amp; Scripts</h1>
            <p className="masthead-subtitle">Choose the friction you&rsquo;re in right now for grounded lenses and a word-for-word reset.</p>
          </div>
        </div>
        <hr className="masthead-rule" aria-hidden="true" />
      </header>

      <div className="situations-folio">
        <div className="situations-grid" role="list">
          {SITUATIONS.map((situation) => (
            <button
              key={situation.id}
              className="situation-card"
              type="button"
              onClick={() => setActiveSituation(situation.id)}
              role="listitem"
              aria-label={`Open ${situation.label}`}
            >
              <div className="situation-icon" aria-hidden="true">
                <AtlasIcon name={situation.id} size={22} />
              </div>
              <div className="situation-content">
                <header className="situation-header">
                  <h2 className="situation-label">{situation.label}</h2>
                  <p className="situation-hint">{situation.hint}</p>
                </header>
                <div className="situation-lenses">
                  {situationLenses[situation.id]?.slice(0, 2).map((lens, i) => (
                    <span key={i} className="lens-pill">{lens}</span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};
