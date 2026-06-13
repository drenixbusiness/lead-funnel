'use client';

import type { LeadDisposition } from '../types/funnel';

function pct(n: number, d: number) {
  return d > 0 ? `${((n / d) * 100).toFixed(1)}%` : '—';
}

const TH_BASE: React.CSSProperties = {
  padding: '8px 12px', fontSize: 11, fontWeight: 600,
  borderBottom: '1px solid #e5e7eb', textAlign: 'center',
  whiteSpace: 'nowrap', position: 'sticky', top: 0,
};

const TH_GROUP: React.CSSProperties = {
  padding: '4px 0', fontSize: 10, fontWeight: 700,
  textAlign: 'center', whiteSpace: 'nowrap', position: 'sticky', top: 0,
  letterSpacing: '0.05em', textTransform: 'uppercase',
};

// Sub-column header — lighter, indented feel
const TH_SUB = (color: string): React.CSSProperties => ({
  ...TH_BASE,
  color,
  background: '#f8fdf9',
  fontSize: 10,
  fontWeight: 500,
  paddingTop: 4,
  paddingBottom: 6,
});

// Bold group header cell
const TH_BOLD = (bg: string, color: string): React.CSSProperties => ({
  ...TH_BASE,
  background: bg,
  color,
  fontWeight: 800,
  fontSize: 12,
  borderBottom: 'none',
});

const TD_BASE = (accent?: string, bg?: string): React.CSSProperties => ({
  padding: '9px 12px', fontSize: 12, fontWeight: accent ? 700 : 400,
  color: accent ?? '#374151', textAlign: 'center', whiteSpace: 'nowrap',
  borderBottom: '0.5px solid #f0f0f0',
  background: bg ?? 'transparent',
});

// Yes group background tint
const YES_BG   = 'rgba(29,158,117,0.07)';
const NO_BG    = 'rgba(226,75,74,0.06)';
const TOTAL_BG = 'rgba(8,80,65,0.05)';

export default function MonthlyTable({ data }: { data: LeadDisposition[] }) {
  return (
    <div style={{ overflowX: 'auto', borderRadius: 10, border: '0.5px solid #c2e8d6' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: '#fff' }}>
        <thead>
          {/* Row 1 — group labels */}
          <tr>
            <th rowSpan={2} style={{ ...TH_BASE, textAlign: 'left', position: 'sticky', left: 0, zIndex: 3, background: '#f8fdf9', color: '#6b7280', verticalAlign: 'bottom' }}>Month</th>
            <th rowSpan={2} style={{ ...TH_BOLD(TOTAL_BG, '#085041'), verticalAlign: 'bottom', borderBottom: '1px solid #e5e7eb' }}>Total</th>

            {/* YES group */}
            <th colSpan={4} style={{ ...TH_GROUP, background: YES_BG, color: '#1D9E75', borderBottom: '1px solid rgba(29,158,117,0.25)', borderLeft: '2px solid #1D9E75' }}>
              ✓ YES
            </th>

            {/* NO group */}
            <th colSpan={4} style={{ ...TH_GROUP, background: NO_BG, color: '#E24B4A', borderBottom: '1px solid rgba(226,75,74,0.25)', borderLeft: '2px solid #E24B4A' }}>
              ✗ NO
            </th>
          </tr>

          {/* Row 2 — sub-column labels */}
          <tr>
            {/* YES sub-cols */}
            <th style={{ ...TH_SUB('#1D9E75'), background: YES_BG, borderLeft: '2px solid #1D9E75' }}>Count</th>
            <th style={{ ...TH_SUB('#185FA5'), background: YES_BG }}>Follow-up</th>
            <th style={{ ...TH_SUB('#9ca3af'), background: YES_BG }}>Rejected</th>
            <th style={{ ...TH_SUB('#C2410C'), background: YES_BG }}>Not valid</th>

            {/* NO sub-cols */}
            <th style={{ ...TH_SUB('#E24B4A'), background: NO_BG, borderLeft: '2px solid #E24B4A' }}>Count</th>
            <th style={{ ...TH_SUB('#BA7517'), background: NO_BG }}>N/A</th>
            <th style={{ ...TH_SUB('#534AB7'), background: NO_BG }}>Not reach.</th>
            <th style={{ ...TH_SUB('#E24B4A'), background: NO_BG }}>No %</th>
          </tr>
        </thead>

        <tbody>
          {data.map((r, i) => {
            const rowBg = i % 2 === 0 ? '#fff' : 'rgba(29,158,117,0.02)';
            const stickyBg = i % 2 === 0 ? '#fff' : 'rgba(240,250,245,0.95)';
            return (
              <tr key={r.month} style={{ background: rowBg }}>
                {/* Month */}
                <td style={{ ...TD_BASE(undefined, stickyBg), textAlign: 'left', fontWeight: 700, color: '#1a1a1a', position: 'sticky', left: 0 }}>
                  {r.month}
                </td>

                {/* Total */}
                <td style={{ ...TD_BASE('#085041', TOTAL_BG), fontWeight: 800, fontSize: 13 }}>
                  {r.total_leads.toLocaleString()}
                </td>

                {/* YES group */}
                <td style={{ ...TD_BASE('#1D9E75', YES_BG), fontWeight: 800, fontSize: 13, borderLeft: '2px solid rgba(29,158,117,0.3)' }}>
                  {r.yes}
                  <span style={{ fontSize: 10, fontWeight: 500, opacity: 0.75, marginLeft: 4 }}>({pct(r.yes, r.total_leads)})</span>
                </td>
                <td style={{ ...TD_BASE('#185FA5', YES_BG) }}>
                  {r.yes_followup}
                  <span style={{ fontSize: 10, opacity: 0.7, marginLeft: 3 }}>({pct(r.yes_followup, r.yes)})</span>
                </td>
                <td style={{ ...TD_BASE('#9ca3af', YES_BG) }}>
                  {r.yes_reject}
                  <span style={{ fontSize: 10, opacity: 0.7, marginLeft: 3 }}>({pct(r.yes_reject, r.yes)})</span>
                </td>
                <td style={{ ...TD_BASE('#C2410C', YES_BG) }}>
                  {r.yes_not_valid}
                  <span style={{ fontSize: 10, opacity: 0.7, marginLeft: 3 }}>({pct(r.yes_not_valid, r.yes)})</span>
                </td>

                {/* NO group */}
                <td style={{ ...TD_BASE('#E24B4A', NO_BG), fontWeight: 800, fontSize: 13, borderLeft: '2px solid rgba(226,75,74,0.3)' }}>
                  {r.no}
                  <span style={{ fontSize: 10, fontWeight: 500, opacity: 0.75, marginLeft: 4 }}>({pct(r.no, r.total_leads)})</span>
                </td>
                <td style={{ ...TD_BASE('#BA7517', NO_BG) }}>
                  {r.no_na}
                  <span style={{ fontSize: 10, opacity: 0.7, marginLeft: 3 }}>({pct(r.no_na, r.no)})</span>
                </td>
                <td style={{ ...TD_BASE('#534AB7', NO_BG) }}>
                  {r.no_not_reachable}
                  <span style={{ fontSize: 10, opacity: 0.7, marginLeft: 3 }}>({pct(r.no_not_reachable, r.no)})</span>
                </td>
                <td style={{ ...TD_BASE('#E24B4A', NO_BG) }}>
                  {pct(r.no, r.total_leads)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
