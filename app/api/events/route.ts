import { NextRequest, NextResponse } from 'next/server';
import { AnalyticsEvent } from '@/types';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const EVENTS_FILE = path.join(DATA_DIR, 'events.jsonl');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (e) {
    // Directory might already exist
  }
}

export async function POST(request: NextRequest) {
  try {
    const event: AnalyticsEvent = await request.json();

    // Validate event
    if (!event.type || !event.timestamp) {
      return NextResponse.json(
        { error: 'Invalid event data' },
        { status: 400 }
      );
    }

    await ensureDataDir();

    // Append to JSONL file
    const line = JSON.stringify(event) + '\n';
    await fs.appendFile(EVENTS_FILE, line, 'utf-8');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to save event:', error);
    return NextResponse.json(
      { error: 'Failed to save event' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    await ensureDataDir();

    // Read all events
    let content = '';
    try {
      content = await fs.readFile(EVENTS_FILE, 'utf-8');
    } catch (e) {
      // File doesn't exist yet
      return NextResponse.json({ events: [] });
    }

    const lines = content.trim().split('\n').filter(line => line);
    const events = lines.map(line => JSON.parse(line) as AnalyticsEvent);

    return NextResponse.json({ events });
  } catch (error) {
    console.error('Failed to read events:', error);
    return NextResponse.json(
      { error: 'Failed to read events' },
      { status: 500 }
    );
  }
}
