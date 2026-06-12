import { MONDAY_API_TOKEN } from './mondayConfig';

const MONDAY_API = 'https://api.monday.com/v2';

export async function mondayQuery<T = unknown>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(MONDAY_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: MONDAY_API_TOKEN,
      'API-Version': '2024-01',
    },
    body: JSON.stringify({ query, variables }),
    // Cache for 1 hour — Monday API has rate limits
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`Monday API error: ${res.status} ${await res.text()}`);

  const json = await res.json() as { data: T; errors?: { message: string }[] };
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join(', '));
  return json.data;
}

// Fetch all items from a board (handles pagination — Monday returns max 500 per page)
export async function fetchAllItems(boardId: number): Promise<MondayItem[]> {
  const items: MondayItem[] = [];
  let cursor: string | null = null;

  do {
    const result: BoardPage = await mondayQuery<BoardPage>(ITEMS_QUERY, { boardId, cursor });
    const page = result.boards[0]?.items_page;
    if (!page) break;
    items.push(...page.items);
    cursor = page.cursor ?? null;
  } while (cursor);

  return items;
}

interface BoardPage {
  boards: {
    items_page: {
      cursor?: string;
      items: MondayItem[];
    };
  }[];
}

export interface MondayItem {
  id: string;
  name: string;
  column_values: { id: string; text: string }[];
}

const ITEMS_QUERY = `
  query ($boardId: ID!, $cursor: String) {
    boards(ids: [$boardId]) {
      items_page(limit: 500, cursor: $cursor) {
        cursor
        items {
          id
          name
          column_values {
            id
            text
          }
        }
      }
    }
  }
`;
