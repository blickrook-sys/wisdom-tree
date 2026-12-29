import { useMemo, useCallback, useEffect, useRef, useState } from 'react';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import type { Entry, School } from '../types';
import { AtlasIcon } from './Icons';

// ============================================================================
// Types
// ============================================================================

type Realm = 'philosophers' | 'psychologists' | 'schools';
type SelectionKind = 'thinker' | 'school';

interface MapNode {
  id: string;
  name: string;
  label: string;
  kind: SelectionKind;
  realm: Realm;
  category: 'hub' | 'branch' | 'thinker' | 'school';
  branch?: string;
  x: number;
  y: number;
  radius: number;
  angle?: number;
  labelStagger?: number;
}

interface MapEdge {
  sourceId: string;
  targetId: string;
  type: 'pairs' | 'contrasts';
  label: string;
  structural: boolean;
}

// ============================================================================
// Constants — Kyoto Field Atlas radial layout
// viewBox 0 0 1280 860, centre hub at (640, 430)
// ============================================================================

const REALM_CONFIG: Record<Realm, { label: string; hubTitle: string }> = {
  philosophers: { label: 'Philosophers', hubTitle: 'Philosophy' },
  psychologists: { label: 'Psychologists', hubTitle: 'Psychology' },
  schools: { label: 'Schools of Thought', hubTitle: 'Schools' },
};

const BRANCHES: { id: string; label: string; angle: number }[] = [
  { id: 'meaning', label: 'Meaning & Purpose', angle: 135 },   // top-left
  { id: 'ego', label: 'Ego & Self', angle: 45 },               // top-right
  { id: 'connection', label: 'Connection & Others', angle: 225 }, // bottom-left
  { id: 'mind', label: 'Mind & Knowledge', angle: 315 },       // bottom-right
];

const VBW = 1280;
const VBH = 860;
const CX = 640;
const CY = 430;
const HUB_W = 140;
const HUB_H = 68;
const BRANCH_R = 210;
const BRANCH_CARD = 56;
const NODE_R_INNER = 280;
const NODE_R_OUTER = 370;
const NODE_RADIUS = 26;
const RING_STAGGER = 90;
// ~70px arc spacing at radius ~325 → ≈12° minimum angular step
const MIN_ANGLE_STEP = (70 / 325) * (180 / Math.PI);
const FAN_SPAN_CAP = 110;
const FRAME_MARGIN = 64;
const LABEL_STAGGER = 22;

// Strip parenthetical bloat like "(Pyrrhonian & Academic)" unless hovered
const stripParenthetical = (name: string) => name.replace(/\s*\([^)]*\)/, '').trim();

// Wrap a label into at most 2 lines, each ≤ maxChars
const wrapLabel = (text: string, maxChars = 14): string[] => {
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (trial.length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current) lines.push(current);
  return lines.length > 2 ? [lines[0], lines.slice(1).join(' ')] : lines;
};

// ============================================================================
// Component
// ============================================================================

