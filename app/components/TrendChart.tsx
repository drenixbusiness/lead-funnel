'use client';

import { useEffect, useRef } from 'react';
import type { LeadDisposition } from '../types/funnel';

// Lightweight SVG line chart — no external dep needed
const COLORS = {
  yes:       '#1D9E75',
  na:        '#E24B4A',
  followup:  '#185FA5',
  reject:    '#9ca3af',
  voicemail: '#BA7517',
  no:        '#534AB7',
};

const SERIES = [
  { key: 'yes'              as const, label: 'Yes',           color: COLORS.yes },
  { key: 'no'               as const, label: 'No',            color: COLORS.na },
  { key: 'yes_followup'     as const, label: 'Follow-up',     color: COLORS.followup },
  { key: 'yes_reject'       as const, label: 'Reject',        color: COLORS.reject },
  { key: 'no_na'            as const, label: 'N/A',           color: COLORS.voicemail },
  { key: 'no_not_reachable' as const, label: 'Not reachable', color: COLORS.no },
];

export default function TrendChart({ data }: { data: LeadDisposition[] }) {
  if (data.length < 2) return null;

  const W = 700, H = 260, PAD = { top: 16, right: 24, bottom: 40, left: 48 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const allVals = SERIES.flatMap((s) => data.map((r) => r[s.key] as number));
  const maxVal  = Math.max(...allVals, 1);

  const xPos = (i: number) => PAD.left + (i / (data.length - 1)) * chartW;
  const yPos = (v: number) => PAD.top + chartH - (v / maxVal) * chartH;

  function polyline(key: keyof LeadDisposition) {
    return data.map((r, i) => `${xPos(i).toFixed(1)},${yPos(r[key] as number).toFixed(1)}`).join(' ');
  }

  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a', marginBottom: 8 }}>Monthly trends by disposition</div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 10 }}>
        {SERIES.map((s) => (
          <div key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#374151' }}>
            <span style={{ display: 'inline-block', width: 20, height: 2, background: s.color, borderRadius: 1 }} />
            {s.label}
          </div>
        ))}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: 380, display: 'block' }}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = PAD.top + chartH * (1 - t);
            return (
              <g key={t}>
                <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="rgba(8,80,65,0.1)" strokeWidth="1" />
                <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize="9" fill="#9ca3af">
                  {Math.round(maxVal * t)}
                </text>
              </g>
            );
          })}
          {/* X axis labels */}
          {data.map((r, i) => (
            <text key={r.month} x={xPos(i)} y={H - 8} textAnchor="middle" fontSize="9" fill="#6b7280">
              {r.month.split(' ')[0]} {r.month.split(' ')[1]?.slice(2)}
            </text>
          ))}
          {/* Lines */}
          {SERIES.map((s) => (
            <polyline
              key={s.key}
              points={polyline(s.key)}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
          {/* Dots */}
          {SERIES.map((s) =>
            data.map((r, i) => (
              <circle
                key={`${s.key}-${i}`}
                cx={xPos(i)}
                cy={yPos(r[s.key] as number)}
                r="3.5"
                fill={s.color}
                stroke="#fff"
                strokeWidth="1.5"
              />
            ))
          )}
        </svg>
      </div>
    </div>
  );
}
