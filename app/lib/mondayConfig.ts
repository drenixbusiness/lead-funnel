// Monday.com integration config
// 1. Get your API token: monday.com → Profile picture → Developers → API v2 token
// 2. Find board IDs: open a board, look at the URL — monday.com/boards/XXXXXXXXX
// 3. Find column IDs: use the query at /api/monday/columns to list them

export const MONDAY_API_TOKEN = process.env.MONDAY_API_TOKEN ?? '';

// All employee "New leads" boards + leadbase
export const BOARD_IDS: number[] = [
  1971486093,  // Fred
  1975685235,  // Alex
  5095703986,  // Nick
  1971563558,  // Ethan
  5023206586,  // Winston
  1975765917,  // Isaac
  5098145383,  // Alfred
  5097823477,  // Michael
  1971444510,  // Leadbase
];

// Monday.com column IDs for each field
// Run GET /api/monday/columns?boardId=YOUR_ID to discover these
export const COLUMNS = {
  status: 'color_mkr6he2a',  // "Status" column
  date:   'date_mkr8ym80',   // "Date" column (when lead was added)
};

// Map Monday status label → funnel disposition
export const STATUS_MAP: Record<string, string> = {
  'Follow up':      'yes_followup',
  'Rejected':       'yes_reject',
  'Not valid lead': 'yes_not_valid',
  'N/A':            'no_na',
  'Not touched':    'no_not_reachable',
  // 'New lead' and blank are unprocessed — excluded from counts
};
