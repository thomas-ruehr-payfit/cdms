/**
 * Variation E — Hub: Split list + preview
 *
 * The hub is two panels:
 * - Left (420px): scrollable table list with filter + review badges
 * - Right (remainder): live read-only row preview of the hovered/selected table
 *   with an "Open to edit" button to navigate to the full table view.
 *
 * This means you can consult any table's values without navigating.
 * Editing requires an explicit action.
 */

import { useState } from 'react';
import { tables, type DataTable, type TableRow } from '../../mockData';

const WIDTH = 1440;
const HEIGHT = 800;
const LIST_WIDTH = 400;
const PREVIEW_WIDTH = WIDTH - LIST_WIDTH;

function pendingCount(t: DataTable) {
  return t.rows.filter((r) => r.pendingChange?.status === 'pending').length;
}
const totalPending = tables.reduce((s, t) => s + pendingCount(t), 0);

// ── Full table view (after "Open to edit") ────────────────────────────────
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

// ── Preview panel (read-only, right side of hub) ──────────────────────────
function PreviewPanel({ table, onOpen }: { table: DataTable | null; onOpen: (t: DataTable) => void }) {
  if (!table) {
    return (
      <div style={{ width: PREVIEW_WIDTH, borderLeft: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-1)', flexShrink: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 32, color: 'var(--gray-3)', marginBottom: 12 }}>↑</div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-4)' }}>Select a table to preview its values</div>
        </div>
      </div>
    );
  }

  const pending = pendingCount(table);

  return (
    <div style={{ width: PREVIEW_WIDTH, borderLeft: 'var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0 }}>
      {/* Preview header */}
      <div style={{ height: 48, borderBottom: 'var(--border)', padding: '0 var(--sp-5)', display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', background: 'var(--gray-1)', flexShrink: 0 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-8)' }}>{table.name}</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)' }}>{table.category} · {table.rows.length} values · read-only preview</div>
        </div>
        {pending > 0 && (
          <span style={{ background: 'var(--accent)', color: 'var(--gray-0)', fontSize: 'var(--text-xs)', fontWeight: 700, padding: '2px 8px' }}>{pending} pending</span>
        )}
        <button
          onClick={() => onOpen(table)}
          style={{ border: '1px solid var(--accent)', padding: '5px 16px', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--gray-0)', background: 'var(--accent)' }}
        >
          Open to edit →
        </button>
      </div>

      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 90px', padding: '0 var(--sp-5)', height: 30, alignItems: 'center', borderBottom: 'var(--border)', background: 'var(--gray-1)', flexShrink: 0 }}>
        {['Key', 'Value', 'Unit'].map((h) => (
          <span key={h} style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{h}</span>
        ))}
      </div>

      {/* Rows — read only */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {table.rows.map((row) => {
          const hasPending = row.pendingChange?.status === 'pending';
          return (
            <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '1fr 160px 90px', padding: '0 var(--sp-5)', height: 42, alignItems: 'center', borderBottom: 'var(--border)', background: hasPending ? 'var(--gray-1)' : 'var(--gray-0)' }}>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {row.key}{hasPending && <span style={{ marginLeft: 6, fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 700 }}>● pending</span>}
              </span>
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gray-8)' }}>
                {row.value}
                {hasPending && (
                  <span style={{ marginLeft: 6, fontSize: 'var(--text-xs)', color: 'var(--accent)' }}>
                    → {row.pendingChange!.proposedValue}
                  </span>
                )}
              </span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-5)' }}>{row.unit ?? ''}</span>
            </div>
          );
        })}
      </div>

      {/* Note */}
      <div style={{ borderTop: 'var(--border)', padding: 'var(--sp-3) var(--sp-5)', background: 'var(--gray-1)', flexShrink: 0, display: 'flex', justifyContent: 'flex-end' }}>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-4)' }}>Preview is read-only. Click "Open to edit" to make changes.</span>
      </div>
    </div>
  );
}

// ── Variation E ─────────────────────────────────────────────────────────────
export default function VariationE() {
  const [activeTable, setActiveTable] = useState<DataTable | null>(null);
  const [previewTable, setPreviewTable] = useState<DataTable | null>(tables[0]);
  const [search, setSearch] = useState('');

  const filtered = tables.filter((t) =>
    !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase())
  );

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
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Left: table list */}
          <div style={{ width: LIST_WIDTH, flexShrink: 0, borderRight: 'var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Search */}
            <div style={{ padding: 'var(--sp-3)', borderBottom: 'var(--border)', flexShrink: 0, background: 'var(--gray-1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: 'var(--border)', height: 30, padding: '0 var(--sp-3)', gap: 'var(--sp-2)', background: 'var(--gray-0)' }}>
                <span style={{ color: 'var(--gray-5)', fontSize: 'var(--text-sm)' }}>⌕</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter tables…" style={{ border: 'none', outline: 'none', flex: 1, fontSize: 'var(--text-sm)', color: 'var(--gray-8)', background: 'transparent' }} />
                {search && <button onClick={() => setSearch('')} style={{ color: 'var(--gray-5)', fontSize: 13 }}>×</button>}
              </div>
              <div style={{ marginTop: 'var(--sp-2)', fontSize: 'var(--text-xs)', color: 'var(--gray-5)' }}>
                <strong style={{ color: 'var(--gray-8)' }}>{filtered.length}</strong> of {tables.length} tables
              </div>
            </div>

            {/* List */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {filtered.map((table) => {
                const pending = pendingCount(table);
                const isSelected = previewTable?.id === table.id;
                return (
                  <div
                    key={table.id}
                    onClick={() => setPreviewTable(table)}
                    style={{ padding: 'var(--sp-3) var(--sp-4)', borderBottom: 'var(--border)', cursor: 'pointer', background: isSelected ? 'var(--accent-light)' : 'var(--gray-0)', borderLeft: isSelected ? '3px solid var(--accent)' : '3px solid transparent' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-2)' }}>
                      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: isSelected ? 'var(--accent)' : 'var(--gray-8)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{table.name}</span>
                      {pending > 0 && (
                        <span style={{ background: 'var(--accent)', color: 'var(--gray-0)', fontSize: 10, fontWeight: 700, padding: '1px 6px', flexShrink: 0 }}>{pending}</span>
                      )}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-5)', marginTop: 2 }}>
                      {table.category} · {table.rows.length} values
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: preview panel */}
          <PreviewPanel table={previewTable} onOpen={(t) => setActiveTable(t)} />
        </div>
      )}
    </div>
  );
}
