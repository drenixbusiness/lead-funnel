// Helper route to discover column IDs for a board
// Usage: GET /api/monday/columns?boardId=1234567890
import { NextRequest, NextResponse } from 'next/server';
import { mondayQuery } from '../../../lib/mondayClient';
import { MONDAY_API_TOKEN } from '../../../lib/mondayConfig';

export async function GET(req: NextRequest) {
  if (!MONDAY_API_TOKEN) {
    return NextResponse.json({ error: 'MONDAY_API_TOKEN env var not set' }, { status: 500 });
  }

  const boardId = req.nextUrl.searchParams.get('boardId');
  if (!boardId) return NextResponse.json({ error: 'Pass ?boardId=YOUR_BOARD_ID' }, { status: 400 });

  const data = await mondayQuery<{ boards: { name: string; columns: { id: string; title: string; type: string }[] }[] }>(
    `query ($boardId: ID!) {
      boards(ids: [$boardId]) {
        name
        columns { id title type }
      }
    }`,
    { boardId }
  );

  return NextResponse.json(data.boards[0] ?? { error: 'Board not found' });
}
