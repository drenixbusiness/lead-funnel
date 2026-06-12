export interface LeadDisposition {
  month: string;
  total_leads: number;
  // First split
  yes: number;
  no: number;            // Did not answer / No
  // Yes branch
  yes_reject: number;
  yes_followup: number;
  yes_not_valid: number;
  // No branch
  no_na: number;             // N/A (could not reach — voicemail etc.)
  no_not_reachable: number;  // Not reachable (hard no / never picked up)
}

export interface FunnelSummary {
  total_leads: number;
  yes: number;
  no: number;
  yes_reject: number;
  yes_followup: number;
  yes_not_valid: number;
  no_na: number;
  no_not_reachable: number;
  yes_pct: number;
  no_pct: number;
  yes_reject_pct: number;       // % of yes
  yes_followup_pct: number;     // % of yes
  yes_not_valid_pct: number;    // % of yes
  no_na_pct: number;            // % of no
  no_not_reachable_pct: number; // % of no
  followup_of_total: number;    // follow-up as % of all leads
}
