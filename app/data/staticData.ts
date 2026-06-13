import type { LeadDisposition } from '../types/funnel';

export const STATIC_DATA: LeadDisposition[] = [
  {
    month: 'Mar 2026',
    total_leads: 506,
    yes: 311,  no: 195,          // yes = 197+100+14, no = 195
    yes_followup: 197,  yes_reject: 100,  yes_not_valid: 14,
    no_na: 195,  no_not_reachable: 0,
  },
  {
    month: 'Apr 2026',
    total_leads: 321,
    yes: 205,  no: 116,          // yes = 110+66+29, no = 116
    yes_followup: 110,  yes_reject: 66,   yes_not_valid: 29,
    no_na: 116,  no_not_reachable: 0,
  },
  {
    month: 'May 2026',
    total_leads: 340,
    yes: 215,  no: 125,          // yes = 108+82+25, no = 125
    yes_followup: 108,  yes_reject: 82,   yes_not_valid: 25,
    no_na: 125,  no_not_reachable: 0,
  },
];
