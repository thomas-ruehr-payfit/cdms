/**
 * Variation F — Wide directory + collapsible review panel
 *
 * LEFT (flex) — Primary: parameter directory
 *   Large search bar scanning table name, row key, AND row value.
 *   Normal mode: table list with columns Parameter · Category · Review · Open.
 *   Search mode: flat hit list formatted as "Table / Key : value unit".
 *   Category chips: All | Légal | Conventionnel.
 *
 * RIGHT (320px open / 40px collapsed) — Secondary: review notification center.
 *   Collapsible, open by default.
 *   Each card: table, key→diff, proposer, date + "Review →" button.
 *   "Review →" opens a detail overlay with Accept / Reject.
 */

import { useState, useMemo } from 'react';
import { tables, type DataTable, type TableRow } from '../../mockData';

const WIDTH = 1440;
const HEIGHT = 800;
const PANEL_OPEN_WIDTH = 320;
const PANEL_CLOSED_WIDTH = 40;

function pendingRows(t: DataTable) {
  return t.rows.filter((r) => r.pendingChange?.status === 'pending');
}

const allPendingItemsInitial = tables
  .flatMap((t) => pendingRows(t).map((r) => ({ table: t, row: r })))
  .sort((a, b) =>
    new Date(b.row.pendingChange!.date).getTime() - new Date(a.row.pendingChange!.date).getTime()
  );

type PendingItem = (typeof allPendingItemsInitial)[number];

// ── Table view ─────────────────────────────────────────────────────────────
function TableView({ table, onBack }: { table: DataTable; onBack: () => void }) {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  function startEdit(row: TableRow) { setEditingRowId(row.id); setEditValue(drafts[row.id] ?? row.value); }
  function commit(rowId: string) { setDrafts((p) => ({ ...p, [rowId]: editValue })); setEditingRowId(null); }
  const hasDraft = Object.keys(drafts).length > 0;

  const sortedRows = [...table.rows].sort((a, b) =>
    (a.pendingChange?.status === 'pending' ? 0 : 1) - (b.pendingChange?.status === 'pending' ? 0 : 1)
  );

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ height: 44, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-3)', flexShrink: 0, background: 'var(--gray-1)' }}>
        <button onClick={onBack} style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)', border: 'var(--border)', padding: '3px 10px', background: 'var(--gray-0)' }}>← All tables</button>
        <span style={{ color: 'var(--gray-3)' }}>/</span>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
        <span style={{ color: 'var(--gray-3)' }}>/</span>
        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-8)' }}>{table.name}</span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.rows.length} values</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 90px 72px', padding: '0 var(--sp-5)', height: 32, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-1)', flexShrink: 0 }}>
        {['Key', 'Value', 'Unit', ''].map((h) => (
          <span key={h} style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{h}</span>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {sortedRows.map((row) => {
          const isEditing = editingRowId === row.id;
          const hasPending = row.pendingChange?.status === 'pending';
          const draft = drafts[row.id];
          return (
            <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '1fr 140px 90px 72px', padding: '0 var(--sp-5)', height: 42, alignItems: 'center', borderBottom: 'var(--border)', background: isEditing ? 'var(--accent-light)' : hasPending ? 'var(--gray-1)' : 'var(--gray-0)' }}>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {row.key}{hasPending && <span style={{ marginLeft: 6, fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700 }}>● pending</span>}
              </span>
              {isEditing
                ? <input autoFocus value={editValue} onChange={(e) => setEditValue(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') commit(row.id); if (e.key === 'Escape') setEditingRowId(null); }} style={{ border: '1px solid var(--accent)', outline: 'none', padding: '2px 6px', fontSize: 'var(--text-sm)', width: '90%', fontWeight: 600 }} />
                : <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)' }}>{draft ?? row.value}{draft && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', fontWeight: 400, marginLeft: 4 }}>(draft)</span>}</span>}
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{row.unit ?? ''}</span>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {isEditing
                  ? <button onClick={() => commit(row.id)} style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-0)', background: 'var(--accent)', border: 'none', padding: '2px 8px', fontWeight: 600 }}>OK</button>
                  : <button onClick={() => startEdit(row)} style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', border: 'var(--border)', padding: '2px 8px', background: 'var(--gray-0)' }}>Edit</button>}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ height: 48, borderTop: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 var(--sp-5)', gap: 'var(--sp-3)', flexShrink: 0, background: 'var(--gray-1)' }}>
        <button disabled={!hasDraft} style={{ border: 'var(--border)', padding: '5px 16px', fontSize: 'var(--text-sm)', color: hasDraft ? 'var(--gray-8)' : 'var(--gray-3)', background: 'var(--gray-0)' }}>Save draft</button>
        <button disabled={!hasDraft} style={{ border: hasDraft ? '1px solid var(--accent)' : 'var(--border)', padding: '5px 16px', fontSize: 'var(--text-sm)', fontWeight: 600, color: hasDraft ? 'var(--gray-0)' : 'var(--gray-3)', background: hasDraft ? 'var(--accent)' : 'var(--gray-1)' }}>Propose change</button>
      </div>
    </div>
  );
}

