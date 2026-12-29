import { useState, useCallback, useEffect } from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { Modal } from './components/Modal';
import { Toast, useToast } from './components/Toast';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TodayView } from './views/TodayView';
import { BranchesView } from './views/BranchesView';
import { SituationsView } from './views/SituationsView';
import { NotebookView } from './views/NotebookView';
import type { Tab, Entry } from './types';

const TABS: { id: Tab; label: string; shortcut: string; icon: React.ReactNode }[] = [
  {
    id: 'today',
    label: 'Today',
    shortcut: '1',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21V6M12 15a6 6 0 0 0-6-6 6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 0 6 6"/><path d="M12 11v4l3 2"/></svg>
  },
  {
    id: 'branches',
    label: 'Branches',
    shortcut: '2',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21V11M12 15L6 9M18 15L12 9M6 9L4 5M18 9L20 5"/></svg>
  },
  {
    id: 'situations',
    label: 'Situations',
    shortcut: '3',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5L13 13.5L8.5 11"/></svg>
  },
  {
    id: 'notebook',
    label: 'Notebook',
    shortcut: '4',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20V17H6.5A2.5 2.5 0 0 1 4 17.5Z"/><path d="M4 6H17M8 10H15M8 14H15M8 18H13"/></svg>
  }
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('today');
  const [branchScroll, setBranchScroll] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [modalState, setModalState] = useState({
    isOpen: false,
    entry: null as Entry | null,
    compareMode: false,
    compareEntry1: null as Entry | null,
    compareEntry2: null as Entry | null
  });
  const { toast, hideToast } = useToast();

  const handleCloseModal = useCallback(() => {
    setModalState(prev => ({ ...prev, isOpen: false, entry: null }));
  }, []);

  const handleBreadcrumbBranch = useCallback((branchKey: string | null) => {
    handleCloseModal();
    setActiveTab('branches');
    setBranchScroll(branchKey);
  }, [handleCloseModal]);

  useEffect(() => {
    if (modalState.isOpen) {
      setModalState(prev => ({ ...prev, isOpen: false, entry: null }));
    }
  }, [activeTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when typing in inputs or textareas
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key;
      if (key >= '1' && key <= '4') {
        e.preventDefault();
        const tabId: Tab | undefined = (['today', 'branches', 'situations', 'notebook'] as Tab[])[Number(key) - 1];
        if (tabId && tabId !== activeTab) setActiveTab(tabId);
      }
      if (key === 'Escape' && modalState.isOpen) {
        handleCloseModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, modalState.isOpen, handleCloseModal]);

  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
    setIsDrawerOpen(false);
  }, []);

  const handleOpenModal = useCallback((entry: Entry) => {
    setModalState(prev => ({
      ...prev,
      isOpen: true,
      entry,
      compareMode: false,
      compareEntry1: null,
      compareEntry2: null
    }));
  }, []);

  const handleCompareToggle = useCallback((enabled: boolean) => {
    setModalState(prev => ({ ...prev, compareMode: enabled }));
  }, []);

  const handleCompareSelect = useCallback((slot: 1 | 2, entry: Entry) => {
    setModalState(prev => ({
      ...prev,
      [slot === 1 ? 'compareEntry1' : 'compareEntry2']: entry
    }));
  }, []);

  const TabFallback = ({ tab }: { tab: string }) => (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
      <p>Failed to load {tab} view.</p>
      <button className="btn btn-secondary" onClick={() => window.location.reload()} style={{ marginTop: '1rem' }}>
        Reload App
      </button>
    </div>
  );

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header className="app-header" role="banner">
        <h1 className="header-title">Wisdom Tree</h1>
        <nav className="header-nav" role="navigation" aria-label="Main sections">
          {TABS.map(({ id, label, shortcut, icon }) => (
            <button
              key={id}
              className={`nav-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => handleTabChange(id)}
              role="tab"
              aria-selected={activeTab === id}
              aria-controls={`panel-${id}`}
              data-shortcut={shortcut}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <ThemeToggle />
        <button
          className="mobile-drawer-trigger"
          onClick={() => setIsDrawerOpen(true)}
          aria-label="Open sections menu"
          aria-expanded={isDrawerOpen}
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </header>

      <main id="main-content" role="main">
        <section
          className={`tab-panel ${activeTab === 'today' ? 'active' : ''}`}
          id="panel-today"
          role="tabpanel"
          aria-labelledby="today-tab"
        >
          <ErrorBoundary fallback={<TabFallback tab="Today" />}>
            <TodayView />
          </ErrorBoundary>
        </section>
        <section
          className={`tab-panel ${activeTab === 'branches' ? 'active' : ''}`}
          id="panel-branches"
          role="tabpanel"
          aria-labelledby="branches-tab"
        >
          <ErrorBoundary fallback={<TabFallback tab="Branches" />}>
            <BranchesView
              onOpenModal={handleOpenModal}
              scrollToBranch={branchScroll}
              onBranchScrolled={() => setBranchScroll(null)}
              onScrollToBranch={branch => setBranchScroll(branch)}
            />
          </ErrorBoundary>
        </section>
        <section
          className={`tab-panel ${activeTab === 'situations' ? 'active' : ''}`}
          id="panel-situations"
          role="tabpanel"
          aria-labelledby="situations-tab"
        >
          <ErrorBoundary fallback={<TabFallback tab="Situations" />}>
            <SituationsView onOpenModal={handleOpenModal} />
          </ErrorBoundary>
        </section>
        <section
          className={`tab-panel ${activeTab === 'notebook' ? 'active' : ''}`}
          id="panel-notebook"
          role="tabpanel"
          aria-labelledby="notebook-tab"
        >
          <ErrorBoundary fallback={<TabFallback tab="Notebook" />}>
            <NotebookView />
          </ErrorBoundary>
        </section>
      </main>

      <nav className="mobile-nav" role="navigation" aria-label="Mobile navigation">
        {TABS.map(({ id, label, shortcut, icon }) => (
          <button
            key={id}
            className={`mobile-nav-btn ${activeTab === id ? 'active' : ''}`}
            onClick={() => handleTabChange(id)}
            role="tab"
            aria-selected={activeTab === id}
            aria-controls={`panel-${id}`}
            data-shortcut={shortcut}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {isDrawerOpen && (
        <div
          className="mobile-drawer-overlay"
          onClick={() => setIsDrawerOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        className={`mobile-drawer-panel ${isDrawerOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Sections"
      >
        {TABS.map(({ id, label, shortcut, icon }) => (
          <button
            key={id}
            className={`mobile-drawer-btn ${activeTab === id ? 'active' : ''}`}
            onClick={() => handleTabChange(id)}
            role="tab"
            aria-selected={activeTab === id}
            aria-controls={`panel-${id}`}
            data-shortcut={shortcut}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>

      <Modal
        isOpen={modalState.isOpen}
        entry={modalState.entry}
        onClose={handleCloseModal}
        compareMode={modalState.compareMode}
        compareEntry1={modalState.compareEntry1}
        compareEntry2={modalState.compareEntry2}
        onCompareToggle={handleCompareToggle}
        onCompareSelect={handleCompareSelect}
        onBreadcrumbBranch={handleBreadcrumbBranch}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
    </>
  );
}

export default App;
