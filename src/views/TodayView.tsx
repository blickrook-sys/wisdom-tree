import { useState, useEffect } from 'react';
import { getGreeting, formatDate, getDateKey } from '../utils/dateUtils';
import { downloadQuoteCard } from '../utils/quoteCardUtils';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useTodayCard } from '../hooks/useTodayCard';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import { GlossaryTerm } from '../components/GlossaryTerm';
import { AtlasIcon } from '../components/Icons';

const ALL_ENTRIES = [...THINKERS, ...SCHOOLS];

export const TodayView = () => {
  const {
    data,
    markPracticed,
    drawAnotherCard,
    saveToNotebook,
    resetTodayCard,
    saveData
  } = useLocalStorage();

  const { entry, cardData, isNewDay, effectiveIndex } = useTodayCard(data.todayCardIndex, data.todayCardDate);

  const [isFlipped, setIsFlipped] = useState(false);
  const [streakAnimation, setStreakAnimation] = useState(false);

  useEffect(() => {
    if (isNewDay) {
      resetTodayCard();
    }
  }, [isNewDay, resetTodayCard]);

  // Reset streak to 0 when a day is missed (opened the app after skipping yesterday)
  useEffect(() => {
    if (!isNewDay || !data.lastPracticed) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = yesterday.toISOString().split('T')[0];
    const today = getDateKey();

    if (data.lastPracticed !== yesterdayKey && data.lastPracticed !== today) {
      saveData({ streak: 0 });
    }
  }, [isNewDay, data.lastPracticed, saveData]);

  const handleMarkPracticed = () => {
    markPracticed();
    setStreakAnimation(true);
    setTimeout(() => setStreakAnimation(false), 700);
  };

  const handleDrawAnother = () => {
    drawAnotherCard();
    setIsFlipped(false);
  };

  const handleSaveToNotebook = () => {
    if (!cardData) return;
    const entry = ALL_ENTRIES[effectiveIndex % ALL_ENTRIES.length];
    const savedItem = {
      id: `saved-${Date.now()}`,
      thinkerId: entry.id,
      thinkerName: cardData.name,
      concept: cardData.concept,
      quote: cardData.quote,
      anchor: cardData.anchor,
      coreIdea: cardData.coreIdea,
      opposes: cardData.opposes,
      practice: cardData.practice,
      fieldExample: cardData.fieldExample,
      savedAt: Date.now(),
      branch: cardData.branch,
      type: 'kind' in entry && entry.kind === 'school' ? 'school' as const : 'thinker' as const
    };
    saveToNotebook(savedItem);
  };

  const handleDownloadQuote = async () => {
    if (!cardData) return;
    await downloadQuoteCard({
      quote: cardData.quote,
      author: cardData.name,
      concept: cardData.concept
    });
  };

  const streakPercentage = data.streak > 0 ? Math.min((data.streak % 28) / 28, 1) : 0;

  const greeting = getGreeting();
  const today = new Date();

  if (!cardData) {
    return (
      <section className="tab-panel active" id="panel-today" role="tabpanel" aria-labelledby="today-tab">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Loading today's wisdom...</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <header className="today-masthead">
        <div className="today-masthead-row">
          <div>
            <h2 className="today-greeting">{greeting}</h2>
            <div className="today-date">{formatDate(today)}</div>
          </div>
          <span aria-hidden="true" className="today-emblem">枝</span>
        </div>
      </header>
      <hr className="today-rule" aria-hidden="true" />

      <article className="card today-specimen" aria-live="polite">
        <div
          className="specimen-flip"
          style={{ '--flip-angle': isFlipped ? '180deg' : '0deg' } as React.CSSProperties}
        >
          <section
            className="specimen-face specimen-front"
            aria-label="Today's wisdom"
            aria-hidden={isFlipped}
          >
            <div className="specimen-vignette">
              <svg viewBox="0 0 400 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
                <defs>
                  <linearGradient id="vignetteSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent-sage-light)" stopOpacity="0.4"/>
                    <stop offset="60%" stopColor="var(--accent-amber-light)" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="var(--bg-muted)" stopOpacity="0.8"/>
                  </linearGradient>
                  <radialGradient id="vignetteMist" cx="50%" cy="80%" r="70%">
                    <stop offset="0%" stopColor="var(--accent-sage)" stopOpacity="0.15"/>
                    <stop offset="100%" stopColor="var(--accent-sage)" stopOpacity="0"/>
                  </radialGradient>
                  <radialGradient id="vignetteSun" cx="20%" cy="30%" r="40%">
                    <stop offset="0%" stopColor="var(--accent-amber)" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="var(--accent-amber)" stopOpacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="400" height="140" fill="url(#vignetteSky)"/>
                <ellipse cx="80" cy="100" rx="120" ry="40" fill="url(#vignetteMist)"/>
                <ellipse cx="320" cy="30" rx="100" ry="50" fill="url(#vignetteSun)"/>
                <path d="M0,100 Q100,70 200,85 T400,80 V140 H0 Z" fill="var(--accent-sage)" opacity="0.08"/>
                <path d="M0,120 Q100,90 200,105 T400,100 V140 H0 Z" fill="var(--accent-amber)" opacity="0.05"/>
              </svg>
              <span className="vignette-caption">SPECIMEN · DAILY FOLIO</span>
            </div>
            <div className="specimen-body">
              <div className="specimen-header">
                <div className="specimen-avatar" aria-hidden="true">
                  <AtlasIcon name={entry!.id} size={56} />
                </div>
                <div className="specimen-meta">
                  <h2 className="specimen-name">{cardData.name}</h2>
                  <p className="specimen-concept">{cardData.concept}</p>
                </div>
              </div>
              <div className="anchor-badge"><span className="anchor-text">{cardData.anchor}</span></div>
              <blockquote className="quote-block">"{cardData.quote}"</blockquote>
              <p className="quote-attribution">Tradition: {entry!.tradition} · {entry!.era}</p>
              <div className="specimen-top-actions">
                <button className="btn btn-ghost quote-download" type="button" onClick={handleDownloadQuote}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                  Download quote card as PNG
                </button>
                <button className="flip-toggle" type="button" aria-pressed={isFlipped} onClick={() => setIsFlipped(!isFlipped)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, flexShrink: 0 }}><path d="M17 17V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v12"/><path d="M12 19v-5l-3-3"/></svg>
                  Flip to Field Notes
                </button>
              </div>

              <div className="btn-group specimen-actions" role="group" aria-label="Today actions">
                <button className="btn btn-primary" type="button" onClick={handleMarkPracticed}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                  <span>Mark as Practiced</span>
                </button>
                <button className="btn btn-secondary" type="button" onClick={handleDrawAnother}>
                  <svg className="rotate-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36a9 9 0 0 0 14.85-3.36"/></svg>
                  <span>Draw Another Card</span>
                </button>
                <button className="btn btn-accent" type="button" onClick={handleSaveToNotebook}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-5a2 2 0 0 1 2-2h2"/></svg>
                  <span>Save to Notebook</span>
                </button>
              </div>

              <div className={`streak-footer ${streakAnimation ? 'growth-ring-effect' : ''}`} role="status" aria-live="polite">
                <div className="growth-ring" aria-hidden="true">
                  <svg viewBox="0 0 68 68">
                    <circle
                      className="growth-arc"
                      cx="34"
                      cy="34"
                      r="30"
                      strokeDasharray="188.5"
                      strokeDashoffset={188.5 * (1 - streakPercentage)}
                    />
                    <circle className="growth-center" cx="34" cy="34" r="3" />
                    <path className="growth-leaf" d="M34 54V20m0 17c-9 0-13-5-13-12 8 0 13 6 13 12Zm0-8c8 0 13-6 13-12-8 0-13 6-13 12Z" />
                  </svg>
                </div>
                <div className="streak-info">
                  <span className="streak-number">{data.streak}</span>
                  <div className="streak-label">
                    Day Streak <br />
                    <span>
                      {data.streak === 0 ? 'Begin your journey today' :
                       data.streak === 1 ? 'First day — keep going' :
                       data.streak < 7 ? 'Building momentum' :
                       data.streak < 30 ? 'Strong practice forming' :
                       'Deep roots growing'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            className="specimen-face specimen-back"
            aria-label="Field notes"
            aria-hidden={!isFlipped}
          >
            <div className="fn-section">
              <span className="fn-label">Core Idea</span>
              <p className="fn-text">{cardData.coreIdea}</p>
            </div>
            <div className="fn-section">
              <span className="fn-label">What It Opposes</span>
              <p className="fn-text">{cardData.opposes}</p>
            </div>
            <div className="practice-box">
              <span className="fn-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, flexShrink: 0 }}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                Today's 1-Minute Practice
              </span>
              <p className="fn-text">{cardData.practice}</p>
            </div>
            <div className="fn-section">
              <span className="fn-label">Field Example</span>
              <p className="fn-text">{cardData.fieldExample}</p>
            </div>
            {entry?.glossaryTerms && entry.glossaryTerms.length > 0 && (
              <div className="fn-section">
                <span className="fn-label">Key Terms · Tap to Define</span>
                <div className="key-terms-inline" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                  {entry.glossaryTerms.map((term) => (
                    <GlossaryTerm key={term} term={term} />
                  ))}
                </div>
              </div>
            )}
            <div className="fn-section">
              <span className="fn-label">60-Second Reset · Breathe Slowly</span>
              <span className="breath-ring" role="img" aria-label="Slow breathing ring" style={{ width: 36, height: 36, flexShrink: 0 }} />
            </div>
            <button className="flip-toggle" type="button" aria-pressed={!isFlipped} onClick={() => setIsFlipped(!isFlipped)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, flexShrink: 0 }}><path d="M7 19v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5"/><path d="M12 5v5l3 3"/></svg>
              Back to Specimen
            </button>
          </section>
        </div>
      </article>
    </>
  );
};
