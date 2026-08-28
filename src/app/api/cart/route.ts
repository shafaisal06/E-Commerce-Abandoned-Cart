import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '@/services/cart.service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('sessionId');
    const customerId = searchParams.get('customerId') || undefined;

    if (!sessionId && !customerId) {
      return NextResponse.json(
        { success: false, error: 'sessionId or customerId required' },
        { status: 400 }
      );
    }

    const cart = await CartService.getOrCreateActiveCart(
      sessionId || 'default_session',
      customerId
    );

    return NextResponse.json({ success: true, cart });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to retrieve cart' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId, customerId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: 'sessionId is required' },
        { status: 400 }
      );
    }

    const cart = await CartService.getOrCreateActiveCart(sessionId, customerId);
    return NextResponse.json({ success: true, cart }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create cart' },
      { status: 500 }
    );
  }
}
