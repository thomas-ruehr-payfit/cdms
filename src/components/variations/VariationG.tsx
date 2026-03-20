/**
 * Variation G — Ant Design skin, Figma layout
 *
 * Shell (from Figma node 3002:54990):
 *   60px header · 60px dark-navy sidenav · flex content area · 320px review panel
 *
 * Content area = search + Légal/Conventionnel segmented filter + antd Table.
 * Review panel = compact notification list with "Review" action → antd Drawer.
 */

import { useState, useMemo } from 'react';
import {
  Input, Table, Tag, Button, Typography, Segmented,
  Drawer, Space, Divider, Badge, ConfigProvider, Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined, CheckCircleOutlined, CloseCircleOutlined,
  TableOutlined, HistoryOutlined, SettingOutlined, UserOutlined,
  LeftOutlined,
} from '@ant-design/icons';
import { tables, type DataTable, type TableRow } from '../../mockData';

const { Title, Text } = Typography;

const WIDTH  = '100vw';
const HEIGHT = '100vh';
const NAV_W  = 60;
const HDR_H  = 60;
const PANEL_W = 320;
const NAV_BG  = '#1d294e';

// ── helpers ────────────────────────────────────────────────────────────────
function pendingRows(t: DataTable) {
  return t.rows.filter((r) => r.pendingChange?.status === 'pending');
}

const allPendingItemsInitial = tables
  .flatMap((t) => pendingRows(t).map((r) => ({ table: t, row: r })))
  .sort((a, b) =>
    new Date(b.row.pendingChange!.date).getTime() - new Date(a.row.pendingChange!.date).getTime()
  );

type PendingItem = (typeof allPendingItemsInitial)[number];

// ── Sidenav ────────────────────────────────────────────────────────────────
function Sidenav() {
  const icons = [
    { icon: <TableOutlined />, label: 'Tables', active: true },
    { icon: <HistoryOutlined />, label: 'History' },
    { icon: <SettingOutlined />, label: 'Settings' },
    { icon: <UserOutlined />, label: 'Account' },
  ];
  return (
    <div style={{ width: NAV_W, background: NAV_BG, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 4, flexShrink: 0 }}>
      {icons.map((item) => (
        <Tooltip key={item.label} title={item.label} placement="right">
          <div style={{
            width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: item.active ? '#fff' : 'rgba(255,255,255,0.45)',
            background: item.active ? 'rgba(255,255,255,0.12)' : 'transparent',
            borderRadius: 6, cursor: 'pointer', fontSize: 16,
          }}>
            {item.icon}
          </div>
        </Tooltip>
      ))}
    </div>
  );
}

