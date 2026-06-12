import { NextResponse } from 'next/server';
import { fetchAllItems } from '../../lib/mondayClient';
import { transformItems } from '../../lib/mondayTransform';
import { BOARD_IDS, MONDAY_API_TOKEN } from '../../lib/mondayConfig';

export async function GET() {
  if (!MONDAY_API_TOKEN) {
    return NextResponse.json({ error: 'MONDAY_API_TOKEN env var not set' }, { status: 500 });
  }
  if (BOARD_IDS.length === 0) {
    return NextResponse.json({ error: 'No board IDs configured in mondayConfig.ts' }, { status: 500 });
  }

  try {
    // Fetch all boards in parallel
    const allItems = (await Promise.all(BOARD_IDS.map(fetchAllItems))).flat();
    const data = transformItems(allItems);
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