// ── Review detail overlay ──────────────────────────────────────────────────
function ReviewOverlay({
  item,
  onClose,
  onAccept,
  onReject,
}: {
  item: PendingItem;
  onClose: () => void;
  onAccept: () => void;
  onReject: () => void;
}) {
  const c = item.row.pendingChange!;
  return (
    <>
      {/* Backdrop — click to close */}
      <div
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, zIndex: 10 }}
      />
      {/* Panel */}
      <div style={{
        position: 'absolute', top: 0, right: 0, bottom: 0,
        width: 400, zIndex: 20,
        background: 'var(--gray-0)', borderLeft: '2px solid var(--gray-3)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ height: 48, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-3)', flexShrink: 0, background: 'var(--gray-1)' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-5)' }}>Review change</div>
          </div>
          <button onClick={onClose} style={{ fontSize: 16, color: 'var(--gray-5)', border: 'none', background: 'none', cursor: 'pointer', padding: '0 4px' }}>×</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--sp-5)' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-2)', marginBottom: 'var(--sp-4)' }}>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)' }}>{item.table.category}</span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)' }}>/</span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-6)', fontWeight: 600 }}>{item.table.name}</span>
          </div>

          {/* Parameter label */}
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-5)', marginBottom: 'var(--sp-2)' }}>Parameter</div>
          <div style={{ fontSize: 'var(--text-md)', fontWeight: 700, color: 'var(--gray-8)', marginBottom: 'var(--sp-4)', paddingBottom: 'var(--sp-4)', borderBottom: 'var(--border)' }}>
            {item.row.key}
          </div>

          {/* Diff block */}
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-5)', marginBottom: 'var(--sp-3)' }}>Proposed change</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', marginBottom: 'var(--sp-4)', padding: 'var(--sp-4)', background: 'var(--gray-1)', border: 'var(--border)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', marginBottom: 4 }}>Current</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--gray-4)', textDecoration: 'line-through' }}>
                {c.currentValue}
                {item.row.unit && <span style={{ fontSize: 'var(--text-sm)', fontWeight: 400, marginLeft: 4 }}>{item.row.unit}</span>}
              </div>
            </div>
            <div style={{ fontSize: 22, color: 'var(--gray-4)' }}>→</div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700, marginBottom: 4 }}>Proposed</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent)' }}>
                {c.proposedValue}
                {item.row.unit && <span style={{ fontSize: 'var(--text-sm)', fontWeight: 400, color: 'var(--gray-5)', marginLeft: 4 }}>{item.row.unit}</span>}
              </div>
            </div>
          </div>

          {/* Meta */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--sp-3)', marginBottom: 'var(--sp-3)' }}>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', marginBottom: 2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Proposed by</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-8)', fontWeight: 600 }}>{c.proposedBy}</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', marginBottom: 2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Date</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-8)' }}>{c.date}</div>
            </div>
          </div>

          {/* Note */}
          <div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', marginBottom: 4, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Note</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-7)', fontStyle: 'italic', padding: 'var(--sp-3)', background: 'var(--gray-1)', border: 'var(--border)' }}>
              {c.note}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ padding: 'var(--sp-4) var(--sp-5)', borderTop: 'var(--border)', display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)', flexShrink: 0, background: 'var(--gray-1)' }}>
          <button
            onClick={onAccept}
            style={{ width: '100%', padding: '10px', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-0)', background: 'var(--accent)', border: '1px solid var(--accent)', cursor: 'pointer' }}
          >
            Accept change
          </button>
          <button
            onClick={onReject}
            style={{ width: '100%', padding: '9px', fontSize: 'var(--text-sm)', color: 'var(--gray-6)', background: 'var(--gray-0)', border: 'var(--border)', cursor: 'pointer' }}
          >
            Reject
          </button>
        </div>
      </div>
    </>
  );
}

