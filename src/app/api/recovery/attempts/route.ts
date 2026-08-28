import { NextRequest, NextResponse } from 'next/server';
import { RecoveryService } from '@/services/recovery.service';

export async function GET() {
  try {
    const attempts = await RecoveryService.getAllAttempts();
    return NextResponse.json({ success: true, count: attempts.length, attempts });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch recovery attempts' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cartId, customerId, channel, notes, incentiveOffered } = body;

    if (!cartId || !channel) {
      return NextResponse.json(
        { success: false, error: 'cartId and channel are required' },
        { status: 400 }
      );
    }

    const attempt = await RecoveryService.createAttempt({
      cartId,
      customerId,
      channel,
      notes,
      incentiveOffered,
    });

    return NextResponse.json({ success: true, attempt }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to start recovery attempt' },
      { status: 500 }
    );
  }
}
