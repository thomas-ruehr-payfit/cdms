/**
 * Variation A — Hub: Flat dense list
 *
 * The simplest, most direct hub. All tables in one flat list, sorted by
 * category then name. A search bar filters by table name or category.
 * Category filter chips. Review badges inline on each row.
 * Click a table → full table view.
 */

import { useState, useMemo } from 'react';
import { tables, type DataTable, type TableRow } from '../../mockData';

const WIDTH = 1440;
const HEIGHT = 800;

const categories = Array.from(new Set(tables.map((t) => t.category)));

function pendingCount(t: DataTable) {
  return t.rows.filter((r) => r.pendingChange?.status === 'pending').length;
}
const totalPending = tables.reduce((s, t) => s + pendingCount(t), 0);

// ── Shared table view ──────────────────────────────────────────────────────
function TableView({ table, onBack }: { table: DataTable; onBack: () => void }) {
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  function startEdit(row: TableRow) { setEditingRowId(row.id); setEditValue(drafts[row.id] ?? row.value); }
  function commit(rowId: string) { setDrafts((p) => ({ ...p, [rowId]: editValue })); setEditingRowId(null); }
  const hasDraft = Object.keys(drafts).length > 0;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Table topbar */}
      <div style={{ height: 44, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-3)', flexShrink: 0, background: 'var(--gray-1)' }}>
        <button onClick={onBack} style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)', border: 'var(--border)', padding: '3px 10px', background: 'var(--gray-0)' }}>← All tables</button>
        <span style={{ color: 'var(--gray-3)' }}>/</span>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
        <span style={{ color: 'var(--gray-3)' }}>/</span>
        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-8)' }}>{table.name}</span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.rows.length} values</span>
      </div>
      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px 90px 72px', padding: '0 var(--sp-5)', height: 32, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-1)', flexShrink: 0 }}>
        {['Key', 'Value', 'Unit', ''].map((h) => (
          <span key={h} style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{h}</span>
        ))}
      </div>
      {/* Rows */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {table.rows.map((row) => {
          const isEditing = editingRowId === row.id;
          const hasPending = row.pendingChange?.status === 'pending';
          const draft = drafts[row.id];
          return (
            <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '1fr 140px 90px 72px', padding: '0 var(--sp-5)', height: 42, alignItems: 'center', borderBottom: 'var(--border)', background: isEditing ? 'var(--accent-light)' : hasPending ? 'var(--gray-1)' : 'var(--gray-0)' }}>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {row.key}
                {hasPending && <span style={{ marginLeft: 6, fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700 }}>● pending</span>}
              </span>
              {isEditing ? (
                <input autoFocus value={editValue} onChange={(e) => setEditValue(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') commit(row.id); if (e.key === 'Escape') setEditingRowId(null); }} style={{ border: '1px solid var(--accent)', outline: 'none', padding: '2px 6px', fontSize: 'var(--text-sm)', width: '90%', fontWeight: 600 }} />
              ) : (
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)' }}>{draft ?? row.value}{draft && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', fontWeight: 400, marginLeft: 4 }}>(draft)</span>}</span>
              )}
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
      {/* Action bar */}
      <div style={{ height: 48, borderTop: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 var(--sp-5)', gap: 'var(--sp-3)', flexShrink: 0, background: 'var(--gray-1)' }}>
        <button disabled={!hasDraft} style={{ border: 'var(--border)', padding: '5px 16px', fontSize: 'var(--text-sm)', color: hasDraft ? 'var(--gray-8)' : 'var(--gray-3)', background: 'var(--gray-0)' }}>Save draft</button>
        <button disabled={!hasDraft} style={{ border: hasDraft ? '1px solid var(--accent)' : 'var(--border)', padding: '5px 16px', fontSize: 'var(--text-sm)', fontWeight: 600, color: hasDraft ? 'var(--gray-0)' : 'var(--gray-3)', background: hasDraft ? 'var(--accent)' : 'var(--gray-1)' }}>Propose change</button>
      </div>
    </div>
  );
}

// ── Variation A ─────────────────────────────────────────────────────────────
export default function VariationA() {
  const [activeTable, setActiveTable] = useState<DataTable | null>(null);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return tables.filter((t) => {
      const matchSearch = !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      const matchCat = !catFilter || t.category === catFilter;
      return matchSearch && matchCat;
    });
  }, [search, catFilter]);

  return (
    <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ height: 48, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-4)', flexShrink: 0 }}>
        <span style={{ fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--gray-8)' }}>CDMS</span>
        {!activeTable && (
          <>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', border: 'var(--border)', height: 30, padding: '0 var(--sp-3)', gap: 'var(--sp-2)', background: 'var(--gray-0)', maxWidth: 360 }}>
              <span style={{ color: 'var(--gray-5)', fontSize: 'var(--text-sm)' }}>⌕</span>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter tables…" style={{ border: 'none', outline: 'none', flex: 1, fontSize: 'var(--text-sm)', color: 'var(--gray-8)', background: 'transparent' }} />
              {search && <button onClick={() => setSearch('')} style={{ color: 'var(--gray-5)', fontSize: 13 }}>×</button>}
            </div>
          </>
        )}
        <div style={{ flex: 1 }} />
        {totalPending > 0 && !activeTable && (
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600, border: '1px solid var(--accent)', padding: '3px 12px' }}>
            {totalPending} pending review
          </span>
        )}
      </div>

      {activeTable ? (
        <TableView table={activeTable} onBack={() => setActiveTable(null)} />
      ) : (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Stats + category filters */}
          <div style={{ borderBottom: 'var(--border)', background: 'var(--gray-1)', padding: 'var(--sp-3) var(--sp-5)', display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', flexShrink: 0, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)', marginRight: 'var(--sp-2)' }}>
              <strong style={{ color: 'var(--gray-8)' }}>{filtered.length}</strong> of {tables.length} tables
            </span>
            <button onClick={() => setCatFilter(null)} style={{ border: !catFilter ? '1px solid var(--accent)' : 'var(--border)', padding: '3px 10px', fontSize: 'var(--text-sm)', color: !catFilter ? 'var(--accent)' : 'var(--gray-7)', background: !catFilter ? 'var(--accent-light)' : 'var(--gray-0)', fontWeight: !catFilter ? 600 : 400 }}>All</button>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCatFilter(catFilter === cat ? null : cat)} style={{ border: catFilter === cat ? '1px solid var(--accent)' : 'var(--border)', padding: '3px 10px', fontSize: 'var(--text-sm)', color: catFilter === cat ? 'var(--accent)' : 'var(--gray-7)', background: catFilter === cat ? 'var(--accent-light)' : 'var(--gray-0)', fontWeight: catFilter === cat ? 600 : 400 }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Column headers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 80px 120px 80px', padding: '0 var(--sp-5)', height: 32, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-1)', flexShrink: 0 }}>
            {['Table', 'Category', 'Values', 'Review status', ''].map((h) => (
              <span key={h} style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{h}</span>
            ))}
          </div>

          {/* Table list */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {filtered.length === 0 && (
              <div style={{ padding: 'var(--sp-6)', textAlign: 'center', color: 'var(--gray-5)', fontSize: 'var(--text-sm)' }}>No tables match the filter.</div>
            )}
            {filtered.map((table) => {
              const pending = pendingCount(table);
              return (
                <div key={table.id} style={{ display: 'grid', gridTemplateColumns: '1fr 180px 80px 120px 80px', padding: '0 var(--sp-5)', height: 48, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-0)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{table.name}</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-7)' }}>{table.rows.length}</span>
                  <span>
                    {pending > 0
                      ? <span style={{ background: 'var(--accent)', color: 'var(--gray-0)', fontSize: 'var(--text-xs)', fontWeight: 700, padding: '2px 8px' }}>{pending} pending</span>
                      : <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)' }}>Up to date</span>}
                  </span>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={() => setActiveTable(table)} style={{ border: 'var(--border)', padding: '4px 12px', fontSize: 'var(--text-sm)', color: 'var(--gray-8)', background: 'var(--gray-0)' }}>Open</button>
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
