/**
 * Variation D — Hub: Review-prioritized
 *
 * The hub is split into two visible sections:
 * 1. "Needs review" — all tables with pending changes, each shown as a
 *    card with mini diff previews (old → new value, proposer, date).
 * 2. "All tables" — the full list below, stable tables shown normally.
 * A global review progress bar shows how many pending reviews remain.
 * Click a table → full table view.
 */

import { useState } from 'react';
import { tables, type DataTable, type TableRow } from '../../mockData';

const WIDTH = 1440;
const HEIGHT = 800;

function pendingRows(t: DataTable) {
  return t.rows.filter((r) => r.pendingChange?.status === 'pending');
}
const tablesWithPending = tables.filter((t) => pendingRows(t).length > 0);
const totalPending = tablesWithPending.reduce((s, t) => s + pendingRows(t).length, 0);

// ── Shared table view ──────────────────────────────────────────────────────
function TableView({ table, onBack }: { table: DataTable; onBack: () => void }) {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  function startEdit(row: TableRow) { setEditingRowId(row.id); setEditValue(drafts[row.id] ?? row.value); }
  function commit(rowId: string) { setDrafts((p) => ({ ...p, [rowId]: editValue })); setEditingRowId(null); }
  const hasDraft = Object.keys(drafts).length > 0;

  // Sort pending rows to top in table view
  const sortedRows = [...table.rows].sort((a, b) => {
    const ap = a.pendingChange?.status === 'pending' ? 0 : 1;
    const bp = b.pendingChange?.status === 'pending' ? 0 : 1;
    return ap - bp;
  });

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

// ── Variation D ─────────────────────────────────────────────────────────────
export default function VariationD() {
  const [activeTable, setActiveTable] = useState<DataTable | null>(null);
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(new Set());

  function markReviewed(tableId: string) {
    setReviewedIds((p) => { const next = new Set(p); next.add(tableId); return next; });
  }
  const pendingLeft = tablesWithPending.filter((t) => !reviewedIds.has(t.id)).length;

  return (
    <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ height: 48, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-4)', flexShrink: 0 }}>
        <span style={{ fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--gray-8)' }}>CDMS</span>
        <div style={{ flex: 1 }} />
        {!activeTable && totalPending > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
            {/* Progress bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-2)' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Review progress</span>
              <div style={{ width: 120, height: 6, background: 'var(--gray-2)', border: 'var(--border)', display: 'flex' }}>
                <div style={{ width: `${((tablesWithPending.length - pendingLeft) / tablesWithPending.length) * 100}%`, background: 'var(--accent)', transition: 'width 0.2s' }} />
              </div>
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: pendingLeft === 0 ? 'var(--gray-5)' : 'var(--accent)' }}>{pendingLeft} left</span>
            </div>
          </div>
        )}
      </div>

      {activeTable ? (
        <TableView table={activeTable} onBack={() => setActiveTable(null)} />
      ) : (
        <div style={{ flex: 1, overflowY: 'auto' }}>

          {/* ─ Needs review section ─ */}
          <div style={{ borderBottom: '2px solid var(--gray-2)' }}>
            <div style={{ padding: 'var(--sp-3) var(--sp-5)', background: 'var(--accent-light)', borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent)' }}>Needs review</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', border: '1px solid var(--accent)', padding: '1px 8px', fontWeight: 700 }}>{totalPending} items</span>
            </div>

            {tablesWithPending.map((table) => {
              const rows = pendingRows(table);
              const isMarked = reviewedIds.has(table.id);
              return (
                <div key={table.id} style={{ borderBottom: 'var(--border)', background: isMarked ? 'var(--gray-1)' : 'var(--gray-0)', opacity: isMarked ? 0.6 : 1 }}>
                  {/* Table header in review section */}
                  <div style={{ display: 'flex', alignItems: 'center', padding: 'var(--sp-3) var(--sp-5)', borderBottom: 'var(--border)', background: 'var(--gray-1)', gap: 'var(--sp-3)' }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-8)' }}>{table.name}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', marginLeft: 8 }}>{table.category}</span>
                    </div>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700, border: '1px solid var(--accent)', padding: '1px 8px' }}>{rows.length} pending</span>
                    <button onClick={() => setActiveTable(table)} style={{ border: 'var(--border)', padding: '3px 10px', fontSize: 'var(--text-xs)', color: 'var(--gray-8)', background: 'var(--gray-0)' }}>Open table</button>
                    {!isMarked && <button onClick={() => markReviewed(table.id)} style={{ border: '1px solid var(--accent)', padding: '3px 10px', fontSize: 'var(--text-xs)', color: 'var(--accent)', background: 'var(--accent-light)', fontWeight: 700 }}>Mark reviewed</button>}
                  </div>

                  {/* Diff cards for each pending row */}
                  {rows.map((row) => {
                    const c = row.pendingChange!;
                    return (
                      <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '1fr 280px 180px', padding: '0 var(--sp-5)', height: 52, alignItems: 'center', borderBottom: 'var(--border)', gap: 'var(--sp-4)' }}>
                        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-8)', fontWeight: 500 }}>{row.key}</span>
                        {/* Diff */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)' }}>
                          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)', textDecoration: 'line-through' }}>{c.currentValue} <span style={{ fontSize: 'var(--text-xs)' }}>{row.unit}</span></span>
                          <span style={{ fontSize: 14, color: 'var(--gray-4)' }}>→</span>
                          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--accent)' }}>{c.proposedValue} <span style={{ fontSize: 'var(--text-xs)', fontWeight: 400, color: 'var(--gray-5)' }}>{row.unit}</span></span>
                        </div>
                        {/* Proposer & date */}
                        <div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-7)', fontWeight: 600 }}>{c.proposedBy}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)' }}>{c.date} · {c.note}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* ─ All tables section ─ */}
          <div>
            <div style={{ padding: 'var(--sp-3) var(--sp-5)', background: 'var(--gray-1)', borderBottom: 'var(--border)' }}>
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-5)' }}>All tables</span>
            </div>
            {/* Column headers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 80px 120px 80px', padding: '0 var(--sp-5)', height: 30, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-1)' }}>
              {['Table', 'Category', 'Values', 'Status', ''].map((h) => (
                <span key={h} style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{h}</span>
              ))}
            </div>
            {tables.map((table) => {
              const pending = pendingRows(table).length;
              return (
                <div key={table.id} style={{ display: 'grid', gridTemplateColumns: '1fr 180px 80px 120px 80px', padding: '0 var(--sp-5)', height: 44, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-0)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{table.name}</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-7)' }}>{table.rows.length}</span>
                  <span>
                    {pending > 0
                      ? <span style={{ background: 'var(--accent)', color: 'var(--gray-0)', fontSize: 'var(--text-xs)', fontWeight: 700, padding: '2px 8px' }}>{pending} pending</span>
                      : <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)' }}>Up to date</span>}
                  </span>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={() => setActiveTable(table)} style={{ border: 'var(--border)', padding: '3px 10px', fontSize: 'var(--text-xs)', color: 'var(--gray-8)', background: 'var(--gray-0)' }}>Open</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
