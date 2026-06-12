import type { LeadDisposition, FunnelSummary } from '../types/funnel';

export function computeSummary(data: LeadDisposition[]): FunnelSummary {
  const total_leads       = data.reduce((s, r) => s + r.total_leads, 0);
  const yes               = data.reduce((s, r) => s + r.yes, 0);
  const no                = data.reduce((s, r) => s + r.no, 0);
  const yes_reject        = data.reduce((s, r) => s + r.yes_reject, 0);
  const yes_followup      = data.reduce((s, r) => s + r.yes_followup, 0);
  const yes_not_valid     = data.reduce((s, r) => s + r.yes_not_valid, 0);
  const no_na             = data.reduce((s, r) => s + r.no_na, 0);
  const no_not_reachable  = data.reduce((s, r) => s + r.no_not_reachable, 0);

  const pct = (n: number, d: number) => (d > 0 ? (n / d) * 100 : 0);

  return {
    total_leads,
    yes, no,
    yes_reject, yes_followup, yes_not_valid,
    no_na, no_not_reachable,
    yes_pct:               pct(yes, total_leads),
    no_pct:                pct(no, total_leads),
    yes_reject_pct:        pct(yes_reject, yes),
    yes_followup_pct:      pct(yes_followup, yes),
    yes_not_valid_pct:     pct(yes_not_valid, yes),
    no_na_pct:             pct(no_na, no),
    no_not_reachable_pct:  pct(no_not_reachable, no),
    followup_of_total:     pct(yes_followup, total_leads),
  };
}
