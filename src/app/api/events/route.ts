import { NextRequest, NextResponse } from 'next/server';
import { EventService } from '@/services/event.service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const customerId = searchParams.get('customerId') || undefined;
    const cartId = searchParams.get('cartId') || undefined;
    const sessionId = searchParams.get('sessionId') || undefined;
    const type = searchParams.get('type') || undefined;
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 50;

    const events = await EventService.getEvents({
      customerId,
      cartId,
      sessionId,
      type,
      limit,
    });

    return NextResponse.json({ success: true, count: events.length, events });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerId, sessionId, cartId, type, metadata } = body;

    if (!type) {
      return NextResponse.json(
        { success: false, error: 'Event type is required' },
        { status: 400 }
      );
    }

    const event = await EventService.logEvent({
      customerId,
      sessionId,
      cartId,
      type,
      metadata,
    });

    return NextResponse.json({ success: true, event }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to record event' },
      { status: 500 }
    );
  }
}
