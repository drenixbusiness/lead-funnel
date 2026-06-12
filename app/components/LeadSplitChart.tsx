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
  { color: '#1D9E75', label: 'Yes', shape: 'bar' },
  { color: '#E24B4A', label: 'No',  shape: 'bar' },
  { color: '#1D9E75', label: 'Yes %', shape: 'line', dash: true },
  { color: '#E24B4A', label: 'No %',  shape: 'line', dash: true },
];

export default function LeadSplitChart({ data }: { data: LeadDisposition[] }) {
  const labels = data.map((r) => r.month);

  const chartData = {
    labels,
    datasets: [
      {
        type: 'bar' as const,
        label: 'Yes',
        data: data.map((r) => r.yes),
        backgroundColor: '#1D9E75',
        borderRadius: 4,
        stack: 'leads',
        yAxisID: 'y',
        order: 2,
      },
      {
        type: 'bar' as const,
        label: 'No',
        data: data.map((r) => r.no),
        backgroundColor: '#E24B4A',
        borderRadius: 4,
        stack: 'leads',
        yAxisID: 'y',
        order: 2,
      },
      {
        type: 'line' as const,
        label: 'Yes %',
        data: data.map((r) => r.total_leads > 0 ? +((r.yes / r.total_leads) * 100).toFixed(1) : 0),
        borderColor: '#1D9E75',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 4],
        pointRadius: 3,
        pointBackgroundColor: '#1D9E75',
        tension: 0.3,
        yAxisID: 'y1',
        order: 1,
      },
      {
        type: 'line' as const,
        label: 'No %',
        data: data.map((r) => r.total_leads > 0 ? +((r.no / r.total_leads) * 100).toFixed(1) : 0),
        borderColor: '#E24B4A',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 4],
        pointRadius: 3,
        pointBackgroundColor: '#E24B4A',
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
            if (label.endsWith('%')) return ` ${label}: ${val.toFixed(1)}%`;
            const r = data[ctx.dataIndex];
            const p = r.total_leads > 0 ? ((Number(val) / r.total_leads) * 100).toFixed(1) : '0';
            return ` ${label}: ${val} (${p}% of total)`;
          },
          afterBody: (items: TooltipItem<'bar' | 'line'>[]) => {
            const r = data[items[0]?.dataIndex ?? 0];
            if (!r) return [];
            return ['', ` Total leads: ${r.total_leads}`];
          },
        },
      },
    },
    scales: {
      x: { stacked: true, ticks: { maxRotation: 45, font: { size: 10 } }, grid: { color: 'rgba(8,80,65,0.08)' } },
      y: { stacked: true, ticks: { font: { size: 10 }, callback: (v: number | string) => Math.round(Number(v)) }, grid: { color: 'rgba(8,80,65,0.13)' } },
      y1: { type: 'linear' as const, position: 'right' as const, min: 0, max: 100, ticks: { font: { size: 10 }, callback: (v: number | string) => `${Number(v).toFixed(0)}%` }, grid: { drawOnChartArea: false } },
    },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ marginBottom: 6 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#1a1a1a' }}>Total leads — Yes vs No per month</div>
        <div style={{ fontSize: 11, color: '#6b7280', marginTop: 2 }}>How many leads answered (Yes) vs did not answer (No)</div>
      </div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
        {LEGEND.map((item) => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#374151' }}>
            {item.shape === 'bar'
              ? <span style={{ width: 12, height: 12, borderRadius: 2, background: item.color, display: 'inline-block' }} />
              : <svg width="18" height="10"><line x1="0" y1="5" x2="18" y2="5" stroke={item.color} strokeWidth="2" strokeDasharray="5 3" /><circle cx="9" cy="5" r="2.5" fill={item.color} /></svg>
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