// ── Row detail panel ───────────────────────────────────────────────────────
function RowDetailPanel({ row, onClose }: { row: TableRow; onClose: () => void }) {
  const [newValue, setNewValue]       = useState(row.value);
  const [legalDate, setLegalDate]     = useState(row.legalStartDate ?? '');
  const [payfitMonth, setPayfitMonth] = useState(row.payfitStartMonth ?? '');
  const [note, setNote]               = useState('');
  const [confirming, setConfirming]   = useState(false);
  const [proposed, setProposed]       = useState(false);

  const isDirty = newValue !== row.value || legalDate !== (row.legalStartDate ?? '') || payfitMonth !== (row.payfitStartMonth ?? '');

  function handlePropose() { setConfirming(true); }
  function handleConfirm() { setProposed(true); setTimeout(onClose, 1200); }
  function handleBack()    { setConfirming(false); }

  const hasPending = row.pendingChange?.status === 'pending';

  return (
    <div style={{ width: '100%', height: '100%', borderLeft: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', background: '#fff', overflow: 'hidden' }}>
      {/* Panel header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'flex-start', gap: 8, flexShrink: 0 }}>
        <div style={{ flex: 1 }}>
          <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', marginBottom: 2 }}>Parameter</Text>
          <Text strong style={{ fontSize: 14, color: '#1c2024' }}>{row.key}</Text>
          {row.unit && <Text type="secondary" style={{ fontSize: 12, marginLeft: 6 }}>{row.unit}</Text>}
          {hasPending && <Tag color="warning" style={{ marginLeft: 8, fontSize: 11 }}>pending review</Tag>}
        </div>
        <Button type="text" size="small" onClick={onClose} style={{ color: '#8c8c8c', padding: '0 4px' }}>✕</Button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {proposed ? (
          <div style={{ textAlign: 'center', paddingTop: 40 }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>✓</div>
            <Text strong style={{ color: '#52c41a' }}>Change proposed</Text>
          </div>
        ) : confirming ? (
          /* ── Confirmation view ── */
          <Space direction="vertical" style={{ width: '100%' }} size={16}>
            <Text type="secondary" style={{ fontSize: 12 }}>Review your proposed change before submitting.</Text>

            <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 6, padding: '16px' }}>
              <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', marginBottom: 12 }}>Change summary</Text>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block', marginBottom: 2 }}>Current value</Text>
                  <Text delete style={{ fontSize: 18, color: '#bfbfbf' }}>{row.value} <span style={{ fontSize: 12 }}>{row.unit}</span></Text>
                </div>
                <Text type="secondary" style={{ fontSize: 16 }}>→</Text>
                <div>
                  <Text style={{ fontSize: 11, color: '#1677ff', display: 'block', marginBottom: 2, fontWeight: 600 }}>New value</Text>
                  <Text strong style={{ fontSize: 18, color: '#1677ff' }}>{newValue} <span style={{ fontSize: 12, fontWeight: 400, color: '#595959' }}>{row.unit}</span></Text>
                </div>
              </div>
              {legalDate && (
                <div style={{ marginBottom: 6 }}>
                  <Text type="secondary" style={{ fontSize: 11 }}>Legal start date: </Text>
                  <Text style={{ fontSize: 12, fontWeight: 600 }}>{legalDate}</Text>
                </div>
              )}
              {payfitMonth && (
                <div style={{ marginBottom: 6 }}>
                  <Text type="secondary" style={{ fontSize: 11 }}>Payfit start month: </Text>
                  <Text style={{ fontSize: 12, fontWeight: 600 }}>{payfitMonth}</Text>
                </div>
              )}
              {note && (
                <div style={{ marginTop: 8, padding: '8px 10px', background: '#fff', border: '1px solid #f0f0f0', borderRadius: 4 }}>
                  <Text italic style={{ fontSize: 12, color: '#595959' }}>{note}</Text>
                </div>
              )}
            </div>
          </Space>
        ) : (
          /* ── Edit view ── */
          <Space direction="vertical" style={{ width: '100%' }} size={16}>
            {hasPending && (
              <div style={{ background: '#fffbe6', border: '1px solid #ffe58f', borderRadius: 4, padding: '8px 12px' }}>
                <Text style={{ fontSize: 12, color: '#ad6800' }}>
                  A change is already pending review: <strong>{row.pendingChange!.currentValue} → {row.pendingChange!.proposedValue}</strong>
                </Text>
              </div>
            )}

            <div>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6, fontWeight: 600 }}>
                Value {row.unit && <span style={{ fontWeight: 400, color: '#8c8c8c' }}>({row.unit})</span>}
              </Text>
              <Input
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                style={{ fontSize: 14, fontWeight: 600 }}
              />
            </div>

            <Divider style={{ margin: '4px 0' }} />

            <div>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6, fontWeight: 600 }}>Legal start date</Text>
              <Input
                value={legalDate}
                onChange={(e) => setLegalDate(e.target.value)}
                placeholder="e.g. 1 Jan 2026"
                style={{ fontSize: 13 }}
              />
              <Text type="secondary" style={{ fontSize: 11, marginTop: 4, display: 'block' }}>Date when this value becomes legally effective.</Text>
            </div>

            <div>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6, fontWeight: 600 }}>Start month in Payfit</Text>
              <Input
                value={payfitMonth}
                onChange={(e) => setPayfitMonth(e.target.value)}
                placeholder="e.g. Apr 2026"
                style={{ fontSize: 13 }}
              />
              <Text type="secondary" style={{ fontSize: 11, marginTop: 4, display: 'block' }}>First payroll month where this value is applied.</Text>
            </div>

            <Divider style={{ margin: '4px 0' }} />

            <div>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6, fontWeight: 600 }}>
                Justification <Text type="secondary" style={{ fontWeight: 400 }}>(required to propose)</Text>
              </Text>
              <Input.TextArea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Explain the reason for this change…"
                rows={3}
                style={{ fontSize: 13 }}
              />
            </div>
          </Space>
        )}
      </div>

      {/* Panel footer */}
      {!proposed && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: 8, flexShrink: 0 }}>
          {confirming ? (
            <>
              <Button onClick={handleBack} style={{ flex: 1 }}>← Back</Button>
              <Button type="primary" onClick={handleConfirm} style={{ flex: 2 }}>Confirm & submit</Button>
            </>
          ) : (
            <>
              <Button onClick={onClose} style={{ flex: 1 }}>Cancel</Button>
              <Button
                type="primary"
                onClick={handlePropose}
                disabled={!isDirty || !note.trim()}
                style={{ flex: 2 }}
              >
                Propose change
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ── Table view (full table detail) ────────────────────────────────────────
function TableDetailView({
  table,
  selectedRow,
  setSelectedRow,
}: {
  table: DataTable;
  selectedRow: TableRow | null;
  setSelectedRow: (row: TableRow | null) => void;
}) {
  const sortedRows = [...table.rows].sort((a, b) =>
    (a.pendingChange?.status === 'pending' ? 0 : 1) - (b.pendingChange?.status === 'pending' ? 0 : 1)
  );

  type RowRecord = TableRow;
  const cols: ColumnsType<RowRecord> = [
    {
      title: 'Parameter', dataIndex: 'key', key: 'key',
      render: (key: string) => <Text style={{ fontSize: 13 }}>{key}</Text>,
    },
    {
      title: 'Value', dataIndex: 'value', key: 'value', width: 140,
      render: (val: string, row) => (
        <Text strong style={{ fontSize: 13 }}>
          {val}{row.unit && <Text type="secondary" style={{ fontSize: 11, fontWeight: 400, marginLeft: 4 }}>{row.unit}</Text>}
        </Text>
      ),
    },
    {
      title: 'Legal start date', dataIndex: 'legalStartDate', key: 'legalStartDate', width: 150,
      render: (d: string) => d ? <Text style={{ fontSize: 13 }}>{d}</Text> : <Text type="secondary">—</Text>,
    },
    {
      title: 'Start month in Payfit', dataIndex: 'payfitStartMonth', key: 'payfitStartMonth', width: 170,
      render: (m: string) => m ? <Text style={{ fontSize: 13 }}>{m}</Text> : <Text type="secondary">—</Text>,
    },
    {
      title: 'Review', key: 'review', width: 100, align: 'right' as const,
      render: (_: unknown, row) => row.pendingChange?.status === 'pending'
        ? <Tag color="warning" style={{ fontSize: 11, lineHeight: '18px', padding: '0 5px' }}>pending</Tag>
        : null,
    },
  ];

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 32 }}>
      <Table<RowRecord>
        dataSource={sortedRows}
        columns={cols}
        rowKey="id"
        size="small"
        pagination={false}
        onRow={(record) => ({
          onClick: () => setSelectedRow(record),
          style: { cursor: 'pointer' },
        })}
        rowClassName={(row) => {
          const classes = [];
          if (row.pendingChange?.status === 'pending') classes.push('cdms-row-pending');
          if (selectedRow?.id === row.id) classes.push('cdms-row-selected');
          return classes.join(' ');
        }}
      />
    </div>
  );
}

