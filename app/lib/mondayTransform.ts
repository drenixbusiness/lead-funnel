import type { MondayItem } from './mondayClient';
import type { LeadDisposition } from '../types/funnel';
import { COLUMNS, STATUS_MAP } from './mondayConfig';

type MonthKey = string; // e.g. "Jan 2026"

const CURRENT_YEAR = new Date().getFullYear();

function toMonthKey(dateText: string): MonthKey | null {
  if (!dateText) return null;
  const d = new Date(dateText);
  if (isNaN(d.getTime())) return null;
  if (d.getFullYear() < CURRENT_YEAR) return null; // skip previous years
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

const ZERO_COUNTS = () => ({
  yes_followup: 0,
  yes_reject: 0,
  yes_not_valid: 0,
  no_na: 0,
  no_not_reachable: 0,
});

type Counts = ReturnType<typeof ZERO_COUNTS>;

export function transformItems(items: MondayItem[]): LeadDisposition[] {
  const byMonth = new Map<MonthKey, Counts>();

  for (const item of items) {
    const statusCol = item.column_values.find((c) => c.id === COLUMNS.status);
    const dateCol   = item.column_values.find((c) => c.id === COLUMNS.date);

    const disposition = statusCol ? STATUS_MAP[statusCol.text] : undefined;
    if (!disposition) continue; // skip unprocessed / unknown statuses

    const monthKey = toMonthKey(dateCol?.text ?? '');
    if (!monthKey) continue; // skip items with no date

    if (!byMonth.has(monthKey)) byMonth.set(monthKey, ZERO_COUNTS());
    const counts = byMonth.get(monthKey)!;
    (counts as Record<string, number>)[disposition]++;
  }

  // Sort months chronologically
  const sorted = [...byMonth.entries()].sort((a, b) => {
    return new Date(a[0]).getTime() - new Date(b[0]).getTime();
  });

  return sorted.map(([month, c]) => {
    const yes = c.yes_followup + c.yes_reject + c.yes_not_valid;
    const no  = c.no_na + c.no_not_reachable;
    return {
      month,
      total_leads: yes + no,
      yes,
      no,
      yes_followup:     c.yes_followup,
      yes_reject:       c.yes_reject,
      yes_not_valid:    c.yes_not_valid,
      no_na:            c.no_na,
      no_not_reachable: c.no_not_reachable,
    };
  });
}
