'use client';

import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarController, BarElement, LineController, PointElement, LineElement,
  Tooltip, Legend,
} from 'chart.js';
import type { TooltipItem } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import type { LeadDisposition } from '../types/funnel';

ChartJS.register(CategoryScale, LinearScale, BarController, BarElement, LineController, PointElement, LineElement, Tooltip, Legend);

const LEGEND = [
  { color: '#185FA5', label: 'Follow-up',  shape: 'bar' },
  { color: '#9ca3af', label: 'Reject',     shape: 'bar' },
  { color: '#C2410C', label: 'Not valid',  shape: 'bar' },
  { color: '#185FA5', label: 'F/up % of Yes',   shape: 'line', dash: true },
  { color: '#085041', label: 'F/up % of Total', shape: 'line', dash: false },
];

export default function YesBranchChart({ data }: { data: LeadDisposition[] }) {
  const labels = data.map((r) => r.month);

  const chartData = {
    labels,
    datasets: [
      {
        type: 'bar' as const,
        label: 'Follow-up',
        data: data.map((r) => r.yes_followup),
        backgroundColor: '#185FA5',
        borderRadius: 4,
        stack: 'yes',
        yAxisID: 'y',
        order: 2,
      },
      {
        type: 'bar' as const,
        label: 'Reject',
        data: data.map((r) => r.yes_reject),
        backgroundColor: '#d1d5db',
        borderRadius: 4,
        stack: 'yes',
        yAxisID: 'y',
        order: 2,
      },
      {
        type: 'bar' as const,
        label: 'Not valid',
        data: data.map((r) => r.yes_not_valid),
        backgroundColor: '#C2410C',
        borderRadius: 4,
        stack: 'yes',
        yAxisID: 'y',
        order: 2,
      },
      {
        type: 'line' as const,
        label: 'F/up % of Yes',
        data: data.map((r) => r.yes > 0 ? +((r.yes_followup / r.yes) * 100).toFixed(1) : 0),
        borderColor: '#185FA5',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 4],
        pointRadius: 3,
        pointBackgroundColor: '#185FA5',
        tension: 0.3,
        yAxisID: 'y1',
        order: 1,
      },
      {
        type: 'line' as const,
        label: 'F/up % of Total',
        data: data.map((r) => r.total_leads > 0 ? +((r.yes_followup / r.total_leads) * 100).toFixed(1) : 0),
        borderColor: '#085041',
        backgroundColor: 'transparent',
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#085041',
        tension: 0.3,
        yAxisID: 'y1',
        order: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index' as const, intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: TooltipItem<'bar' | 'line'>) => {
            const val = ctx.parsed.y ?? 0;
            const label = ctx.dataset.label ?? '';
            if (label.includes('%')) return ` ${label}: ${Number(val).toFixed(1)}%`;
            const r = data[ctx.dataIndex];
            const p = r.yes > 0 ? ((Number(val) / r.yes) * 100).toFixed(1) : '0';
            return ` ${label}: ${val} (${p}% of Yes)`;
          },
          afterBody: (items: TooltipItem<'bar' | 'line'>[]) => {
            const r = data[items[0]?.dataIndex ?? 0];
            if (!r) return [];
            return ['', ` Yes total: ${r.yes}`, ` Total leads: ${r.total_leads}`];
          },
        },
      },
    },
    scales: {
      x: { stacked: true, ticks: { maxRotation: 45, font: { size: 10 } }, grid: { color: 'rgba(8,80,65,0.08)' } },
      y: { stacked: true, ticks: { font: { size: 10 }, callback: (v: number | string) => Math.round(Number(v)) }, grid: { color: 'rgba(8,80,65,0.13)' } },
      y1: { type: 'linear' as const, position: 'right' as const, min: 0, ticks: { font: { size: 10 }, callback: (v: number | string) => `${Number(v).toFixed(0)}%` }, grid: { drawOnChartArea: false } },
    },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: 6 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a' }}>Yes branch — Follow-up · Reject · Not valid per month</div>
        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>Of the leads that answered Yes — breakdown by outcome</div>
      </div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
        {LEGEND.map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#374151' }}>
            {item.shape === 'bar'
              ? <span style={{ width: 12, height: 12, borderRadius: 2, background: item.color, display: 'inline-block' }} />
              : <svg width="18" height="10"><line x1="0" y1="5" x2="18" y2="5" stroke={item.color} strokeWidth="2" strokeDasharray={item.dash ? '5 3' : undefined} /><circle cx="9" cy="5" r="2.5" fill={item.color} /></svg>
            }
            {item.label}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <Chart type="bar" data={chartData} options={options} />
      </div>
    </div>
  );
}