// ── Review drawer ──────────────────────────────────────────────────────────
function ReviewDrawer({
  item,
  onClose,
  onAccept,
  onReject,
}: {
  item: PendingItem | null;
  onClose: () => void;
  onAccept: () => void;
  onReject: () => void;
}) {
  if (!item) return null;
  const c = item.row.pendingChange!;
  return (
    <Drawer
      title={
        <Space direction="vertical" size={2}>
          <Text style={{ fontSize: 11, color: '#8c8c8c', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Review change</Text>
          <Text strong style={{ fontSize: 14 }}>{item.table.name}</Text>
        </Space>
      }
      open={!!item}
      onClose={onClose}
      width={400}
      footer={
        <Space direction="vertical" style={{ width: '100%' }} size={8}>
          <Button type="primary" icon={<CheckCircleOutlined />} onClick={onAccept} block size="middle">
            Accept change
          </Button>
          <Button icon={<CloseCircleOutlined />} onClick={onReject} block size="middle" danger>
            Reject
          </Button>
        </Space>
      }
      styles={{ footer: { padding: '12px 16px' }, body: { padding: '16px' } }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size={16}>
        {/* Breadcrumb */}
        <Text type="secondary" style={{ fontSize: 12 }}>
          {item.table.category} / {item.table.name}
        </Text>

        {/* Parameter */}
        <div>
          <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Parameter</Text>
          <div style={{ marginTop: 4 }}>
            <Text strong style={{ fontSize: 15 }}>{item.row.key}</Text>
          </div>
        </div>

        {/* Diff */}
        <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 6, padding: '16px 20px' }}>
          <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', marginBottom: 12 }}>Proposed change</Text>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: '#8c8c8c', marginBottom: 4 }}>Current</div>
              <Text delete style={{ fontSize: 20, color: '#bfbfbf' }}>
                {c.currentValue}
                {item.row.unit && <span style={{ fontSize: 13, marginLeft: 3 }}>{item.row.unit}</span>}
              </Text>
            </div>
            <Text type="secondary" style={{ fontSize: 18 }}>→</Text>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: '#1677ff', marginBottom: 4, fontWeight: 600 }}>Proposed</div>
              <Text style={{ fontSize: 22, fontWeight: 700, color: '#1677ff' }}>
                {c.proposedValue}
                {item.row.unit && <span style={{ fontSize: 13, fontWeight: 400, color: '#595959', marginLeft: 3 }}>{item.row.unit}</span>}
              </Text>
            </div>
          </div>
        </div>

        <Divider style={{ margin: 0 }} />

        {/* Meta */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', marginBottom: 4 }}>Proposed by</Text>
            <Text strong style={{ fontSize: 13 }}>{c.proposedBy}</Text>
          </div>
          <div>
            <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', marginBottom: 4 }}>Date</Text>
            <Text style={{ fontSize: 13 }}>{c.date}</Text>
          </div>
        </div>

        {/* Note */}
        <div>
          <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, display: 'block', marginBottom: 4 }}>Note</Text>
          <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 4, padding: '8px 10px' }}>
            <Text italic style={{ fontSize: 13, color: '#595959' }}>{c.note}</Text>
          </div>
        </div>
      </Space>
    </Drawer>
  );
}

