/**
 * Variation C — Hub: Search-first
 *
 * The search bar is the hero element. By default it shows all tables.
 * Typing filters both table names AND key/value content inside tables.
 * When content matches, matching keys are shown as sub-items under the table.
 * Filter chips: by category, by review status.
 * Result count updates live. Click a table → table view.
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

type StatusFilter = 'all' | 'pending' | 'stable';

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
        {table.rows.map((row) => {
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

// ── Variation C ─────────────────────────────────────────────────────────────
export default function VariationC() {
  const [activeTable, setActiveTable] = useState<DataTable | null>(null);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  // Search: matches table names AND key/value content
  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    return tables.map((t) => {
      const matchCat = !catFilter || t.category === catFilter;
      if (!matchCat) return null;

      const tableMatch = !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
      const rowMatches = q
        ? t.rows.filter((r) => r.key.toLowerCase().includes(q) || r.value.includes(q))
        : [];
      const pending = pendingCount(t);

      const matchStatus =
        statusFilter === 'all' ? true :
        statusFilter === 'pending' ? pending > 0 : pending === 0;

      if (!matchStatus) return null;
      if (!tableMatch && !rowMatches.length) return null;

      return { table: t, rowMatches, pending };
    }).filter(Boolean) as { table: DataTable; rowMatches: TableRow[]; pending: number }[];
  }, [query, catFilter, statusFilter]);

  const isSearching = query.trim().length >= 1;

  return (
    <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ height: 48, borderBottom: 'var(--border)', display: 'flex', alignItems: 'center', padding: '0 var(--sp-5)', gap: 'var(--sp-4)', flexShrink: 0 }}>
        <span style={{ fontWeight: 700, fontSize: 'var(--text-md)', color: 'var(--gray-8)' }}>CDMS</span>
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

          {/* Hero search area */}
          <div style={{ padding: 'var(--sp-4) var(--sp-5) var(--sp-3)', borderBottom: 'var(--border)', background: 'var(--gray-0)', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', border: isSearching ? '2px solid var(--accent)' : '2px solid var(--gray-3)', height: 44, padding: '0 var(--sp-4)', gap: 'var(--sp-3)', background: 'var(--gray-0)', marginBottom: 'var(--sp-3)' }}>
              <span style={{ fontSize: 18, color: isSearching ? 'var(--accent)' : 'var(--gray-5)' }}>⌕</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tables, keys, values…"
                style={{ border: 'none', outline: 'none', flex: 1, fontSize: 'var(--text-lg)', color: 'var(--gray-8)', background: 'transparent' }}
              />
              {query && <button onClick={() => setQuery('')} style={{ color: 'var(--gray-5)', fontSize: 18 }}>×</button>}
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: 4 }}>Filter:</span>
              <select value={catFilter ?? 'all'} onChange={(e) => setCatFilter(e.target.value === 'all' ? null : e.target.value)} style={{ border: 'var(--border)', padding: '3px 8px', fontSize: 'var(--text-sm)', color: catFilter ? 'var(--accent)' : 'var(--gray-7)', background: catFilter ? 'var(--accent-light)' : 'var(--gray-0)', outline: 'none' }}>
                <option value="all">All categories</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {(['all', 'pending', 'stable'] as StatusFilter[]).map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)} style={{ border: statusFilter === s ? '1px solid var(--accent)' : 'var(--border)', padding: '3px 10px', fontSize: 'var(--text-sm)', color: statusFilter === s ? 'var(--accent)' : 'var(--gray-7)', background: statusFilter === s ? 'var(--accent-light)' : 'var(--gray-0)', fontWeight: statusFilter === s ? 600 : 400 }}>
                  {s === 'all' ? 'All' : s === 'pending' ? 'Has pending' : 'Up to date'}
                </button>
              ))}
              <span style={{ marginLeft: 'auto', fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>
                <strong style={{ color: 'var(--gray-8)' }}>{results.length}</strong> table{results.length !== 1 ? 's' : ''}
                {isSearching && <span> · <strong style={{ color: 'var(--gray-8)' }}>{results.reduce((s, r) => s + r.rowMatches.length, 0)}</strong> matching values</span>}
              </span>
            </div>
          </div>

          {/* Results */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {results.length === 0 && (
              <div style={{ padding: 'var(--sp-6)', textAlign: 'center', color: 'var(--gray-5)', fontSize: 'var(--text-sm)' }}>
                No tables match your search.
              </div>
            )}
            {results.map(({ table, rowMatches, pending }) => (
              <div key={table.id} style={{ borderBottom: 'var(--border)' }}>
                {/* Table row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px 100px 120px 100px', padding: '0 var(--sp-5)', height: rowMatches.length ? 44 : 48, alignItems: 'center', background: 'var(--gray-0)' }}>
                  <div>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)' }}>{table.name}</span>
                    {!isSearching && (
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', marginTop: 1 }}>
                        {table.rows.slice(0, 3).map((r) => r.key).join(' · ')}{table.rows.length > 3 ? '…' : ''}
                      </div>
                    )}
                  </div>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{table.category}</span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-7)' }}>{table.rows.length} values</span>
                  <span>
                    {pending > 0
                      ? <span style={{ background: 'var(--accent)', color: 'var(--gray-0)', fontSize: 'var(--text-xs)', fontWeight: 700, padding: '2px 8px' }}>{pending} pending</span>
                      : <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-3)' }}>Up to date</span>}
                  </span>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={() => setActiveTable(table)} style={{ border: 'var(--border)', padding: '4px 12px', fontSize: 'var(--text-sm)', color: 'var(--gray-8)', background: 'var(--gray-0)' }}>Open</button>
                  </div>
                </div>

                {/* Matched key/value sub-rows */}
                {rowMatches.map((row) => (
                  <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '1fr 180px 100px 1fr', padding: '5px var(--sp-5) 5px 40px', borderTop: 'var(--border)', background: 'var(--gray-1)', alignItems: 'center' }}>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-7)' }}>{row.key}</span>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-8)' }}>{row.value} <span style={{ fontWeight: 400, fontSize: 'var(--text-xs)', color: 'var(--gray-5)' }}>{row.unit}</span></span>
                    <span />
                    {row.pendingChange?.status === 'pending' && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700 }}>● pending</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
