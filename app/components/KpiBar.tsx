'use client';

import type { FunnelSummary } from '../types/funnel';

function pct(n: number) { return `${n.toFixed(1)}%`; }

interface Kpi {
  label: string;
  value: string;
  sub?: string;
  color: string;
  bg: string;
  border: string;
  group?: 'total' | 'yes' | 'no';
}

export default function KpiBar({ s }: { s: FunnelSummary }) {
  const kpis: Kpi[] = [
    {
      label: 'Total leads', value: s.total_leads.toLocaleString(),
      color: '#085041', bg: 'rgba(8,80,65,0.07)', border: '#085041', group: 'total',
    },
    {
      label: 'Yes', value: s.yes.toLocaleString(), sub: pct(s.yes_pct) + ' of total',
      color: '#0e7a58', bg: 'rgba(29,158,117,0.13)', border: '#1D9E75', group: 'yes',
    },
    {
      label: 'No', value: s.no.toLocaleString(), sub: pct(s.no_pct) + ' of total',
      color: '#c0392b', bg: 'rgba(226,75,74,0.10)', border: '#E24B4A', group: 'no',
    },
    {
      label: 'Follow-up', value: s.yes_followup.toLocaleString(), sub: pct(s.followup_of_total) + ' of total',
      color: '#185FA5', bg: 'rgba(24,95,165,0.07)', border: 'rgba(24,95,165,0.3)', group: 'yes',
    },
    {
      label: 'Rejected', value: s.yes_reject.toLocaleString(), sub: pct(s.yes_reject_pct) + ' of Yes',
      color: '#6b7280', bg: 'rgba(156,163,175,0.08)', border: 'rgba(156,163,175,0.35)', group: 'yes',
    },
    {
      label: 'Not valid', value: s.yes_not_valid.toLocaleString(), sub: pct(s.yes_not_valid_pct) + ' of Yes',
      color: '#C2410C', bg: 'rgba(194,65,12,0.07)', border: 'rgba(194,65,12,0.3)', group: 'yes',
    },
    {
      label: 'N/A', value: s.no_na.toLocaleString(), sub: pct(s.no_na_pct) + ' of No',
      color: '#BA7517', bg: 'rgba(186,117,23,0.08)', border: 'rgba(186,117,23,0.3)', group: 'no',
    },
    {
      label: 'Not reachable', value: s.no_not_reachable.toLocaleString(), sub: pct(s.no_not_reachable_pct) + ' of No',
      color: '#534AB7', bg: 'rgba(83,74,183,0.07)', border: 'rgba(83,74,183,0.3)', group: 'no',
    },
  ];

  // Group label bars above the sub-tiles
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>

      {/* Top row: Total + group labels */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'stretch' }}>

        {/* Total */}
        <div style={{
          background: 'rgba(8,80,65,0.07)', border: '1.5px solid #085041',
          borderRadius: 10, padding: '12px 18px', minWidth: 120, flex: '0 0 auto',
        }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#085041', lineHeight: 1 }}>{s.total_leads.toLocaleString()}</div>
          <div style={{ fontSize: 11, color: '#085041', marginTop: 4, fontWeight: 600 }}>Total leads</div>
        </div>

        {/* YES group */}
        <div style={{
          flex: 1, minWidth: 280,
          background: 'rgba(29,158,117,0.06)',
          border: '1.5px solid #1D9E75',
          borderRadius: 10, padding: '10px 14px',
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#1D9E75', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            ✓ Yes — {s.yes.toLocaleString()} <span style={{ fontWeight: 500, opacity: 0.8 }}>({pct(s.yes_pct)} of total)</span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {kpis.filter(k => k.group === 'yes' && k.label !== 'Yes').map(k => (
              <div key={k.label} style={{
                background: k.bg, border: `1px solid ${k.border}`,
                borderRadius: 8, padding: '8px 14px', flex: '1 1 100px', minWidth: 90,
              }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: k.color, lineHeight: 1 }}>{k.value}</div>
                {k.sub && <div style={{ fontSize: 10, fontWeight: 600, color: k.color, opacity: 0.8, marginTop: 2 }}>{k.sub}</div>}
                <div style={{ fontSize: 10, color: '#6b7280', marginTop: 3, fontWeight: 500 }}>{k.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* NO group */}
        <div style={{
          flex: 1, minWidth: 220,
          background: 'rgba(226,75,74,0.06)',
          border: '1.5px solid #E24B4A',
          borderRadius: 10, padding: '10px 14px',
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#E24B4A', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            ✗ No — {s.no.toLocaleString()} <span style={{ fontWeight: 500, opacity: 0.8 }}>({pct(s.no_pct)} of total)</span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {kpis.filter(k => k.group === 'no' && k.label !== 'No').map(k => (
              <div key={k.label} style={{
                background: k.bg, border: `1px solid ${k.border}`,
                borderRadius: 8, padding: '8px 14px', flex: '1 1 100px', minWidth: 90,
              }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: k.color, lineHeight: 1 }}>{k.value}</div>
                {k.sub && <div style={{ fontSize: 10, fontWeight: 600, color: k.color, opacity: 0.8, marginTop: 2 }}>{k.sub}</div>}
                <div style={{ fontSize: 10, color: '#6b7280', marginTop: 3, fontWeight: 500 }}>{k.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
