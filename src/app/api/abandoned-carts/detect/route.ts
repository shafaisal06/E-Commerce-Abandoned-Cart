import { NextRequest, NextResponse } from 'next/server';
import { AbandonedCartDetectionService } from '@/services/abandoned-cart.service';

export async function POST(req: NextRequest) {
  try {
    let timeoutMinutes: number | undefined;
    try {
      const body = await req.json();
      if (body.timeoutMinutes) timeoutMinutes = Number(body.timeoutMinutes);
    } catch {
      // Empty body is acceptable
    }

    const result = await AbandonedCartDetectionService.detectAndMarkAbandonedCarts(
      timeoutMinutes
    );

    return NextResponse.json({
      success: true,
      message: `Detection scan completed. Marked ${result.detectedCount} carts as ABANDONED.`,
      detectedCount: result.detectedCount,
      abandonedCarts: result.abandonedCarts,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Detection failed' },
      { status: 500 }
    );
  }
}
