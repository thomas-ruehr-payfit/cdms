import VariationF from './variations/VariationF';
import VariationG from './variations/VariationG';

const variations = [
  {
    id: 'F',
    label: 'Variation F — Wireframe',
    subtitle: 'Directory + collapsible review queue · custom tokens',
    component: <VariationF />,
  },
  {
    id: 'G',
    label: 'Variation G — Ant Design skin',
    subtitle: 'Figma shell (nav · header · panel) · antd components',
    component: <VariationG />,
  },
];

export default function Canvas() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#e5e7eb',
      padding: '56px',
      display: 'flex',
      flexDirection: 'row',
      gap: '56px',
      alignItems: 'flex-start',
      overflowX: 'auto',
    }}>
      {variations.map((v) => (
        <div key={v.id} style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {v.label}
            </div>
            <div style={{ fontSize: 12, color: '#6b7280', marginTop: '2px' }}>
              {v.subtitle}
            </div>
          </div>
          <div style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.10)', background: '#fff' }}>
            {v.component}
          </div>
        </div>
      ))}
    </div>
  );
}
