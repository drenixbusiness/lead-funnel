'use client';

import type { FunnelSummary } from '../types/funnel';

const CARD_STYLE: React.CSSProperties = {
  background: '#fff',
  border: '0.5px solid #c2e8d6',
  borderRadius: 10,
  padding: '12px 16px',
  flex: '1 1 130px',
  minWidth: 120,
};

function pct(n: number) { return `${n.toFixed(1)}%`; }

export default function KpiBar({ s }: { s: FunnelSummary }) {
  const kpis = [
    { label: 'Total leads',     value: s.total_leads.toLocaleString(),   color: '#085041' },
    { label: 'Yes',             value: s.yes.toLocaleString(),           sub: pct(s.yes_pct),                        color: '#1D9E75' },
    { label: 'No',              value: s.no.toLocaleString(),            sub: pct(s.no_pct),                         color: '#E24B4A' },
    { label: 'Follow-up',       value: s.yes_followup.toLocaleString(),  sub: pct(s.followup_of_total) + ' of total', color: '#185FA5' },
    { label: 'Rejected',        value: s.yes_reject.toLocaleString(),    sub: pct(s.yes_reject_pct) + ' of Yes',     color: '#9ca3af' },
    { label: 'Not valid',       value: s.yes_not_valid.toLocaleString(), sub: pct(s.yes_not_valid_pct) + ' of Yes',  color: '#C2410C' },
    { label: 'N/A',             value: s.no_na.toLocaleString(),         sub: pct(s.no_na_pct) + ' of No',          color: '#BA7517' },
    { label: 'Not reachable',   value: s.no_not_reachable.toLocaleString(), sub: pct(s.no_not_reachable_pct) + ' of No', color: '#534AB7' },
  ];

  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      {kpis.map((k) => (
        <div key={k.label} style={CARD_STYLE}>
          <div style={{ fontSize: 22, fontWeight: 800, color: k.color, lineHeight: 1 }}>{k.value}</div>
          {k.sub && <div style={{ fontSize: 11, fontWeight: 600, color: k.color, opacity: 0.75, marginTop: 2 }}>{k.sub}</div>}
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>{k.label}</div>
        </div>
      ))}
    </div>
  );
}
