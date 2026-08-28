import { NextRequest, NextResponse } from 'next/server';
import { CheckoutService } from '@/services/checkout.service';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();

    if (!payload.cartId || !payload.customer || !payload.shippingAddress || !payload.payment) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required checkout fields (cartId, customer, shippingAddress, payment)',
        },
        { status: 400 }
      );
    }

    const order = await CheckoutService.processCheckout(payload);

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Checkout failed' },
      { status: 500 }
    );
  }
}
