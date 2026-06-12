'use client';

import { useState } from 'react';
import type { FunnelSummary, LeadDisposition } from '../types/funnel';
import { computeSummary } from '../utils/computeFunnel';

interface NodeProps {
  label: string;
  count: number;
  pct?: string;
  subLabel?: string;
  color: string;
  light: string;
  border: string;
  large?: boolean;
}

function Node({ label, count, pct, subLabel, color, light, border, large }: NodeProps) {
  return (
    <div style={{
      background: light,
      border: `1.5px solid ${border}`,
      borderRadius: 12,
      padding: large ? '16px 20px' : '10px 14px',
      textAlign: 'center',
      minWidth: large ? 150 : 120,
      position: 'relative',
    }}>
      <div style={{ fontSize: large ? 28 : 22, fontWeight: 800, color, lineHeight: 1 }}>
        {count.toLocaleString()}
      </div>
      {pct && (
        <div style={{ fontSize: 11, fontWeight: 700, color, marginTop: 2, opacity: 0.8 }}>
          {pct}
        </div>
      )}
      <div style={{ fontSize: 10, fontWeight: 600, color: '#374151', marginTop: 3 }}>{label}</div>
      {subLabel && <div style={{ fontSize: 9, color: '#6b7280', marginTop: 1 }}>{subLabel}</div>}
    </div>
  );
}

const COLORS = {
  total:         { color: '#085041', light: 'rgba(8,80,65,0.07)',    border: '#085041' },
  yes:           { color: '#1D9E75', light: 'rgba(29,158,117,0.1)',  border: '#1D9E75' },
  no:            { color: '#E24B4A', light: 'rgba(226,75,74,0.08)',  border: '#E24B4A' },
  followup:      { color: '#185FA5', light: 'rgba(24,95,165,0.1)',   border: '#185FA5' },
  reject:        { color: '#9ca3af', light: 'rgba(156,163,175,0.1)', border: '#d1d5db' },
  not_valid:     { color: '#C2410C', light: 'rgba(194,65,12,0.08)',  border: '#C2410C' },
  na:            { color: '#BA7517', light: 'rgba(186,117,23,0.1)',  border: '#BA7517' },
  not_reachable: { color: '#534AB7', light: 'rgba(83,74,183,0.1)',   border: '#534AB7' },
};

function VLine({ color = '#c2e8d6', height = 20 }: { color?: string; height?: number }) {
  return <div style={{ width: 2, height, background: color, margin: '0 auto' }} />;
}

function HBar({ color = '#c2e8d6' }: { color?: string }) {
  return <div style={{ height: 2, flex: 1, background: color }} />;
}

function Tree({ s }: { s: FunnelSummary }) {
  const f = (n: number) => `${n.toFixed(1)}%`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, padding: '0 8px', overflowX: 'auto' }}>
      {/* Row 1 — Total */}
      <Node label="Total Leads" count={s.total_leads} large {...COLORS.total} />
      <VLine />

      {/* Horizontal split Yes / No */}
      <div style={{ display: 'flex', alignItems: 'flex-end', width: '100%', maxWidth: 680, justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#1D9E75', alignSelf: 'center' }}>{f(s.yes_pct)}</div>
          <HBar />
        </div>
        <div style={{ width: 2, height: 20, background: '#c2e8d6' }} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', flex: 1 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#E24B4A', alignSelf: 'center' }}>{f(s.no_pct)}</div>
          <HBar />
        </div>
      </div>

      {/* Row 2 — Yes / No */}
      <div style={{ display: 'flex', gap: 40, width: '100%', maxWidth: 680, justifyContent: 'center' }}>
        <Node label="Yes" count={s.yes} pct={f(s.yes_pct)} subLabel="of total" {...COLORS.yes} />
        <Node label="No" count={s.no} pct={f(s.no_pct)} subLabel="of total" {...COLORS.no} />
      </div>

      {/* Connector row */}
      <div style={{ display: 'flex', gap: 40, width: '100%', maxWidth: 680, justifyContent: 'center' }}>
        {/* Yes → 3 outcomes */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
          <VLine height={14} />
          <div style={{ display: 'flex', width: '100%', alignItems: 'flex-end', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#9ca3af' }}>{f(s.yes_reject_pct)}</div>
              <HBar color="#d1d5db" />
            </div>
            <div style={{ width: 2, height: 14, background: '#c2e8d6' }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#185FA5' }}>{f(s.yes_followup_pct)}</div>
              <HBar color="#185FA5" />
            </div>
            <div style={{ width: 2, height: 14, background: '#c2e8d6' }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#C2410C' }}>{f(s.yes_not_valid_pct)}</div>
              <HBar color="#C2410C" />
            </div>
          </div>
        </div>

        {/* No → 2 outcomes */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
          <VLine height={14} />
          <div style={{ display: 'flex', width: '100%', alignItems: 'flex-end', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#BA7517' }}>{f(s.no_na_pct)}</div>
              <HBar color="#BA7517" />
            </div>
            <div style={{ width: 2, height: 14, background: '#c2e8d6' }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#534AB7' }}>{f(s.no_not_reachable_pct)}</div>
              <HBar color="#534AB7" />
            </div>
          </div>
        </div>
      </div>

      {/* Row 3 — leaf nodes */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Node label="Reject"        count={s.yes_reject}       pct={f(s.yes_reject_pct)}       subLabel="of Yes" {...COLORS.reject} />
        <Node label="Follow-up"     count={s.yes_followup}     pct={f(s.yes_followup_pct)}     subLabel="of Yes" {...COLORS.followup} />
        <Node label="Not valid"     count={s.yes_not_valid}    pct={f(s.yes_not_valid_pct)}    subLabel="of Yes" {...COLORS.not_valid} />
        <Node label="N/A"           count={s.no_na}            pct={f(s.no_na_pct)}            subLabel="of No"  {...COLORS.na} />
        <Node label="Not reachable" count={s.no_not_reachable} pct={f(s.no_not_reachable_pct)} subLabel="of No"  {...COLORS.not_reachable} />
      </div>
    </div>
  );
}

export default function FunnelTree({ s, data }: { s: FunnelSummary; data: LeadDisposition[] }) {
  const allMonths = ['All time', ...data.map((r) => r.month)];
  const [selected, setSelected] = useState('All time');

  const summary = selected === 'All time'
    ? s
    : computeSummary(data.filter((r) => r.month === selected));

  return (
    <div>
      {/* Month selector tabs */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
        {allMonths.map((m) => (
          <button
            key={m}
            onClick={() => setSelected(m)}
            style={{
              padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
              cursor: 'pointer', border: '1px solid',
              background: selected === m ? '#085041' : '#fff',
              borderColor: selected === m ? '#085041' : '#c2e8d6',
              color: selected === m ? '#fff' : '#085041',
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <Tree s={summary} />
    </div>
  );
}