// ── Variation F ────────────────────────────────────────────────────────────
export default function VariationF() {
  const [activeTable, setActiveTable] = useState<DataTable | null>(null);
  const [hoveredTableId, setHoveredTableId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(allPendingItemsInitial.length > 0);
  const [pendingItems, setPendingItems] = useState<PendingItem[]>(allPendingItemsInitial);
  const [reviewingItem, setReviewingItem] = useState<PendingItem | null>(null);

  const panelWidth = panelOpen ? PANEL_OPEN_WIDTH : PANEL_CLOSED_WIDTH;

  // ── Search logic ────────────────────────────────────────────────────────
  // Returns either table-level results or row-level hits depending on match type
  const searchResults = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return null;

    type RowHit = { table: DataTable; row: TableRow };
    type TableHit = { table: DataTable };
    const rowHits: RowHit[] = [];
    const tableHits: TableHit[] = [];

    tables.forEach((t) => {
      const matchCat = !catFilter || t.category === catFilter;
      if (!matchCat) return;

      const tableNameMatch = t.name.toLowerCase().includes(q);
      const matchingRows = t.rows.filter(
        (r) => r.key.toLowerCase().includes(q) || r.value.toLowerCase().includes(q)
      );

      if (matchingRows.length > 0) {
        matchingRows.forEach((r) => rowHits.push({ table: t, row: r }));
      } else if (tableNameMatch) {
        tableHits.push({ table: t });
      }
    });

    return { rowHits, tableHits };
  }, [search, catFilter]);

  // ── Filtered table list (normal mode) ───────────────────────────────────
  const filteredTables = useMemo(() => {
    if (searchResults) return [];
    return tables.filter((t) => !catFilter || t.category === catFilter);
  }, [searchResults, catFilter]);

  function dismissItem(rowId: string) {
    setPendingItems((prev) => {
      const remaining = prev.filter((i) => i.row.id !== rowId);
      if (remaining.length === 0) setPanelOpen(false);
      return remaining;
    });
    setReviewingItem(null);
  }

  if (activeTable) {
    return (
      <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ height: 48, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', flexShrink: 0 }}>
          <span style={{ fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--gray-8)' }}>CDMS</span>
        </div>
        <TableView table={activeTable} onBack={() => setActiveTable(null)} />
      </div>
    );
  }

  const isSearching = !!searchResults;
  const totalHits = searchResults
    ? searchResults.rowHits.length + searchResults.tableHits.length
    : 0;

  return (
    <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Global top bar */}
      <div style={{ height: 48, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-4)', flexShrink: 0 }}>
        <span style={{ fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--gray-8)' }}>CDMS</span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>
          {tables.length} tables &nbsp;·&nbsp;
          <span style={{ color: pendingItems.length > 0 ? 'var(--accent)' : 'var(--gray-5)', fontWeight: pendingItems.length > 0 ? 600 : 400 }}>
            {pendingItems.length} pending review
          </span>
        </span>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* ── LEFT: Table directory ─────────────────────────────────────── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRight: '2px solid var(--gray-2)', minWidth: 0 }}>

          {/* Search + filter */}
          <div style={{ padding: 'var(--sp-4) var(--sp-5)', borderBottom: 'var(--border)', background: 'var(--gray-0)', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', border: isSearching ? '2px solid var(--accent)' : '2px solid var(--gray-3)', height: 40, padding: '0 var(--sp-4)', gap: 'var(--sp-3)', marginBottom: 'var(--sp-3)' }}>
              <span style={{ fontSize: 16, color: isSearching ? 'var(--accent)' : 'var(--gray-4)' }}>⌕</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tables, parameters, values…"
                style={{ border: 'none', outline: 'none', flex: 1, fontSize: 'var(--text-md)', color: 'var(--gray-8)', background: 'transparent' }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ color: 'var(--gray-4)', fontSize: 16, background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
              )}
            </div>
            <div style={{ display: 'flex', gap: 'var(--sp-2)', alignItems: 'center' }}>
              {[{ label: 'All', value: null }, { label: 'Légal', value: 'Légal' }, { label: 'Conventionnel', value: 'Conventionnel' }].map(({ label, value }) => (
                <button
                  key={label}
                  onClick={() => setCatFilter(catFilter === value ? null : value)}
                  style={{ border: catFilter === value ? '1px solid var(--accent)' : 'var(--border)', padding: '3px 12px', fontSize: 'var(--text-sm)', color: catFilter === value ? 'var(--accent)' : 'var(--gray-6)', background: catFilter === value ? 'var(--accent-light)' : 'var(--gray-1)', fontWeight: catFilter === value ? 700 : 400 }}
                >
                  {label}
                </button>
              ))}
              <span style={{ marginLeft: 'auto', fontSize: 'var(--text-sm)', color: 'var(--gray-4)' }}>
                {isSearching
                  ? <><strong style={{ color: 'var(--gray-7)' }}>{totalHits}</strong> result{totalHits !== 1 ? 's' : ''}</>
                  : <><strong style={{ color: 'var(--gray-7)' }}>{filteredTables.length}</strong> of {tables.length} tables</>}
              </span>
            </div>
          </div>

          {/* ── SEARCH MODE ── */}
          {isSearching ? (
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {totalHits === 0 && (
                <div style={{ padding: 'var(--sp-6)', textAlign: 'center', color: 'var(--gray-4)', fontSize: 'var(--text-sm)' }}>No results for "{search}".</div>
              )}

              {/* Row-level hits: "Table / Key : value unit" */}
              {searchResults!.rowHits.length > 0 && (
                <>
                  <div style={{ padding: 'var(--sp-2) var(--sp-5)', background: 'var(--gray-1)', borderBottom: 'var(--border)' }}>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-5)' }}>
                      Values — {searchResults!.rowHits.length} match{searchResults!.rowHits.length !== 1 ? 'es' : ''}
                    </span>
                  </div>
                  {searchResults!.rowHits.map(({ table, row }) => (
                    <div
                      key={`${table.id}-${row.id}`}
                      onClick={() => setActiveTable(table)}
                      style={{ display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', height: 44, borderBottom: 'var(--border)', background: 'var(--gray-0)', cursor: 'pointer' }}
                    >
                      <div style={{ flex: 1, display: 'flex', alignItems: 'baseline', gap: 'var(--sp-2)', overflow: 'hidden' }}>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', flexShrink: 0 }}>{table.name}</span>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)', flexShrink: 0 }}>/</span>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-7)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.key}</span>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', flexShrink: 0 }}>:</span>
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-8)', flexShrink: 0 }}>{row.value}</span>
                        {row.unit && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', flexShrink: 0 }}>{row.unit}</span>}
                        {row.pendingChange?.status === 'pending' && (
                          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700, flexShrink: 0 }}>● pending</span>
                        )}
                      </div>
                    </div>
                  ))}
                </>
              )}

              {/* Table-name hits (no row match found) */}
              {searchResults!.tableHits.length > 0 && (
                <>
                  <div style={{ padding: 'var(--sp-2) var(--sp-5)', background: 'var(--gray-1)', borderBottom: 'var(--border)', borderTop: searchResults!.rowHits.length > 0 ? '2px solid var(--gray-2)' : 'none' }}>
                    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-5)' }}>
                      Tables — {searchResults!.tableHits.length} match{searchResults!.tableHits.length !== 1 ? 'es' : ''}
                    </span>
                  </div>
                  {searchResults!.tableHits.map(({ table }) => {
                    const pending = pendingRows(table).length;
                    return (
                      <div
                        key={table.id}
                        onClick={() => setActiveTable(table)}
                        style={{ display: 'grid', gridTemplateColumns: '1fr 140px 100px', padding: '0 var(--sp-5)', height: 52, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-0)', cursor: 'pointer' }}
                      >
                        <div>
                          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)' }}>{table.name}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', marginTop: 2 }}>{table.rows.slice(0, 3).map((r) => r.key).join(' · ')}{table.rows.length > 3 ? '…' : ''}</div>
                        </div>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
                        <span>
                          {pending > 0
                            ? <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent)', border: '1px solid var(--accent)', padding: '2px 8px' }}>{pending} pending</span>
                            : <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)' }}>—</span>}
                        </span>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          ) : (
            /* ── NORMAL MODE ── */
            <>
              {/* Column headers */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 100px', padding: '0 var(--sp-5)', height: 32, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-1)', flexShrink: 0 }}>
                {['Parameter', 'Category', 'Review'].map((h) => (
                  <span key={h} style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{h}</span>
                ))}
              </div>

              <div style={{ flex: 1, overflowY: 'auto' }}>
                {filteredTables.length === 0 && (
                  <div style={{ padding: 'var(--sp-6)', textAlign: 'center', color: 'var(--gray-4)', fontSize: 'var(--text-sm)' }}>No tables match.</div>
                )}
                {filteredTables.map((table) => {
                  const pending = pendingRows(table).length;
                  const isHovered = hoveredTableId === table.id;
                  return (
                    <div
                      key={table.id}
                      onClick={() => setActiveTable(table)}
                      onMouseEnter={() => setHoveredTableId(table.id)}
                      onMouseLeave={() => setHoveredTableId(null)}
                      style={{ display: 'grid', gridTemplateColumns: '1fr 140px 100px', padding: '0 var(--sp-5)', height: 52, alignItems: 'center', borderBottom: 'var(--border)', background: isHovered ? 'var(--gray-1)' : 'var(--gray-0)', cursor: 'pointer' }}
                    >
                      <div>
                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: isHovered ? 'var(--accent)' : 'var(--gray-8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{table.name}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)', marginTop: 2 }}>
                          {table.rows.slice(0, 3).map((r) => r.key).join(' · ')}{table.rows.length > 3 ? '…' : ''}
                        </div>
                      </div>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
                      <span>
                        {pending > 0
                          ? <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent)', border: '1px solid var(--accent)', padding: '2px 8px' }}>{pending} pending</span>
                          : <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)' }}>—</span>}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* ── RIGHT: Review notification panel ─────────────────────────── */}
        <div style={{ width: panelWidth, flexShrink: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--gray-1)', borderLeft: '1px solid var(--gray-3)' }}>

          {/* Panel header */}
          <div style={{ height: 44, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-3)', gap: 'var(--sp-2)', flexShrink: 0 }}>
            {panelOpen ? (
              <>
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-5)', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>Review queue</span>
                {pendingItems.length > 0 && (
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700, background: 'var(--accent-light)', border: '1px solid var(--accent)', padding: '1px 6px', flexShrink: 0 }}>{pendingItems.length}</span>
                )}
                <button
                  onClick={() => setPanelOpen(false)}
                  style={{ fontSize: 12, color: 'var(--gray-5)', border: 'var(--border)', background: 'var(--gray-0)', padding: '2px 7px', cursor: 'pointer', flexShrink: 0 }}
                  title="Collapse"
                >›</button>
              </>
            ) : (
              <button
                onClick={() => setPanelOpen(true)}
                style={{ fontSize: 12, color: 'var(--gray-5)', border: 'none', background: 'none', cursor: 'pointer', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '4px 0' }}
                title="Expand review queue"
              >
                <span>‹</span>
                {pendingItems.length > 0 && (
                  <span style={{ fontSize: 10, color: 'var(--accent)', fontWeight: 700, background: 'var(--accent-light)', border: '1px solid var(--accent)', padding: '1px 5px' }}>{pendingItems.length}</span>
                )}
              </button>
            )}
          </div>

          {/* Notification items (only when open) */}
          {panelOpen && (
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {pendingItems.length === 0 && (
                <div style={{ padding: 'var(--sp-4)', textAlign: 'center', color: 'var(--gray-3)', fontSize: 'var(--text-xs)' }}>No pending changes.</div>
              )}
              {pendingItems.map((item) => {
                const c = item.row.pendingChange!;
                const isHighlighted = hoveredTableId === item.table.id;
                return (
                  <div
                    key={item.row.id}
                    style={{ padding: 'var(--sp-3) var(--sp-3)', borderBottom: 'var(--border)', background: isHighlighted ? 'var(--accent-light)' : 'var(--gray-1)', borderLeft: isHighlighted ? '3px solid var(--accent)' : '3px solid transparent' }}
                  >
                    {/* Table + date */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--sp-2)', marginBottom: 3 }}>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: isHighlighted ? 'var(--accent)' : 'var(--gray-6)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{item.table.name}</span>
                      <span style={{ fontSize: 10, color: 'var(--gray-4)', flexShrink: 0 }}>{c.date}</span>
                    </div>
                    {/* Key + diff */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-6)', maxWidth: '40%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.row.key}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)', textDecoration: 'line-through' }}>{c.currentValue}</span>
                      <span style={{ fontSize: 10, color: 'var(--gray-4)' }}>→</span>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent)' }}>{c.proposedValue}</span>
                      {item.row.unit && <span style={{ fontSize: 10, color: 'var(--gray-4)' }}>{item.row.unit}</span>}
                    </div>
                    {/* Proposer + action */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-2)' }}>
                      <span style={{ fontSize: 10, color: 'var(--gray-5)', flex: 1 }}>{c.proposedBy}</span>
                      <button
                        onClick={() => setReviewingItem(item)}
                        style={{ fontSize: 10, color: 'var(--accent)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontWeight: 700, textDecoration: 'underline', flexShrink: 0 }}
                      >
                        Review →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── Review detail overlay ──────────────────────────────────────── */}
      {reviewingItem && (
        <ReviewOverlay
          item={reviewingItem}
          onClose={() => setReviewingItem(null)}
          onAccept={() => dismissItem(reviewingItem.row.id)}
          onReject={() => dismissItem(reviewingItem.row.id)}
        />
      )}
    </div>
  );
}
