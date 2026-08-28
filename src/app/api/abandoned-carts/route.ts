import { NextRequest, NextResponse } from 'next/server';
import { AbandonedCartDetectionService } from '@/services/abandoned-cart.service';

export async function GET() {
  try {
    const abandonedCarts = await AbandonedCartDetectionService.getAbandonedCarts();
    const metrics = await AbandonedCartDetectionService.getOverviewMetrics();

    return NextResponse.json({
      success: true,
      count: abandonedCarts.length,
      metrics,
      abandonedCarts,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to retrieve abandoned carts' },
      { status: 500 }
    );
  }
}