interface ConnectionMapProps {
  realm: Realm;
  showLinks: boolean;
  activeFilter: 'all' | 'school' | 'thinker' | 'philosophers' | 'psychologists';
  searchQuery: string;
  selectedEntryId: string | null;
  onEntrySelect: (entry: Entry, kind: SelectionKind, autoSelect?: boolean) => void;
  onEntryDeselect: () => void;
  onOpenModal: (entry: Entry) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export function ConnectionMap({
  realm,
  showLinks,
  searchQuery,
  selectedEntryId,
  onEntrySelect,
  onEntryDeselect,
  onOpenModal,
  isFullscreen: isFullscreenProp = false,
  onToggleFullscreen,
}: ConnectionMapProps) {
  const [zoom, setZoom] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, panX: 0, panY: 0 });
  const [zoomPct, setZoomPct] = useState(100);
  const BASE_SCALE = 1.25;
  const isFullscreen = isFullscreenProp;

  // ============================================================================
  // Filtered data by realm
  // ============================================================================

  const realmEntries = useMemo(() => {
    switch (realm) {
      case 'philosophers':
        return THINKERS.filter(t => t.type === 'philosophers');
      case 'psychologists':
        return THINKERS.filter(t => t.type === 'psychologists');
      case 'schools':
        return SCHOOLS;
    }
  }, [realm]);

  const filteredEntries = useMemo(() => {
    return realmEntries.filter(entry => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      if (entry.name.toLowerCase().includes(q)) return true;
      if (entry.concept.toLowerCase().includes(q)) return true;
      if (entry.kind === 'school' && (entry as School).coreQuestion.toLowerCase().includes(q)) return true;
      return false;
    });
  }, [realmEntries, searchQuery]);

  // ============================================================================
  // Selected entry & connections
  // ============================================================================

  const allEntries = useMemo(() => [...THINKERS, ...SCHOOLS], []);

  const selectedEntry = useMemo(() => {
    if (!selectedEntryId) return null;
    const thinker = THINKERS.find(t => t.id === selectedEntryId);
    if (thinker) return { entry: thinker, kind: 'thinker' as const };
    const school = SCHOOLS.find(s => s.id === selectedEntryId);
    if (school) return { entry: school, kind: 'school' as const };
    return null;
  }, [selectedEntryId]);

  const connections = useMemo<{ pairs: Entry[]; contrasts: Entry[] }>(() => {
    if (!selectedEntry) return { pairs: [], contrasts: [] };
    const pairs: Entry[] = [];
    const contrasts: Entry[] = [];
    (selectedEntry.entry.connections || []).forEach(conn => {
      const target = allEntries.find(e => e.id === conn.target);
      if (!target) return;
      if (conn.type === 'pairs') pairs.push(target);
      else contrasts.push(target);
    });
    return { pairs, contrasts };
  }, [selectedEntry, allEntries]);

  const totalLinkCount = useMemo(() => {
    if (!showLinks) return 0;
    let count = 0;
    const seen = new Set<string>();
    filteredEntries.forEach(entry => {
      (entry.connections || []).forEach(conn => {
        const target = allEntries.find(e => e.id === conn.target);
        if (!target) return;
        const targetRealm = target.kind === 'school' ? 'schools' : target.type === 'philosophers' ? 'philosophers' : 'psychologists';
        if (targetRealm !== realm) return;
        const key = [entry.id, conn.target].sort().join('-') + '-' + conn.type;
        if (!seen.has(key)) {
          seen.add(key);
          count++;
        }
      });
    });
    return count;
  }, [filteredEntries, showLinks, realm, allEntries]);

  const isSelected = useCallback((id: string) => id === selectedEntryId, [selectedEntryId]);
  const isPair = useCallback((id: string) => connections.pairs.some(p => p.id === id), [connections.pairs]);
  const isContrast = useCallback((id: string) => connections.contrasts.some(c => c.id === id), [connections.contrasts]);
  const isDimmed = useCallback((id: string) => {
    if (!selectedEntryId || !showLinks) return false;
    return !isSelected(id) && !isPair(id) && !isContrast(id);
  }, [selectedEntryId, showLinks, isPair, isContrast, isSelected]);

  // ============================================================================
  // Layout: concentric hub / branch / node rings
  // ============================================================================

  const layout = useMemo(() => {
    const nodes: MapNode[] = [];
    const structuralEdges: MapEdge[] = [];
    const relationshipEdges: MapEdge[] = [];
    const seen = new Set<string>();
    const config = REALM_CONFIG[realm];

    // Centre hub
    nodes.push({
      id: `hub-${realm}`,
      name: config.hubTitle,
      label: config.hubTitle,
      kind: 'thinker',
      realm,
      category: 'hub',
      x: CX,
      y: CY,
      radius: 0,
    });

    // Entries grouped by branch
    const entriesByBranch: Record<string, Entry[]> = {};
    filteredEntries.forEach(entry => {
      const b = entry.branch;
      if (!entriesByBranch[b]) entriesByBranch[b] = [];
      entriesByBranch[b].push(entry);
    });

    const activeBranches = BRANCHES.filter(b => (entriesByBranch[b.id] || []).length > 0);

    activeBranches.forEach(branch => {
      const rad = (branch.angle * Math.PI) / 180;
      const bx = CX + BRANCH_R * Math.cos(rad);
      const by = CY - BRANCH_R * Math.sin(rad);

      nodes.push({
        id: `branch-${branch.id}`,
        name: branch.label,
        label: branch.label,
        kind: 'thinker',
        realm,
        category: 'branch',
        branch: branch.id,
        x: bx,
        y: by,
        radius: 0,
      });

      const hubBranchKey = `hub-${realm}-branch-${branch.id}`;
      if (!seen.has(hubBranchKey)) {
        seen.add(hubBranchKey);
        structuralEdges.push({
          sourceId: `hub-${realm}`,
          targetId: `branch-${branch.id}`,
          type: 'pairs',
          label: '',
          structural: true,
        });
      }

      const branchEntries = entriesByBranch[branch.id] || [];
      const n = branchEntries.length;
      const step = n > 1 ? Math.max(MIN_ANGLE_STEP, Math.min(FAN_SPAN_CAP / (n - 1), 40)) : 0;
      const startAngle = branch.angle - (step * (n - 1)) / 2;

      branchEntries.forEach((entry, i) => {
        const a = startAngle + i * step;
        const arad = (a * Math.PI) / 180;
        // Two staggered concentric rings: even indices inner, odd indices outer (+RING_STAGGER)
        // This doubles effective angular spacing so school labels never overlap
        const ringOffset = i % 2 === 0 ? 0 : RING_STAGGER;
        let r = n > 1
          ? NODE_R_INNER + (i / (n - 1)) * (NODE_R_OUTER - NODE_R_INNER) + ringOffset
          : (NODE_R_INNER + NODE_R_OUTER) / 2;
        // Move Jung further down-left so it never overlaps the CONNECTION & OTHERS branch label
        if (entry.id === 'jung') r += 45;
        const x = CX + r * Math.cos(arad);
        const y = CY - r * Math.sin(arad);

        const isSchool = entry.kind === 'school';
        const short = (entry as { shortLabel?: string }).shortLabel;
        const displayLabel = isSchool ? stripParenthetical(entry.name) : (short || entry.name);

        nodes.push({
          id: entry.id,
          name: entry.name,
          label: displayLabel,
          kind: entry.kind as SelectionKind,
          realm,
          category: entry.kind,
          branch: branch.id,
          x,
          y,
          radius: NODE_RADIUS,
          angle: a,
          // Alternate labels left/right of the radial line so crowded branches
          // (e.g. connection with 14 schools, mind with 15) don't overlap
          labelStagger: i % 2 === 1 ? LABEL_STAGGER : 0,
        });

        const branchEntryKey = `branch-${branch.id}-${entry.id}`;
        if (!seen.has(branchEntryKey)) {
          seen.add(branchEntryKey);
          structuralEdges.push({
            sourceId: `branch-${branch.id}`,
            targetId: entry.id,
            type: 'pairs',
            label: '',
            structural: true,
          });
        }

        if (showLinks) {
          (entry.connections || []).forEach(conn => {
            const targetEntry = allEntries.find(e => e.id === conn.target);
            if (!targetEntry) return;
            const targetRealm = targetEntry.kind === 'school' ? 'schools' : targetEntry.type === 'philosophers' ? 'philosophers' : 'psychologists';
            if (targetRealm !== realm) return;
            const ck = [entry.id, conn.target].sort().join('-') + '-' + conn.type;
            if (!seen.has(ck)) {
              seen.add(ck);
              relationshipEdges.push({
                sourceId: entry.id,
                targetId: conn.target,
                type: conn.type,
                label: conn.label,
                structural: false,
              });
            }
          });
        }
      });
    });

    return { nodes, structuralEdges, relationshipEdges };
  }, [realm, filteredEntries, showLinks, allEntries]);

  const { nodes, structuralEdges, relationshipEdges } = layout;

  // All edges: structure (hub→branch→entry tree) always; relationships only when Links: On
  const allEdges = useMemo(
    () => {
    const hubBranchEdges = structuralEdges.filter(e => e.sourceId.startsWith('hub-'));
    const branchEntryEdges = structuralEdges.filter(e => !e.sourceId.startsWith('hub-'));
    return showLinks ? [...hubBranchEdges, ...branchEntryEdges, ...relationshipEdges] : hubBranchEdges;
  },
    [structuralEdges, relationshipEdges, showLinks]
  );

  // ============================================================================
  // Curved path generator (quadratic Bézier, clamped inside viewBox)
  // ============================================================================

  const getCurvedPath = useCallback(
    (
      source: { x: number; y: number },
      target: { x: number; y: number },
      sourceRadius: number,
      targetRadius: number,
      curvature = 0.3
    ): string => {
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance === 0) return '';

      const unitX = dx / distance;
      const unitY = dy / distance;

      const sx = source.x + unitX * sourceRadius;
      const sy = source.y + unitY * sourceRadius;
      const tx = target.x - unitX * targetRadius;
      const ty = target.y - unitY * targetRadius;

      const midX = (sx + tx) / 2;
      const midY = (sy + ty) / 2;
      const perpX = -unitY * distance * curvature;
      const perpY = unitX * distance * curvature;

      const cpX = Math.max(14, Math.min(VBW - 14, midX + perpX));
      const cpY = Math.max(14, Math.min(VBH - 14, midY + perpY));

      const csx = Math.max(14, Math.min(VBW - 14, sx));
      const csy = Math.max(14, Math.min(VBH - 14, sy));
      const ctx = Math.max(14, Math.min(VBW - 14, tx));
      const cty = Math.max(14, Math.min(VBH - 14, ty));

      return `M${csx.toFixed(1)},${csy.toFixed(1)} Q${cpX.toFixed(1)},${cpY.toFixed(1)} ${ctx.toFixed(1)},${cty.toFixed(1)}`;
    },
    []
  );

  // ============================================================================
  // Keyboard handlers
  // ============================================================================

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = document.activeElement;
      const isTyping = target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT'
      );
      if (isTyping) return;

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        if (onToggleFullscreen) {
          onToggleFullscreen();
        }
      }
      if (e.key === 'Escape' && isFullscreen && onToggleFullscreen) {
        onToggleFullscreen();
        setZoom(1);
        setPan({ x: 0, y: 0 });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, onToggleFullscreen]);

  // ============================================================================
  // Pan & Zoom handlers
  // ============================================================================

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y });
    e.currentTarget.setPointerCapture(e.pointerId);
  }, [pan.x, pan.y]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setPan({ x: dragStart.panX + dx, y: dragStart.panY + dy });
  }, [isDragging, dragStart]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      // Only zoom with Ctrl/Cmd, otherwise let page scroll normally
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const delta = -e.deltaY * 0.001;
      const next = Math.min(Math.max(zoom + delta, 0.5), 2);
      setZoom(next);
      setZoomPct(Math.round(next * 100));
    },
    [zoom]
  );

  // Auto-centre the map on the node bounding box with FRAME_MARGIN padding,
  // applied on realm change and on Reset. Manual pan/zoom is preserved otherwise.
  const prevRealmRef = useRef(realm);

  const computeAutoCenter = useCallback(() => {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    nodes.forEach(node => {
      const r = node.radius || 0;
      minX = Math.min(minX, node.x - r);
      maxX = Math.max(maxX, node.x + r);
      minY = Math.min(minY, node.y - r);
      maxY = Math.max(maxY, node.y + r);
    });

    // Include branch card extents
    nodes.forEach(node => {
      if (node.category === 'branch') {
        minX = Math.min(minX, node.x - BRANCH_CARD / 2 - 28);
        maxX = Math.max(maxX, node.x + BRANCH_CARD / 2 + 28);
        minY = Math.min(minY, node.y - BRANCH_CARD / 2 - 38);
        maxY = Math.max(maxY, node.y + BRANCH_CARD / 2 + 38);
      }
      // Include label extents for thinkers/schools
      if (node.category === 'thinker' || node.category === 'school') {
        const labelPad = NODE_RADIUS + 20;
        const arad = (node.angle ?? 0) * (Math.PI / 180);
        const lx = Math.cos(arad) * labelPad;
        const ly = -Math.sin(arad) * labelPad;
        const labelW = node.label.length * 8;
        minX = Math.min(minX, node.x + lx - labelW / 2, node.x - lx - labelW / 2);
        maxX = Math.max(maxX, node.x + lx + labelW / 2, node.x - lx + labelW / 2);
        minY = Math.min(minY, node.y + ly - 10, node.y - ly - 10);
        maxY = Math.max(maxY, node.y + ly + 10, node.y - ly + 10);
      }
    });

    const bboxW = maxX - minX;
    const bboxH = maxY - minY;
    const fitScale = Math.min((VBW - 2 * FRAME_MARGIN) / bboxW, (VBH - 2 * FRAME_MARGIN) / bboxH, 1);

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    // CSS transform: translate(pan) scale(s) maps local (x,y) → (s*x + s*pan.x, s*y + s*pan.y)
    // Want bbox centre at viewBox centre (CX, CY): pan.x = CX/s - centerX
    const s = fitScale * BASE_SCALE;
    return {
      pan: { x: CX / s - centerX, y: CY / s - centerY },
      zoom: fitScale,
    };
  }, [nodes]);

  useEffect(() => {
    if (prevRealmRef.current === realm) return;
    prevRealmRef.current = realm;
    const { pan, zoom } = computeAutoCenter();
    setPan(pan);
    setZoom(zoom);
    setZoomPct(Math.round(zoom * 100));
  }, [realm, computeAutoCenter]);

  // ============================================================================
  // Handlers
  // ============================================================================

  const handleEntryClick = useCallback((entry: Entry, kind: SelectionKind) => {
    onEntrySelect(entry, kind, true);
  }, [onEntrySelect]);

  const handleDeselect = useCallback(() => {
    onEntryDeselect();
  }, [onEntryDeselect]);

  const handleReset = useCallback(() => {
    const { pan, zoom } = computeAutoCenter();
    setPan(pan);
    setZoom(zoom);
    setZoomPct(Math.round(zoom * 100));
  }, [computeAutoCenter]);

  const handleZoom = (delta: number) => {
    setZoom(prev => {
      const next = Math.min(Math.max(prev + delta, 0.5), 2);
      setZoomPct(Math.round(next * 100));
      return next;
    });
  };

  // centred icon helper (AtlasIcon draws from top-left of its cell)
  const CentredIcon = ({ name, size }: { name: string; size: number }) => (
    <g transform={`translate(${-size / 2},${-size / 2})`}>
      <AtlasIcon name={name} size={size} />
    </g>
  );

  // ============================================================================
  // Render: SVG map
  // ============================================================================

  const renderMap = () => {
    const nodeMap = new Map(nodes.map(n => [n.id, n]));
    const config = REALM_CONFIG[realm];
    const isSchools = realm === 'schools';

    return (
      <svg
        ref={svgRef}
        className="concept-map-svg"
        viewBox="0 0 1280 860"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${config.label} connection map`}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          background: 'var(--bg-elevated)',
          cursor: isDragging ? 'grabbing' : 'grab',
          touchAction: 'none',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
      >
        <g
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom * BASE_SCALE})`,
            transformOrigin: 'center center',
          }}
        >
          <defs>
            <marker id="arrowhead-pairs" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <path d="M0,0 L10,3.5 L0,7 Z" fill="var(--accent-sage)" />
            </marker>
            <marker id="arrowhead-contrasts" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <path d="M0,0 L10,3.5 L0,7 Z" fill="var(--accent-amber)" />
            </marker>
          </defs>

          {/* Edges layer — rendered FIRST so links sit behind all nodes */}
          <g className="edges">
            {allEdges.map((edge, idx) => {
              const source = nodeMap.get(edge.sourceId);
              const target = nodeMap.get(edge.targetId);
              if (!source || !target) return null;

              const path = getCurvedPath(
                { x: source.x, y: source.y },
                { x: target.x, y: target.y },
                source.radius + 2,
                target.radius + 2,
                isSchools ? 0.35 : 0.3
              );
              if (!path) return null;

              const isRelated = edge.sourceId === selectedEntryId || edge.targetId === selectedEntryId;
              const baseOpacity = edge.structural ? 0.3 : edge.type === 'pairs' ? 0.55 : 0.5;
              const dimOpacity = selectedEntryId && !isRelated ? 0.12 : baseOpacity;

              return (
                <path
                  key={`${edge.sourceId}-${edge.targetId}-${edge.type}-${idx}`}
                  d={path}
                  className={`map-edge ${edge.type} ${edge.structural ? 'structure' : 'relationship'}`}
                  stroke={edge.structural ? 'var(--border-strong)' : edge.type === 'pairs' ? 'var(--accent-sage)' : 'var(--accent-amber)'}
                  strokeWidth={edge.structural ? 1.5 : isRelated ? 2.5 : 1.5}
                  strokeDasharray={edge.type === 'contrasts' ? '4 3' : 'none'}
                  opacity={dimOpacity}
                  fill="none"
                  style={{
                    filter: isRelated && !edge.structural
                      ? edge.type === 'pairs'
                        ? 'drop-shadow(0 0 4px var(--accent-sage))'
                        : 'drop-shadow(0 0 4px var(--accent-amber))'
                      : 'none',
                    transition: 'opacity 180ms ease, stroke-width 180ms ease',
                  }}
                  markerEnd={`url(#arrowhead-${edge.type})`}
                />
              );
            })}
          </g>

          {/* Nodes layer */}
          <g className="map-nodes">
            {nodes.map(node => {
              const dimmed = isDimmed(node.id);
              const highlighted = isPair(node.id) || isContrast(node.id);
              const selected = isSelected(node.id);
              const isHub = node.category === 'hub';
              const isBranch = node.category === 'branch';

              // Radially outward label offset (thinker/school nodes only)
              const arad = (node.angle ?? 0) * (Math.PI / 180);
              const labelPad = NODE_RADIUS + 20;
              // Stagger every other label perpendicular to the radial line so
              // crowded branches don't have overlapping text
              const staggerX = Math.sin(arad) * (node.labelStagger ?? 0);
              const staggerY = -Math.cos(arad) * (node.labelStagger ?? 0);
              const labelX = Math.cos(arad) * labelPad + staggerX;
              const labelY = -Math.sin(arad) * labelPad + staggerY;

              return (
                <g
                  key={node.id}
                  className="concept-node-group"
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isHub || isBranch) return;
                    const entry = (node.kind === 'thinker'
                      ? THINKERS.find(t => t.id === node.id)!
                      : SCHOOLS.find(s => s.id === node.id)!) as Entry;
                    handleEntryClick(entry, node.kind);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isHub || isBranch) return;
                      const entry = (node.kind === 'thinker'
                        ? THINKERS.find(t => t.id === node.id)!
                        : SCHOOLS.find(s => s.id === node.id)!) as Entry;
                      handleEntryClick(entry, node.kind);
                    } else if (e.key === 'Escape') {
                      handleDeselect();
                    }
                  }}
                  tabIndex={isHub || isBranch ? -1 : 0}
                  role="button"
                  aria-pressed={selected}
                  aria-label={`${node.name}${isHub ? ', hub' : isBranch ? ', branch' : ''}${selected ? ', selected' : ''}${dimmed ? ', dimmed' : ''}`}
                  style={{
                    cursor: isHub || isBranch ? 'default' : 'pointer',
                    opacity: dimmed ? 0.25 : 1,
                    transition: 'opacity 180ms ease, transform 180ms ease',
                    transformOrigin: 'center',
                  }}
                >
                  {/* Centre hub: 140×68 rounded rect + geometric icon + label */}
                  {isHub ? (
                    <g>
                      <rect
                        x={-HUB_W / 2}
                        y={-HUB_H / 2}
                        width={HUB_W}
                        height={HUB_H}
                        rx={12}
                        fill="var(--bg-elevated)"
                        stroke="var(--accent-sage)"
                        strokeWidth={1.5}
                        style={{
                          transition: 'stroke-width 180ms ease',
                        }}
                      />
                      <svg
                        x={-9}
                        y={-10}
                        width={18}
                        height={18}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--accent-sage)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0 -18 0Z" />
                        <path d="M12 3v18M3 12h18" />
                      </svg>
                      <text
                        x={0}
                        y={22}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        style={{
                          font: '700 13px var(--font-sans)',
                          letterSpacing: '0.02em',
                          fill: dimmed ? 'var(--text-faint)' : 'var(--text)',
                          pointerEvents: 'none',
                          userSelect: 'none',
                        }}
                      >
                        {node.label}
                      </text>
                    </g>
                  ) : isBranch ? (
                    <g>
                      <rect
                        x={-BRANCH_CARD / 2}
                        y={-BRANCH_CARD / 2}
                        width={BRANCH_CARD}
                        height={BRANCH_CARD}
                        rx={8}
                        fill="var(--bg-elevated)"
                        stroke="var(--border)"
                        strokeWidth={1}
                      />
                      <g transform={`translate(${-16 / 2},${-16 / 2})`}>
                        <AtlasIcon name={node.branch!} size={16} />
                      </g>
                      <text
                        x={0}
                        y={BRANCH_CARD / 2 + 24}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        style={{
                          font: '600 11px var(--font-sans)',
                          letterSpacing: '0.03em',
                          fill: dimmed ? 'var(--text-faint)' : 'var(--text)',
                          pointerEvents: 'none',
                          userSelect: 'none',
                        }}
                      >
                        {node.label}
                      </text>
                    </g>
                  ) : node.kind === 'thinker' ? (
                    <>
                      <circle
                        className="concept-node-thinker"
                        r={NODE_RADIUS}
                        fill="var(--bg-elevated)"
                        stroke="var(--accent-sage)"
                        strokeWidth={selected ? 3 : highlighted ? 2.5 : 2.5}
                        style={{
                          filter: selected
                            ? 'drop-shadow(0 0 8px var(--accent-sage))'
                            : highlighted
                              ? 'drop-shadow(0 0 5px var(--accent-sage))'
                              : 'drop-shadow(0 0 3px color-mix(in srgb, var(--accent-sage) 35%, transparent))',
                          transition: 'stroke-width 180ms ease, filter 180ms ease',
                        }}
                      />
                      <CentredIcon name={node.id} size={24} />
                      {node.label && (
                        <text
                          className="concept-node-label"
                          x={labelX}
                          y={labelY}
                          textAnchor={node.x >= CX ? 'start' : 'end'}
                          dominantBaseline="middle"
                          style={{
                            font: '600 12px var(--font-sans)',
                            fill: dimmed ? 'var(--text-faint)' : 'var(--text)',
                            pointerEvents: 'none',
                            userSelect: 'none',
                            paintOrder: 'stroke fill',
                            stroke: 'var(--bg-elevated)',
                            strokeWidth: 2,
                            strokeLinejoin: 'round',
                          }}
                        >
                          {node.label}
                        </text>
                      )}
                    </>
                  ) : (
                    <>
                      <path
                        className="concept-node-school"
                        d={`M0,${-NODE_RADIUS} L${NODE_RADIUS},0 L0,${NODE_RADIUS} L${-NODE_RADIUS},0 Z`}
                        fill="var(--bg-elevated)"
                        stroke="var(--accent-amber)"
                        strokeWidth={selected ? 3 : highlighted ? 2.5 : 2.5}
                        style={{
                          filter: selected
                            ? 'drop-shadow(0 0 8px var(--accent-amber))'
                            : highlighted
                              ? 'drop-shadow(0 0 5px var(--accent-amber))'
                              : 'drop-shadow(0 0 3px color-mix(in srgb, var(--accent-amber) 35%, transparent))',
                          transition: 'stroke-width 180ms ease, filter 180ms ease',
                        }}
                      />
                      <CentredIcon name={node.id} size={24} />
                      {node.label && (
                        <text
                          className="concept-node-label"
                          x={labelX}
                          y={labelY}
                          textAnchor={node.x >= CX ? 'start' : 'end'}
                          dominantBaseline="middle"
                          style={{
                            font: '600 12px var(--font-sans)',
                            fill: dimmed ? 'var(--text-faint)' : 'var(--text)',
                            pointerEvents: 'none',
                            userSelect: 'none',
                            paintOrder: 'stroke fill',
                            stroke: 'var(--bg-elevated)',
                            strokeWidth: 2,
                            strokeLinejoin: 'round',
                          }}
                        >
                          {wrapLabel(node.label, 16).map((line, i) => (
                            <tspan key={i} dy={i === 0 ? '-0.6em' : '1.1em'}>
                              {line}
                            </tspan>
                          ))}
                        </text>
                      )}
                    </>
                  )}

                  {/* Selection ring */}
                  {selected && !isHub && !isBranch && (
                    <circle
                      className="selection-ring"
                      r={NODE_RADIUS + 8}
                      fill="none"
                      stroke="var(--accent-sage)"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                      style={{ animation: 'pulse 2s ease-in-out infinite' }}
                    />
                  )}
                </g>
              );
            })}
          </g>
        </g>
      </svg>
    );
  };

  // ============================================================================
  // Render: Inspector card
  // ============================================================================

  const renderInspectorCard = () => {
    if (!selectedEntry) return null;

    const { entry, kind } = selectedEntry;
    const isThinker = kind === 'thinker';
    const realmLabel = isThinker ? (entry.type === 'philosophers' ? 'Philosopher' : 'Psychologist') : 'School';

    return (
      <div className="inspector-card" role="region" aria-label="Selected entry relationships">
        <button className="inspector-close" onClick={handleDeselect} aria-label="Clear selection">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="inspector-header">
          <div className="inspector-icon">
            <AtlasIcon name={entry.id} size={32} />
          </div>
          <div className="inspector-info">
            <h4 className="inspector-name">{entry.name}</h4>
            <div className="inspector-meta">
              <span className="inspector-tag">{realmLabel}</span>
              <span className="inspector-tag">{entry.tradition} · {entry.era}</span>
            </div>
          </div>
        </div>

        <p className="inspector-concept">{entry.concept}</p>

        {connections.pairs.length > 0 && (
          <div className="relationship-row">
            <span className="relationship-label">Connects (→)</span>
            <div className="relationship-targets">
              {connections.pairs.map(target => {
                const sel = isSelected(target.id);
                return (
                  <button
                    key={target.id}
                    className={`relationship-chip ${sel ? 'selected' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEntrySelect(target, target.kind as SelectionKind);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onEntrySelect(target, target.kind as SelectionKind);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={sel}
                  >
                    <span className="relationship-chip-dot" />
                    {target.name}
                    {sel && (
                      <svg
                        className="relationship-chip-check"
                        viewBox="0 0 24 24"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {connections.contrasts.length > 0 && (
          <div className="relationship-row">
            <span className="relationship-label">Contradicts (⇄)</span>
            <div className="relationship-targets">
              {connections.contrasts.map(target => {
                const sel = isSelected(target.id);
                return (
                  <button
                    key={target.id}
                    className={`relationship-chip ${sel ? 'selected' : ''} contrast`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEntrySelect(target, target.kind as SelectionKind);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onEntrySelect(target, target.kind as SelectionKind);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={sel}
                  >
                    <span className="relationship-chip-dot" />
                    {target.name}
                    {sel && (
                      <svg
                        className="relationship-chip-check"
                        viewBox="0 0 24 24"
                        width="12"
                        height="12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          className="inspector-open-btn"
          onClick={(e) => { e.stopPropagation(); onOpenModal(entry as Entry); }}
        >
          Open full card →
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    );
  };

  // ============================================================================
  // Render: Main output
  // ============================================================================

  const hasContent = filteredEntries.length > 0;

  if (isFullscreen) {
    return (
      <div className="concept-fullscreen" onClick={handleDeselect}>
        <div className="fullscreen-top-bar">
          <button
            className="fullscreen-exit-btn"
            onClick={() => { if (onToggleFullscreen) onToggleFullscreen(); setZoom(1); setPan({ x: 0, y: 0 }); }}
            aria-label="Exit fullscreen (Esc / F)"
          >
            Exit (Esc / F)
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div className="fullscreen-realm-label">{REALM_CONFIG[realm].label}</div>

          {totalLinkCount > 0 && (
            <span className="link-count-badge">
              {totalLinkCount} link{totalLinkCount !== 1 ? 's' : ''} shown
            </span>
          )}

          <div className="fullscreen-zoom-controls">
            <button
              className="zoom-btn"
              onClick={(e) => { e.stopPropagation(); handleZoom(-0.25); }}
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              className="zoom-btn"
              onClick={(e) => { e.stopPropagation(); handleZoom(0.25); }}
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              className="zoom-btn zoom-reset"
              onClick={(e) => { e.stopPropagation(); handleReset(); }}
              aria-label="Reset zoom and pan"
            >
              Reset
            </button>
            <span className="zoom-readout">{zoomPct}%</span>
          </div>
        </div>

        <div className="fullscreen-canvas">{renderMap()}</div>

        {selectedEntry && renderInspectorCard()}
      </div>
    );
  }

  return (
    <div className="connection-map-wrapper" onClick={handleDeselect}>
      <div className="map-viewport" style={{ touchAction: 'none' }}>
        {hasContent ? renderMap() : (
          <div className="map-empty-state" role="status" aria-live="polite">
            <AtlasIcon name="mind" size={48} className="empty-icon" />
            <p className="empty-message">
              {searchQuery.trim() ? `No matches for "${searchQuery}"` : 'No entries to display'}
            </p>
            {!searchQuery.trim() && (
              <button className="btn btn-ghost" onClick={handleDeselect}>
                Reset view
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
        {hasContent && (
          <div className="zoom-float">
            <button
              className="zoom-btn"
              onClick={(e) => { e.stopPropagation(); handleZoom(-0.25); }}
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              className="zoom-btn"
              onClick={(e) => { e.stopPropagation(); handleZoom(0.25); }}
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              className="zoom-btn zoom-reset"
              onClick={(e) => { e.stopPropagation(); handleReset(); }}
              aria-label="Reset zoom and pan"
            >
              Reset
            </button>
            <span className="zoom-readout">{zoomPct}%</span>
          </div>
        )}
      </div>

      {selectedEntry && renderInspectorCard()}
    </div>
  );
}

export default ConnectionMap;
