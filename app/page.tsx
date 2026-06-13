import { STATIC_DATA } from './data/staticData';
import { BOARD_IDS, MONDAY_API_TOKEN } from './lib/mondayConfig';
import { fetchAllItems } from './lib/mondayClient';
import { transformItems } from './lib/mondayTransform';
import { computeSummary } from './utils/computeFunnel';
import type { LeadDisposition } from './types/funnel';
import KpiBar from './components/KpiBar';
import FunnelTree from './components/FunnelTree';
import MonthlyTable from './components/MonthlyTable';
import LeadSplitChart from './components/LeadSplitChart';
import YesBranchChart from './components/YesBranchChart';
import NaBranchChart from './components/NaBranchChart';
import MonthDataViewer from './components/MonthDataViewer';

const CARD: React.CSSProperties = {
  background: '#fff',
  border: '0.5px solid #c2e8d6',
  borderRadius: 12,
  padding: '20px 24px',
  minWidth: 0, // allow shrinking inside grid
};

async function loadData(): Promise<{ data: LeadDisposition[]; source: string }> {
  // Monday.com integration temporarily disabled — using static data
  // To re-enable: remove the next line
  return { data: STATIC_DATA, source: 'static data' };

  // eslint-disable-next-line no-unreachable
  if (MONDAY_API_TOKEN && BOARD_IDS.length > 0) {
    try {
      const allItems = (await Promise.all(BOARD_IDS.map(fetchAllItems))).flat();
      const data = transformItems(allItems);
      if (data.length > 0) return { data, source: 'monday.com · live' };
    } catch (err) {
      console.error('Monday.com fetch failed, falling back to static data:', err);
    }
  }
  return { data: STATIC_DATA, source: 'static data' };
}

export default async function Page() {
  const { data, source } = await loadData();
  const summary = computeSummary(data);
  const range   = data.length > 0 ? `${data[0].month} – ${data[data.length - 1].month}` : '—';

  return (
    <main style={{ minHeight: '100dvh', background: '#f8fdf9', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20, boxSizing: 'border-box', maxWidth: '100%', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#085041', lineHeight: 1 }}>Lead Funnel Dashboard</h1>
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>{range} · {source}</p>
        </div>
        <span style={{ fontSize: 11, background: 'rgba(29,158,117,0.1)', color: '#085041', border: '0.5px solid #c2e8d6', borderRadius: 6, padding: '4px 10px', fontWeight: 600 }}>
          {data.length} months
        </span>
      </div>

      {/* KPI bar */}
      <div style={CARD}>
        <KpiBar s={summary} />
      </div>

      {/* Funnel tree + Month data viewer */}
      <div className="grid-2">
        <div style={CARD}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#085041', marginBottom: 16 }}>Lead disposition flow</div>
          <FunnelTree s={summary} data={data} />
        </div>
        <div style={{ ...CARD, minHeight: 340 }}>
          <MonthDataViewer data={data} />
        </div>
      </div>

      {/* Lead split chart — full width */}
      <div style={{ ...CARD, height: 360 }}>
        <LeadSplitChart data={data} />
      </div>

      {/* Yes branch + No branch */}
      <div className="grid-2">
        <div style={{ ...CARD, height: 360 }}>
          <YesBranchChart data={data} />
        </div>
        <div style={{ ...CARD, height: 360 }}>
          <NaBranchChart data={data} />
        </div>
      </div>

      {/* Monthly breakdown table */}
      <div style={{ ...CARD, padding: '20px 0', overflow: 'hidden' }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#085041', marginBottom: 12, paddingLeft: 24 }}>
          Monthly breakdown
        </div>
        <MonthlyTable data={data} />
      </div>

    </main>
  );
}
