import { NextRequest, NextResponse } from 'next/server';
import { OrderService } from '@/services/order.service';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const customerId = searchParams.get('customerId');

    let orders;
    if (customerId) {
      orders = await OrderService.getOrdersByCustomer(customerId);
    } else {
      orders = await OrderService.getAllOrders();
    }

    return NextResponse.json({ success: true, count: orders.length, orders });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}
