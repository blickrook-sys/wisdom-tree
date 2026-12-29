import { useState, useMemo, useRef, useEffect } from 'react';
import { exportToJSON, importFromJSON } from '../utils/exportUtils';
import { downloadQuoteCard } from '../utils/quoteCardUtils';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { SavedItem } from '../types';

export const NotebookView = () => {
  const {
    data,
    deleteSavedItem,
    addReflection,
    addCustomLesson,
    importData,
    exportData
  } = useLocalStorage();

  const [activeNotebookTab, setActiveNotebookTab] = useState<'saved' | 'reflection' | 'custom'>('saved');
  const [notebookSearch, setNotebookSearch] = useState('');
  const [reflectionInput, setReflectionInput] = useState('');
  const [customForm, setCustomForm] = useState({
    title: '',
    quote: '',
    opposes: '',
    practice: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const savedTabRef = useRef<HTMLButtonElement>(null);
  const reflectionTabRef = useRef<HTMLButtonElement>(null);
  const customTabRef = useRef<HTMLButtonElement>(null);

  const allSavedItems = useMemo(() => data.savedItems, [data.savedItems]);

  const filteredSavedItems = useMemo(() => {
    if (!notebookSearch.trim()) return allSavedItems;
    const query = notebookSearch.toLowerCase().trim();
    return allSavedItems.filter(item =>
      item.thinkerName.toLowerCase().includes(query) ||
      item.quote.toLowerCase().includes(query) ||
      item.concept.toLowerCase().includes(query) ||
      item.anchor.toLowerCase().includes(query)
    );
  }, [allSavedItems, notebookSearch]);

  const allReflections = useMemo(() => data.reflections, [data.reflections]);

  const filteredReflections = useMemo(() => {
    if (!notebookSearch.trim()) return allReflections;
    const query = notebookSearch.toLowerCase().trim();
    return allReflections.filter(item =>
      item.text.toLowerCase().includes(query)
    );
  }, [allReflections, notebookSearch]);

  const allCustomLessons = useMemo(() => data.customLessons, [data.customLessons]);

  const filteredCustomLessons = useMemo(() => {
    if (!notebookSearch.trim()) return allCustomLessons;
    const query = notebookSearch.toLowerCase().trim();
    return allCustomLessons.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.quote.toLowerCase().includes(query) ||
      item.opposes.toLowerCase().includes(query) ||
      item.practice.toLowerCase().includes(query)
    );
  }, [allCustomLessons, notebookSearch]);

  const savedCount = allSavedItems.length;
  const reflectionCount = allReflections.length;
  const customCount = allCustomLessons.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const order: ('saved' | 'reflection' | 'custom')[] = ['saved', 'reflection', 'custom'];
        const idx = order.indexOf(activeNotebookTab);
        const next = order[(idx - 1 + order.length) % order.length];
        setActiveNotebookTab(next);
        if (next === 'saved') savedTabRef.current?.focus();
        if (next === 'reflection') reflectionTabRef.current?.focus();
        if (next === 'custom') customTabRef.current?.focus();
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const order: ('saved' | 'reflection' | 'custom')[] = ['saved', 'reflection', 'custom'];
        const idx = order.indexOf(activeNotebookTab);
        const next = order[(idx + 1) % order.length];
        setActiveNotebookTab(next);
        if (next === 'saved') savedTabRef.current?.focus();
        if (next === 'reflection') reflectionTabRef.current?.focus();
        if (next === 'custom') customTabRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeNotebookTab]);

  const handleSaveReflection = () => {
    if (!reflectionInput.trim()) return;
    addReflection(reflectionInput.trim());
    setReflectionInput('');
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customForm.title.trim() || !customForm.quote.trim()) return;
    addCustomLesson(customForm);
    setCustomForm({ title: '', quote: '', opposes: '', practice: '' });
  };

  const handleExport = () => {
    const exportDataObj = exportData();
    exportToJSON(exportDataObj);
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const imported = await importFromJSON(file);
    if (imported) {
      importData(imported);
      e.target.value = '';
    }
  };

  const handleDownloadQuote = async (item: SavedItem) => {
    await downloadQuoteCard({
      quote: item.quote,
      author: item.thinkerName,
      concept: item.concept
    });
  };

  const handleDeleteSaved = (id: string) => {
    if (id.startsWith('preloaded-')) return;
    deleteSavedItem(id);
  };

  return (
    <>
      <label className="archival-label" htmlFor="notebookSearch">ARCHIVE · SEARCH SAVED NOTES</label>
      <input
        className="search-field"
        id="notebookSearch"
        type="search"
        placeholder="Search quotes, notes, or lessons…"
        aria-label="Search notebook"
        value={notebookSearch}
        onChange={(e) => setNotebookSearch(e.target.value)}
      />

      <div className="notebook-header">
        <div className="notebook-title">BOUND LEDGER · SAVED NOTES</div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-secondary" type="button" onClick={handleExport}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M8 11l4 4 4-4M5 17v4h14v-4"/></svg>
            Export / Backup JSON
          </button>
          <button className="btn btn-secondary" type="button" onClick={handleImport}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Import JSON
          </button>
          <input type="file" ref={fileInputRef} accept=".json" onChange={handleFileChange} style={{ display: 'none' }} />
        </div>
      </div>

      <div className="notebook-tabs" role="tablist" aria-label="Notebook sections">
        <button
          className={`notebook-tab ${activeNotebookTab === 'saved' ? 'active' : ''}`}
          data-notebook="saved"
          id="nb-tab-saved"
          ref={savedTabRef}
          role="tab"
          aria-selected={activeNotebookTab === 'saved'}
          type="button"
          onClick={() => setActiveNotebookTab('saved')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-5a2 2 0 0 1 2-2h2"/></svg>
          Saved <span className="tab-count">{savedCount}</span>
        </button>
        <button
          className={`notebook-tab ${activeNotebookTab === 'reflection' ? 'active' : ''}`}
          data-notebook="reflection"
          id="nb-tab-reflection"
          ref={reflectionTabRef}
          role="tab"
          aria-selected={activeNotebookTab === 'reflection'}
          type="button"
          onClick={() => setActiveNotebookTab('reflection')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M16 2v4M8 14h8M8 18h6"/></svg>
          Reflection <span className="tab-count">{reflectionCount}</span>
        </button>
        <button
          className={`notebook-tab ${activeNotebookTab === 'custom' ? 'active' : ''}`}
          data-notebook="custom"
          id="nb-tab-custom"
          ref={customTabRef}
          role="tab"
          aria-selected={activeNotebookTab === 'custom'}
          type="button"
          onClick={() => setActiveNotebookTab('custom')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M4 12h16M12 6v6M12 15v3"/></svg>
          Custom <span className="tab-count">{customCount}</span>
        </button>
      </div>

      <div className={`notebook-panel ${activeNotebookTab === 'saved' ? 'active' : ''}`} id="nb-saved" role="tabpanel" hidden={activeNotebookTab !== 'saved'}>
        {filteredSavedItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 48, height: 48 }}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-5a2 2 0 0 1 2-2h2"/></svg>
            </div>
            <h3 className="empty-state-title">Nothing saved yet</h3>
            <p className="empty-state-text">Save cards from Today or Branches to build your personal collection.</p>
          </div>
        ) : (
          filteredSavedItems.map((item) => (
            <article key={item.id} className="saved-item">
              <div className="saved-header">
                <div>
                  <div className="saved-thinker">{item.thinkerName}</div>
                  <div className="saved-date">Saved {new Date(item.savedAt).toLocaleDateString()}</div>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteSaved(item.id)}
                  aria-label={`Delete ${item.thinkerName}`}
                  type="button"
                  disabled={item.id.startsWith('preloaded-')}
                  style={{ opacity: item.id.startsWith('preloaded-') ? 0.3 : 1, cursor: item.id.startsWith('preloaded-') ? 'not-allowed' : 'pointer' }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
              <blockquote className="saved-quote">"{item.quote}"</blockquote>
              <p className="saved-practice">{item.practice}</p>
              <button className="btn btn-ghost quote-download" type="button" onClick={() => handleDownloadQuote(item)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                Download quote card
              </button>
            </article>
          ))
        )}
      </div>

      <div className={`notebook-panel ${activeNotebookTab === 'reflection' ? 'active' : ''}`} id="nb-reflection" role="tabpanel" hidden={activeNotebookTab !== 'reflection'}>
        <div className="reflection-box">
          <label htmlFor="reflectionInput" className="section-label">What went well with someone today, or what do I want to reset tomorrow?</label>
          <textarea
            className="reflection-textarea"
            id="reflectionInput"
            placeholder="One line is enough..."
            value={reflectionInput}
            onChange={(e) => setReflectionInput(e.target.value)}
            rows={4}
          />
          <div className="reflection-meta">
            <span id="reflectionCount">{filteredReflections.length} entries</span>
            <button className="btn btn-primary" id="btnSaveReflection" type="button" onClick={handleSaveReflection} disabled={!reflectionInput.trim()}>Save</button>
          </div>
          <div className="reflection-history">
            {filteredReflections.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center', padding: '2rem' }}>No reflections yet. Your first entry starts the record.</p>
            ) : (
              filteredReflections.map((entry) => (
                <div key={entry.id} className="reflection-entry">
                  <div className="reflection-entry-date">{new Date(entry.date).toLocaleDateString()} {new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  <div className="reflection-entry-text">{entry.text}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className={`notebook-panel ${activeNotebookTab === 'custom' ? 'active' : ''}`} id="nb-custom" role="tabpanel" hidden={activeNotebookTab !== 'custom'}>
        <form className="custom-form" id="customForm" onSubmit={handleCustomSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="customTitle">Title / Thinker</label>
            <input
              type="text"
              id="customTitle"
              placeholder="e.g., Absolute Regression — Letting Go"
              required
              maxLength={100}
              value={customForm.title}
              onChange={(e) => setCustomForm(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>
          <div className="form-field">
            <label htmlFor="customQuote">Quote or Lesson</label>
            <textarea
              id="customQuote"
              placeholder="The exact words that struck you..."
              required
              maxLength={1000}
              value={customForm.quote}
              onChange={(e) => setCustomForm(prev => ({ ...prev, quote: e.target.value }))}
              rows={4}
            />
          </div>
          <div className="form-field">
            <label htmlFor="customOpposes">What It Opposes</label>
            <input
              type="text"
              id="customOpposes"
              placeholder="e.g., Holding onto past versions of yourself"
              maxLength={200}
              value={customForm.opposes}
              onChange={(e) => setCustomForm(prev => ({ ...prev, opposes: e.target.value }))}
            />
          </div>
          <div className="form-field">
            <label htmlFor="customPractice">1-Minute Practice Tip</label>
            <input
              type="text"
              id="customPractice"
              placeholder="e.g., When regret rises, name one thing you did right today"
              maxLength={200}
              value={customForm.practice}
              onChange={(e) => setCustomForm(prev => ({ ...prev, practice: e.target.value }))}
            />
          </div>
          <button className="btn btn-primary" type="submit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-5a2 2 0 0 1 2-2h2"/></svg>
            Save Custom Lesson
          </button>
        </form>

        <div className="custom-lessons">
          {filteredCustomLessons.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width: 48, height: 48 }}><path d="M12 3v18M4 12h16M12 6v6M12 15v3"/></svg>
              </div>
              <h3 className="empty-state-title">No custom lessons yet</h3>
              <p className="empty-state-text">Create your own lessons from insights that resonate with you.</p>
            </div>
          ) : (
            filteredCustomLessons.map((lesson) => (
              <article key={lesson.id} className="custom-lesson">
                <div className="lesson-title">{lesson.title}</div>
                <blockquote className="lesson-quote">"{lesson.quote}"</blockquote>
                {(lesson.opposes || lesson.practice) && (
                  <div className="lesson-meta">
                    {lesson.opposes && <span>Opposes: {lesson.opposes}</span>}
                    {lesson.practice && <span style={{ marginLeft: '1rem' }}>Practice: {lesson.practice}</span>}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </>
  );
};
