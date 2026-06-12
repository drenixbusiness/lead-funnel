'use client';

import type { LeadDisposition } from '../types/funnel';

function pct(n: number, d: number) {
  return d > 0 ? `${((n / d) * 100).toFixed(1)}%` : '—';
}

const TH: React.CSSProperties = {
  padding: '8px 12px', fontSize: 11, fontWeight: 600, color: '#6b7280',
  background: '#f8fdf9', borderBottom: '1px solid #e5e7eb',
  textAlign: 'center', whiteSpace: 'nowrap', position: 'sticky', top: 0,
};
const TD = (accent?: string): React.CSSProperties => ({
  padding: '8px 12px', fontSize: 12, fontWeight: accent ? 700 : 400,
  color: accent ?? '#374151', textAlign: 'center', whiteSpace: 'nowrap',
  borderBottom: '0.5px solid #f0f0f0',
});

export default function MonthlyTable({ data }: { data: LeadDisposition[] }) {
  return (
    <div style={{ overflowX: 'auto', borderRadius: 10, border: '0.5px solid #c2e8d6' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: '#fff' }}>
        <thead>
          <tr>
            <th style={{ ...TH, textAlign: 'left', position: 'sticky', left: 0, zIndex: 2, background: '#f8fdf9' }}>Month</th>
            <th style={{ ...TH, color: '#085041' }}>Total</th>
            <th style={{ ...TH, color: '#1D9E75' }}>Yes</th>
            <th style={{ ...TH, color: '#1D9E75' }}>Yes %</th>
            <th style={{ ...TH, color: '#E24B4A' }}>No</th>
            <th style={{ ...TH, color: '#E24B4A' }}>No %</th>
            <th style={{ ...TH, color: '#9ca3af' }}>Reject</th>
            <th style={{ ...TH, color: '#9ca3af' }}>Rej % of Yes</th>
            <th style={{ ...TH, color: '#185FA5' }}>Follow-up</th>
            <th style={{ ...TH, color: '#185FA5' }}>F/up % of Yes</th>
            <th style={{ ...TH, color: '#185FA5' }}>F/up % of Total</th>
            <th style={{ ...TH, color: '#C2410C' }}>Not valid</th>
            <th style={{ ...TH, color: '#C2410C' }}>N.Valid % of Yes</th>
            <th style={{ ...TH, color: '#BA7517' }}>N/A</th>
            <th style={{ ...TH, color: '#BA7517' }}>N/A % of No</th>
            <th style={{ ...TH, color: '#534AB7' }}>Not reachable</th>
            <th style={{ ...TH, color: '#534AB7' }}>Not reach. % of No</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r, i) => (
            <tr key={r.month} style={{ background: i % 2 === 0 ? '#fff' : 'rgba(29,158,117,0.03)' }}>
              <td style={{ ...TD(), textAlign: 'left', fontWeight: 600, color: '#1a1a1a', position: 'sticky', left: 0, background: i % 2 === 0 ? '#fff' : 'rgba(240,250,245,0.9)' }}>
                {r.month}
              </td>
              <td style={TD('#085041')}>{r.total_leads.toLocaleString()}</td>
              <td style={TD('#1D9E75')}>{r.yes}</td>
              <td style={TD('#1D9E75')}>{pct(r.yes, r.total_leads)}</td>
              <td style={TD('#E24B4A')}>{r.no}</td>
              <td style={TD('#E24B4A')}>{pct(r.no, r.total_leads)}</td>
              <td style={TD('#9ca3af')}>{r.yes_reject}</td>
              <td style={TD('#9ca3af')}>{pct(r.yes_reject, r.yes)}</td>
              <td style={TD('#185FA5')}>{r.yes_followup}</td>
              <td style={TD('#185FA5')}>{pct(r.yes_followup, r.yes)}</td>
              <td style={TD('#185FA5')}>{pct(r.yes_followup, r.total_leads)}</td>
              <td style={TD('#C2410C')}>{r.yes_not_valid}</td>
              <td style={TD('#C2410C')}>{pct(r.yes_not_valid, r.yes)}</td>
              <td style={TD('#BA7517')}>{r.no_na}</td>
              <td style={TD('#BA7517')}>{pct(r.no_na, r.no)}</td>
              <td style={TD('#534AB7')}>{r.no_not_reachable}</td>
              <td style={TD('#534AB7')}>{pct(r.no_not_reachable, r.no)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