// ── Variation G ────────────────────────────────────────────────────────────
export default function VariationG() {
  const [activeTable, setActiveTable]     = useState<DataTable | null>(null);
  const [selectedRow, setSelectedRow]     = useState<TableRow | null>(null);
  const [search, setSearch]               = useState('');
  const [catFilter, setCatFilter]         = useState<string>('All');
  const [pendingItems, setPendingItems]   = useState<PendingItem[]>(allPendingItemsInitial);
  const [reviewingItem, setReviewingItem] = useState<PendingItem | null>(null);
  const [hoveredTableId, setHoveredTableId] = useState<string | null>(null);

  function dismissItem(rowId: string) {
    setPendingItems((prev) => prev.filter((i) => i.row.id !== rowId));
    setReviewingItem(null);
  }

  // ── Search/filter logic ─────────────────────────────────────────────────
  type RowHit  = { table: DataTable; row: TableRow };
  type TableHit = { table: DataTable };

  const searchResults = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return null;
    const rowHits: RowHit[] = [];
    const tableHits: TableHit[] = [];
    tables.forEach((t) => {
      if (catFilter !== 'All' && t.category !== catFilter) return;
      const matchingRows = t.rows.filter(
        (r) => r.key.toLowerCase().includes(q) || r.value.toLowerCase().includes(q)
      );
      if (matchingRows.length > 0) {
        matchingRows.forEach((r) => rowHits.push({ table: t, row: r }));
      } else if (t.name.toLowerCase().includes(q)) {
        tableHits.push({ table: t });
      }
    });
    return { rowHits, tableHits };
  }, [search, catFilter]);

  const filteredTables = useMemo(() =>
    tables.filter((t) => catFilter === 'All' || t.category === catFilter),
    [catFilter]
  );

  // ── antd Table data ─────────────────────────────────────────────────────
  type TableRecord = { key: string; id: string; name: string; category: string; pending: number; table: DataTable };
  type SearchRecord = { key: string; tableName: string; paramKey: string; value: string; unit?: string; isPending: boolean; table: DataTable; row: TableRow };

  const tableData: TableRecord[] = filteredTables.map((t) => ({
    key: t.id, id: t.id, name: t.name, category: t.category,
    pending: pendingRows(t).length, table: t,
  }));

  const rowHitData: SearchRecord[] = (searchResults?.rowHits ?? []).map(({ table, row }) => ({
    key: `${table.id}-${row.id}`, tableName: table.name, paramKey: row.key,
    value: row.value, unit: row.unit, isPending: row.pendingChange?.status === 'pending',
    table, row,
  }));

  const tableHitData: TableRecord[] = (searchResults?.tableHits ?? []).map(({ table }) => ({
    key: table.id, id: table.id, name: table.name, category: table.category,
    pending: pendingRows(table).length, table,
  }));

  // ── Column definitions ──────────────────────────────────────────────────
  const tableColumns: ColumnsType<TableRecord> = [
    {
      title: 'Parameter', dataIndex: 'name', key: 'name',
      render: (name: string, record) => (
        <Space size={10} align="center">
          <TableOutlined style={{ color: '#bfbfbf', fontSize: 16, flexShrink: 0, display: 'flex' }} />
          <Space direction="vertical" size={0}>
            <Text strong style={{ fontSize: 13 }}>{name}</Text>
            <Text type="secondary" style={{ fontSize: 11 }}>
              {record.table.rows.slice(0, 3).map((r) => r.key).join(' · ')}
              {record.table.rows.length > 3 ? '…' : ''}
            </Text>
          </Space>
        </Space>
      ),
    },
    {
      title: 'Category', dataIndex: 'category', key: 'category', width: 130,
      render: (cat: string) => (
        <Tag style={{ fontSize: 11 }}>{cat}</Tag>
      ),
    },
    {
      title: 'Review', key: 'review', width: 130,
      render: (_: unknown, record) => record.pending > 0
        ? <Badge count={record.pending} size="small" offset={[4, 0]}><Tag color="warning" style={{ fontSize: 11 }}>pending</Tag></Badge>
        : null,
    },
  ];

  const searchRowColumns: ColumnsType<SearchRecord> = [
    {
      title: 'Result', key: 'result',
      render: (_: unknown, record) => (
        <Space size={6} wrap={false} style={{ overflow: 'hidden' }}>
          <Text type="secondary" style={{ fontSize: 11, flexShrink: 0 }}>{record.tableName}</Text>
          <Text type="secondary" style={{ fontSize: 11 }}>/</Text>
          <Text style={{ fontSize: 13 }}>{record.paramKey}</Text>
          <Text type="secondary" style={{ fontSize: 11 }}>:</Text>
          <Text strong style={{ fontSize: 13 }}>{record.value}</Text>
          {record.unit && <Text type="secondary" style={{ fontSize: 11 }}>{record.unit}</Text>}
          {record.isPending && <Tag color="warning" style={{ fontSize: 10, padding: '0 4px' }}>pending</Tag>}
        </Space>
      ),
    },
  ];

  const searchTableColumns: ColumnsType<TableRecord> = tableColumns;

  // ── Shared row click ────────────────────────────────────────────────────
  function onRowClick(table: DataTable) { setActiveTable(table); setSelectedRow(null); }

  const isSearching = !!searchResults;
  const totalPending = pendingItems.length;

  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          fontSize: 13,
          colorPrimary: '#1677ff',
          borderRadius: 4,
          colorBgContainer: '#ffffff',
        },
        components: {
          Table: { cellPaddingBlock: 8, cellPaddingInline: 12 },
          Button: { paddingInlineSM: 10 },
        },
      }}
    >
      <div style={{ width: WIDTH, height: HEIGHT, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>

        {/* ── Header ─────────────────────────────────────────────────── */}
        <div style={{ height: HDR_H, background: '#fff', borderBottom: '1px solid #d5d5d5', display: 'flex', alignItems: 'center', padding: '0 24px', flexShrink: 0, gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, background: NAV_BG, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 700 }}>P</span>
            </div>
            <Text strong style={{ fontSize: 15, color: '#1c2024' }}>Processor</Text>
          </div>
        </div>

        {/* ── Body ───────────────────────────────────────────────────── */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
          <Sidenav />

          {/* ── Content ──────────────────────────────────────────────── */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#fff' }}>

            {/* Page title bar */}
            <div style={{ padding: '20px 32px 16px', flexShrink: 0 }}>
              {activeTable ? (
                <Space align="center" size={6}>
                  <Button type="link" size="small" icon={<LeftOutlined />} onClick={() => setActiveTable(null)} style={{ padding: 0, fontSize: 13, color: '#595959' }}>
                    All tables
                  </Button>
                  <Text type="secondary" style={{ fontSize: 13 }}>/</Text>
                  <Text type="secondary" style={{ fontSize: 13 }}>{activeTable.category}</Text>
                  <Text type="secondary" style={{ fontSize: 13 }}>/</Text>
                  <Title level={4} style={{ margin: 0 }}>{activeTable.name}</Title>
                </Space>
              ) : (
                <Title level={4} style={{ margin: 0, color: '#1c2024' }}>CDMS — Compliance parameters</Title>
              )}
            </div>

            {/* Main content area */}
            <div style={{ flex: 1, padding: '0 32px 0', display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
              {activeTable ? (
                <TableDetailView table={activeTable} selectedRow={selectedRow} setSelectedRow={setSelectedRow} />
              ) : (
                <>
                  {/* Search + filter toolbar */}
                  <div style={{ padding: '14px 0 14px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    <Input
                      prefix={<SearchOutlined style={{ color: isSearching ? '#1677ff' : '#bfbfbf' }} />}
                      placeholder="Search tables, parameters, values…"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      allowClear
                      style={{ flex: 1, fontSize: 13 }}
                    />
                    <Segmented
                      options={['All', 'Légal', 'Conventionnel']}
                      value={catFilter}
                      onChange={(v) => setCatFilter(v as string)}
                      size="small"
                      style={{ fontSize: 12, flexShrink: 0 }}
                    />
                  </div>

                  {/* Table area */}
                  <div style={{ flex: 1, overflow: 'auto', paddingBottom: 32 }}>
                    {isSearching ? (
                      <>
                        {searchResults!.rowHits.length > 0 && (
                          <>
                            <div style={{ padding: '8px 16px 4px', background: '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                              <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                                Values — {searchResults!.rowHits.length} match{searchResults!.rowHits.length !== 1 ? 'es' : ''}
                              </Text>
                            </div>
                            <Table<SearchRecord>
                              dataSource={rowHitData}
                              columns={searchRowColumns}
                              rowKey="key"
                              size="small"
                              showHeader={false}
                              pagination={false}
                              onRow={(record) => ({
                                onClick: () => onRowClick(record.table),
                                onMouseEnter: () => setHoveredTableId(record.table.id),
                                onMouseLeave: () => setHoveredTableId(null),
                                style: { cursor: 'pointer' },
                              })}
                            />
                          </>
                        )}
                        {searchResults!.tableHits.length > 0 && (
                          <>
                            <div style={{ padding: '8px 16px 4px', background: '#fafafa', borderBottom: '1px solid #f0f0f0', borderTop: searchResults!.rowHits.length > 0 ? '2px solid #f0f0f0' : 'none' }}>
                              <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                                Tables — {searchResults!.tableHits.length} match{searchResults!.tableHits.length !== 1 ? 'es' : ''}
                              </Text>
                            </div>
                            <Table<TableRecord>
                              dataSource={tableHitData}
                              columns={searchTableColumns}
                              rowKey="key"
                              size="small"
                              showHeader={false}
                              pagination={false}
                              onRow={(record) => ({
                                onClick: () => onRowClick(record.table),
                                onMouseEnter: () => setHoveredTableId(record.id),
                                onMouseLeave: () => setHoveredTableId(null),
                                style: { cursor: 'pointer' },
                              })}
                            />
                          </>
                        )}
                        {searchResults!.rowHits.length === 0 && searchResults!.tableHits.length === 0 && (
                          <div style={{ padding: 40, textAlign: 'center' }}>
                            <Text type="secondary">No results for "{search}".</Text>
                          </div>
                        )}
                      </>
                    ) : (
                      <Table<TableRecord>
                        dataSource={tableData}
                        columns={tableColumns}
                        rowKey="key"
                        size="small"
                        pagination={false}
                        onRow={(record) => ({
                          onClick: () => onRowClick(record.table),
                          onMouseEnter: () => setHoveredTableId(record.id),
                          onMouseLeave: () => setHoveredTableId(null),
                          style: { cursor: 'pointer' },
                        })}
                        rowClassName={(record) =>
                          hoveredTableId === record.id ? 'cdms-row-hover' : ''
                        }
                      />
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ── Review panel — hidden when inside a table ────────────── */}
          {!activeTable && <div style={{ width: PANEL_W, flexShrink: 0, borderLeft: '1px solid #d5d5d5', background: '#fff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid #f0f0f0', flexShrink: 0 }}>
              <Space align="center">
                <Text strong style={{ fontSize: 15, color: '#1c2024' }}>Pending reviews</Text>
                {totalPending > 0 && <Badge count={totalPending} size="small" color="#faad14" />}
              </Space>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
              {pendingItems.length === 0 && (
                <div style={{ padding: '24px 16px', textAlign: 'center' }}>
                  <Text type="secondary" style={{ fontSize: 13 }}>No pending changes.</Text>
                </div>
              )}
              {pendingItems.map((item) => {
                const c = item.row.pendingChange!;
                const isHighlighted = hoveredTableId === item.table.id;
                return (
                  <div
                    key={item.row.id}
                    style={{
                      padding: '10px 16px',
                      borderBottom: '1px solid #f5f5f5',
                      borderLeft: isHighlighted ? '3px solid #1677ff' : '3px solid transparent',
                      background: isHighlighted ? '#e6f4ff' : '#fff',
                    }}
                  >
                    {/* Table + date */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                      <Text strong style={{ fontSize: 12, color: isHighlighted ? '#1677ff' : '#1c2024', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.table.name}
                      </Text>
                      <Text type="secondary" style={{ fontSize: 11, flexShrink: 0 }}>{c.date}</Text>
                    </div>
                    {/* Key + diff */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                      <Text style={{ fontSize: 12, color: '#595959', maxWidth: '42%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.row.key}
                      </Text>
                      <Text delete type="secondary" style={{ fontSize: 12 }}>{c.currentValue}</Text>
                      <Text type="secondary" style={{ fontSize: 11 }}>→</Text>
                      <Text strong style={{ fontSize: 12, color: '#1677ff' }}>{c.proposedValue}</Text>
                      {item.row.unit && <Text type="secondary" style={{ fontSize: 11 }}>{item.row.unit}</Text>}
                    </div>
                    {/* Proposer + action */}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Text type="secondary" style={{ fontSize: 11, flex: 1 }}>{c.proposedBy}</Text>
                      <Button
                        type="link"
                        size="small"
                        style={{ padding: 0, fontSize: 12, height: 'auto' }}
                        onClick={() => setReviewingItem(item)}
                      >
                        Review →
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>}
        </div>

        {/* ── Review detail drawer ─────────────────────────────────── */}
        <ReviewDrawer
          item={reviewingItem}
          onClose={() => setReviewingItem(null)}
          onAccept={() => reviewingItem && dismissItem(reviewingItem.row.id)}
          onReject={() => reviewingItem && dismissItem(reviewingItem.row.id)}
        />

        {/* ── Row detail panel — anchored to the app frame ─────────── */}
        {activeTable && selectedRow && (
          <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 380, boxShadow: '-6px 0 32px rgba(0,0,0,0.14)', zIndex: 30 }}>
            <RowDetailPanel
              key={selectedRow.id}
              row={selectedRow}
              onClose={() => setSelectedRow(null)}
            />
          </div>
        )}
      </div>

      {/* Inline styles for table row states */}
      <style>{`
        .cdms-row-pending td { background: #fffbe6 !important; }
        .cdms-row-selected td { background: #e6f4ff !important; }
        .ant-table-row:hover td { background: #f0f7ff !important; }
      `}</style>
    </ConfigProvider>
  );
}
