import { useState, useMemo, useCallback, useRef, useEffect, Suspense, lazy } from "react";
import { THINKERS } from "../data/thinkers";
import { SCHOOLS } from "../data/schools";
import type { Entry, Thinker, School, BranchFilter } from "../types";
import { AtlasIcon, branchLabels, branchDescriptions } from "../components/Icons";

const ConnectionMap = lazy(() =>
  import("../components/ConnectionMap").then(mod => ({ default: mod.ConnectionMap }))
);

const branchOrder = ["meaning", "ego", "connection", "mind"] as const;

type Realm = "philosophers" | "psychologists" | "schools";

const REALM_LABELS: Record<Realm, string> = {
  philosophers: "Philosophers",
  psychologists: "Psychologists",
  schools: "Schools",
};

interface BranchesViewProps {
  onOpenModal: (entry: Entry) => void;
  scrollToBranch?: string | null;
  onBranchScrolled?: () => void;
  onScrollToBranch?: (branch: string) => void;
}

export const BranchesView = ({ onOpenModal, scrollToBranch, onBranchScrolled, onScrollToBranch }: BranchesViewProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<BranchFilter>("all");
  const [realm, setRealm] = useState<Realm>("philosophers");
  const [showAllConnections, setShowAllConnections] = useState(false);
  const [selectedNode, setSelectedNode] = useState<Entry | null>(null);
  const [showLinks, setShowLinks] = useState(false);
  const [schoolSearch, setSchoolSearch] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scrollToEntryId, setScrollToEntryId] = useState<string | null>(null);
