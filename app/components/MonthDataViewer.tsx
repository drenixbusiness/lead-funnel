'use client';

import { useState, useRef, useEffect } from 'react';
import type { LeadDisposition } from '../types/funnel';

function pct(n: number, d: number) {
  return d > 0 ? `${((n / d) * 100).toFixed(1)}%` : '—';
}

const METRICS: { label: string; fn: (r: LeadDisposition) => string; accent: string }[] = [
  { label: 'Total leads',           fn: (r) => r.total_leads.toLocaleString(),                                                  accent: '#085041' },
  { label: 'Yes',                   fn: (r) => `${r.yes} (${pct(r.yes, r.total_leads)})`,                                       accent: '#1D9E75' },
  { label: 'No',                    fn: (r) => `${r.no} (${pct(r.no, r.total_leads)})`,                                         accent: '#E24B4A' },
  { label: '— Follow-up',          fn: (r) => `${r.yes_followup} (${pct(r.yes_followup, r.yes)} of Yes)`,                      accent: '#185FA5' },
  { label: '— Reject',             fn: (r) => `${r.yes_reject} (${pct(r.yes_reject, r.yes)} of Yes)`,                          accent: '#9ca3af' },
  { label: '— Not valid',          fn: (r) => `${r.yes_not_valid} (${pct(r.yes_not_valid, r.yes)} of Yes)`,                    accent: '#C2410C' },
  { label: '— N/A',                fn: (r) => `${r.no_na} (${pct(r.no_na, r.no)} of No)`,                                     accent: '#BA7517' },
  { label: '— Not reachable',      fn: (r) => `${r.no_not_reachable} (${pct(r.no_not_reachable, r.no)} of No)`,                accent: '#534AB7' },
  { label: 'Follow-up % of total', fn: (r) => pct(r.yes_followup, r.total_leads),                                              accent: '#185FA5' },
  { label: 'Answer rate (Yes %)',  fn: (r) => pct(r.yes, r.total_leads),                                                       accent: '#1D9E75' },
  { label: 'No rate',              fn: (r) => pct(r.no, r.total_leads),                                                        accent: '#E24B4A' },
];

export default function MonthDataViewer({ data }: { data: LeadDisposition[] }) {
  const allMonths = data.map((r) => r.month);
  const [selected, setSelected] = useState<string[]>([allMonths[allMonths.length - 1] ?? '']);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function h(e: MouseEvent) { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  function toggle(m: string) {
    setSelected((p) => p.includes(m) ? p.filter((x) => x !== m) : [...p, m]);
  }

  const cols = data.filter((r) => selected.includes(r.month));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1a1a' }}>Monthly data viewer</div>
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>Select months to review funnel data</div>
        </div>
        <div ref={ref} style={{ position: 'relative' }}>
          <button onClick={() => setOpen((v) => !v)} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
            background: open ? '#085041' : '#fff',
            border: '1px solid #c2e8d6', fontSize: 12, fontWeight: 600,
            color: open ? '#fff' : '#085041',
          }}>
            {selected.length === 0 ? 'Select months' : selected.length === allMonths.length ? 'All months' : selected.length === 1 ? selected[0] : `${selected.length} months`}
            <span style={{ fontSize: 9 }}>{open ? '▲' : '▼'}</span>
          </button>
          {open && (
            <div style={{
              position: 'absolute', right: 0, top: 'calc(100% + 6px)',
              background: '#fff', border: '1px solid #c2e8d6', borderRadius: 10,
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)', zIndex: 100, minWidth: 180, padding: '8px 0',
            }}>
              <div style={{ display: 'flex', gap: 6, padding: '4px 12px 8px', borderBottom: '0.5px solid #e5e7eb' }}>
                <button onClick={() => setSelected([...allMonths])} style={{ fontSize: 11, color: '#1D9E75', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>All</button>
                <span style={{ color: '#d1d5db' }}>|</span>
                <button onClick={() => setSelected([])} style={{ fontSize: 11, color: '#E24B4A', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Clear</button>
              </div>
              {allMonths.map((m) => {
                const checked = selected.includes(m);
                return (
                  <label key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', cursor: 'pointer', background: checked ? 'rgba(29,158,117,0.07)' : 'transparent' }}>
                    <input type="checkbox" checked={checked} onChange={() => toggle(m)} style={{ accentColor: '#1D9E75', width: 14, height: 14 }} />
                    <span style={{ fontSize: 12, color: '#1a1a1a', fontWeight: checked ? 600 : 400 }}>{m}</span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {cols.length === 0 ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', fontSize: 12 }}>
          Select at least one month
        </div>
      ) : (
        <div style={{ flex: 1, overflowX: 'auto', overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, background: '#fff' }}>
            <thead>
              <tr>
                <th style={{ padding: '6px 10px', fontSize: 11, fontWeight: 600, color: '#6b7280', background: '#f8fdf9', borderBottom: '1px solid #e5e7eb', textAlign: 'left', position: 'sticky', top: 0, left: 0, zIndex: 2 }}>
                  Metric
                </th>
                {cols.map((c) => (
                  <th key={c.month} style={{ padding: '6px 14px', fontSize: 11, fontWeight: 700, color: '#085041', background: '#f8fdf9', borderBottom: '1px solid #e5e7eb', textAlign: 'center', position: 'sticky', top: 0, whiteSpace: 'nowrap' }}>
                    {c.month}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {METRICS.map((m, i) => (
                <tr key={m.label} style={{ background: i % 2 === 0 ? '#fff' : 'rgba(29,158,117,0.03)' }}>
                  <td style={{ padding: '7px 10px', color: '#374151', fontWeight: 500, borderBottom: '0.5px solid #f0f0f0', whiteSpace: 'nowrap', position: 'sticky', left: 0, background: i % 2 === 0 ? '#fff' : 'rgba(240,250,245,0.9)', paddingLeft: m.label.startsWith('—') ? 20 : 10 }}>
                    {m.label}
                  </td>
                  {cols.map((c) => (
                    <td key={c.month} style={{ padding: '7px 14px', textAlign: 'center', fontWeight: 700, color: m.accent, borderBottom: '0.5px solid #f0f0f0', whiteSpace: 'nowrap', fontSize: 13 }}>
                      {m.fn(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
