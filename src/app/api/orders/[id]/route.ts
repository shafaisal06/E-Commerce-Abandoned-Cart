import { NextRequest, NextResponse } from 'next/server';
import { OrderService } from '@/services/order.service';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    let order = await OrderService.getOrderById(params.id);
    if (!order) {
      // Try searching by orderNumber as fallback
      order = await OrderService.getOrderByNumber(params.id);
    }

    if (!order) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch order' },
      { status: 500 }
    );
  }
}