const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
const entryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Scroll to the branch section linked from a modal breadcrumb
  useEffect(() => {
    if (!scrollToBranch) return;
    const el = document.getElementById(`branch-${scrollToBranch}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onBranchScrolled?.();
    }
  }, [scrollToBranch, onBranchScrolled]);

  // Scroll to the specific directory entry clicked from the connection map
  useEffect(() => {
    if (!scrollToEntryId) return;
    const el = entryRefs.current[scrollToEntryId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('entry-scroll-target');
      setTimeout(() => el.classList.remove('entry-scroll-target'), 2000);
    }
  }, [scrollToEntryId]);

  const allEntries = useMemo(() => [...THINKERS, ...SCHOOLS] as Entry[], []);

  const filteredEntries = useMemo(() => {
    let entries = allEntries;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      entries = entries.filter((e: Entry) =>
        e.name.toLowerCase().includes(query) ||
        e.concept.toLowerCase().includes(query) ||
        (e.kind === "school" && (e as School).coreQuestion.toLowerCase().includes(query))
      );
    }
    if (activeFilter !== "all") {
      if (activeFilter === "school") entries = entries.filter((e: Entry) => e.kind === "school");
      else if (activeFilter === "thinker") entries = entries.filter((e: Entry) => e.kind === "thinker");
      else if (activeFilter === "philosophers") entries = entries.filter((e: Entry) => e.kind === "thinker" && (e as Thinker).type === "philosophers");
      else if (activeFilter === "psychologists") entries = entries.filter((e: Entry) => e.kind === "thinker" && (e as Thinker).type === "psychologists");
    }
    return entries;
  }, [searchQuery, activeFilter]);

  const thinkersByBranch = useMemo(() => {
    const grouped: Record<string, Entry[]> = { meaning: [], ego: [], connection: [], mind: [] };
    filteredEntries.forEach((entry: Entry) => {
      if (!grouped[entry.branch]) grouped[entry.branch] = [];
      grouped[entry.branch].push(entry);
    });
    return grouped;
  }, [filteredEntries]);

  const schoolsByBranch = useMemo(() => {
    const grouped: Record<string, School[]> = { meaning: [], ego: [], connection: [], mind: [] };
    SCHOOLS.forEach((school: School) => {
      if (!grouped[school.branch]) grouped[school.branch] = [];
      grouped[school.branch].push(school);
    });
    return grouped;
  }, []);

  const filteredSchoolsByBranch = useMemo(() => {
    const grouped: Record<string, School[]> = { meaning: [], ego: [], connection: [], mind: [] };
    Object.entries(schoolsByBranch).forEach(([branch, schools]) => {
      const filtered = schools.filter((school: School) => {
        if (schoolSearch.trim()) {
          const query = schoolSearch.toLowerCase().trim();
          if (!school.name.toLowerCase().includes(query) && !school.concept.toLowerCase().includes(query) && !school.coreQuestion.toLowerCase().includes(query)) return false;
        }
        if (activeFilter === "thinker" || activeFilter === "philosophers" || activeFilter === "psychologists") return false;
        return true;
      });
      grouped[branch] = filtered;
    });
    return grouped;
  }, [schoolSearch, activeFilter, schoolsByBranch]);

  const totalSchools = useMemo(() => Object.values(filteredSchoolsByBranch).flat().length, [filteredSchoolsByBranch]);
  const totalThinkers = useMemo(() => Object.values(thinkersByBranch).flat().length, [thinkersByBranch]);
  const hasVisibleContent = useMemo(() => totalThinkers > 0 || totalSchools > 0, [totalThinkers, totalSchools]);

  const handleNodeSelect = useCallback((entry: Entry, _kind: "thinker" | "school", autoSelect = false) => {
    setSelectedNode(entry);
    onScrollToBranch?.(entry.branch);
    setScrollToEntryId(entry.id);
    // Auto-select the first "Pairs well with" connection target when a node is clicked
    if (autoSelect) {
      const firstPair = entry.connections?.find(c => c.type === 'pairs');
      if (firstPair) {
        const targetEntry = allEntries.find(e => e.id === firstPair.target);
        if (targetEntry) {
          setSelectedNode(targetEntry);
        }
      }
    }
  }, [allEntries]);
  const handleNodeDeselect = useCallback(() => { setSelectedNode(null); }, []);
  const effectiveRealm = showAllConnections ? "philosophers" : realm;

  return (
    <>
      <div className="branches-header">
        <label className="archival-label" htmlFor="branchSearch">FIELD INDEX — SEARCH IDEAS</label>
        <input className="search-field" id="branchSearch" type="search" placeholder="Search schools, thinkers, or concepts…" aria-label="Search schools and thinkers" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <div className="filter-pills" role="radiogroup" aria-label="Filter branches">
          {(["all", "school", "thinker", "philosophers", "psychologists"] as BranchFilter[]).map(filter => (
            <button key={filter} className={`filter-pill ${activeFilter === filter ? "active" : ""}`} data-filter={filter} role="radio" aria-checked={activeFilter === filter} type="button" onClick={() => setActiveFilter(filter)}>
              {filter === "all" ? "All" : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Jump to section navigation */}
      <nav className="jump-nav" aria-label="Jump to branch section">
        {branchOrder.map(branch => {
          const count = (thinkersByBranch[branch] || []).length + (filteredSchoolsByBranch[branch] || []).length;
          return count > 0 ? (
            <button
              key={branch}
              className="jump-btn"
              onClick={() => {
                const el = sectionRefs.current[branch];
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {branchLabels[branch]} <span className="jump-count">({count})</span>
            </button>
          ) : null;
        })}
      </nav>

      <div className="map-card">
        <header className="map-header">
          {/* Row 1 — title + expand button */}
          <div className="map-header-row map-header-row-1">
            <div className="map-header-left">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                <AtlasIcon name="mind" size={20} />
                <div>
                  <h3 className="map-title" style={{ minWidth: 0, whiteSpace: "nowrap" }}>Connection Map</h3>
                  <p className="map-subtitle">Explore relationships between thinkers and schools</p>
                </div>
              </div>
            </div>
            <button className="expand-btn" onClick={() => setIsFullscreen(true)} aria-label="Expand to fullscreen">
              Expand<span className="keyboard-hint" aria-hidden="true"> (F)</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 21h3a2 2 0 0 0 2-2v-3M3 16l3 3M21 16l-3 3" /></svg>
            </button>
          </div>
          {/* Row 2 — realm switcher + show all + links toggle */}
          <div className="map-header-row map-header-row-2">
            <div className="map-controls-left">
              <div className="realm-switcher" role="segmented-control" aria-label="Choose realm">
                {(["philosophers", "psychologists", "schools"] as Realm[]).map(r => (
                  <button key={r} className={`realm-btn ${realm === r && !showAllConnections ? "active" : ""} ${showAllConnections ? "dimmed" : ""}`} onClick={() => { setRealm(r); setShowAllConnections(false); }}>{REALM_LABELS[r]}</button>
                ))}
              </div>
              <button className={`show-all-btn ${showAllConnections ? "active" : ""}`} onClick={() => setShowAllConnections(prev => !prev)} aria-pressed={showAllConnections}>Show All Connections</button>
            </div>
            <label className="toggle-switch"><input type="checkbox" checked={showLinks} onChange={(e) => setShowLinks(e.target.checked)} aria-label="Show relationship lines" /><span className="toggle-slider"></span><span className="toggle-label">{showLinks ? "Links: On" : "Links: Off"}</span></label>
          </div>
        </header>
        <div className="map-card-inner">
          {selectedNode && (
            <div className="inspector-bar">
              <span className="inspector-selected-badge"><span>Selected:</span> <span>{selectedNode.name}</span> <button className="inspector-close-btn" onClick={handleNodeDeselect} aria-label="Clear selection"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></span>
              <span className="inspector-realm">{REALM_LABELS[effectiveRealm]}</span>
            </div>
          )}
          <Suspense fallback={<div className="map-suspense">Loading connection map…</div>}>
            <ConnectionMap realm={effectiveRealm} showLinks={showLinks || showAllConnections} activeFilter={activeFilter} searchQuery={searchQuery} selectedEntryId={selectedNode?.id || null} onEntrySelect={handleNodeSelect} onEntryDeselect={handleNodeDeselect} onOpenModal={onOpenModal} isFullscreen={isFullscreen} onToggleFullscreen={() => setIsFullscreen(prev => !prev)} />
          </Suspense>
          <div className="map-legend" aria-label="Map legend">
            <div className="legend-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--bg-elevated)" stroke="var(--accent-sage)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ border: '1px solid var(--border)', borderRadius: '50%', display: 'block' }}>
                <circle cx="12" cy="12" r="9" />
              </svg>
              <span>Thinker</span>
            </div>
            <div className="legend-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--bg-elevated)" stroke="var(--accent-amber)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ border: '1px solid var(--border)', display: 'block' }}>
                <path d="M12,2 22,12 12,22 2,12 Z" />
              </svg>
              <span>School</span>
            </div>
            <div className="legend-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="18" height="14" viewBox="0 0 24 14" fill="none" stroke="var(--accent-sage)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <line x1="2" y1="7" x2="22" y2="7" />
              </svg>
              <span>Connects (→)</span>
            </div>
            <div className="legend-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="18" height="14" viewBox="0 0 24 14" fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3" style={{ display: 'block' }}>
                <line x1="2" y1="7" x2="22" y2="7" />
              </svg>
              <span>Contradicts (⇄)</span>
            </div>
          </div>
        </div>
      </div>

      <section className="branch-directory" aria-label="Branch directory">
        {branchOrder.map(branch => {
          const thinkers = thinkersByBranch[branch] || [];
          const schools = filteredSchoolsByBranch[branch] || [];
          const branchHasContent = thinkers.length > 0 || schools.length > 0;
          if (!branchHasContent) return null;
          return (
            <section key={branch} className="branch-section" ref={el => { sectionRefs.current[branch] = el as HTMLDivElement | null; }} id={`branch-${branch}`}>
              <header className="branch-header">
                <div className="branch-header-main">
                  <AtlasIcon name={branch} className="branch-icon" size={24} />
                  <div className="branch-title-group">
                    <h2 className="branch-title">{branchLabels[branch] || branch}</h2>
                    <p className="branch-description">{branchDescriptions[branch]}</p>
                  </div>
                </div>
                <div className="branch-counts" aria-hidden="true">
                  {thinkers.length > 0 && (<span className="count-badge"><span className="count">{thinkers.length}</span><span className="label">thinker{thinkers.length !== 1 ? "s" : ""}</span></span>)}
                  {schools.length > 0 && (<span className="count-badge"><span className="count">{schools.length}</span><span className="label">school{schools.length !== 1 ? "s" : ""}</span></span>)}
                </div>
              </header>
              {thinkers.length > 0 && (
                <div className="thinker-list" role="list" aria-label={`${branchLabels[branch]} thinkers`}>
                  {thinkers.map((thinker) => (
                    <article key={thinker.id} className="thinker-row" role="listitem" tabIndex={0} id={`entry-${thinker.id}`} ref={el => { entryRefs.current[thinker.id] = el as HTMLDivElement | null; }} onClick={() => onOpenModal(thinker)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpenModal(thinker); } }}>
                      <div className="thinker-row-avatar"><AtlasIcon name={thinker.id} size={28} /></div>
                      <div className="thinker-row-content"><h3 className="thinker-row-name">{thinker.name}</h3><p className="thinker-row-concept">{thinker.concept}</p></div>
                      <div className="thinker-row-meta"><span>{thinker.tradition}</span><span>·</span><span>{thinker.era}</span></div>
                    </article>
                  ))}
                </div>
              )}
              {schools.length > 0 && (
                <div className="schools-accordion" role="region" aria-label={`${branchLabels[branch]} schools`}>
                  {schools.map(school => (
                    <details key={school.id} className="school-item" id={`entry-${school.id}`} ref={el => { entryRefs.current[school.id] = el as HTMLDivElement | null; }}>
                      <summary><AtlasIcon name={school.id} size={18} className="school-icon" /><span>{school.name}</span><div className="accordion-toggle"><AtlasIcon name="accordion" size={18} /></div></summary>
                      <div className="school-content"><p className="school-concept">{school.concept}</p><p className="school-question">{school.coreQuestion}</p>{school.quote && (<blockquote className="school-quote">"{school.quote}"</blockquote>)}<button className="school-link" onClick={(e) => { e.stopPropagation(); onOpenModal(school as unknown as Entry); }}>Open details<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg></button></div>
                    </details>
                  ))}
                </div>
              )}
              {(searchQuery.trim() || schoolSearch.trim()) && !branchHasContent && (
                <div className="empty-state"><AtlasIcon name="mind" size={48} className="empty-icon" /><p className="empty-message">No matches for <strong>"{searchQuery || schoolSearch}"</strong> in {branchLabels[branch]}</p><button className="btn btn-ghost" onClick={() => { setSearchQuery(""); setSchoolSearch(""); }}>Clear search<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></div>
              )}
            </section>
          );
        })}

        {!hasVisibleContent && !searchQuery.trim() && !schoolSearch.trim() && (
          <div className="empty-state global"><AtlasIcon name="mind" size={64} className="empty-icon" /><h3 className="empty-title">No entries found</h3><p className="empty-message">Try adjusting your filter or search terms</p><button className="btn btn-secondary" onClick={() => { setActiveFilter("all"); setSearchQuery(""); setSchoolSearch(""); }}>Reset all filters<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></div>
        )}
      </section>
    </>
  );
};

export default BranchesView;
