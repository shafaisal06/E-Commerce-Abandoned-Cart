import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '@/services/cart.service';
import { EventService } from '@/services/event.service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cartId, productId, quantity } = body;

    if (!cartId || !productId) {
      return NextResponse.json(
        { success: false, error: 'cartId and productId are required' },
        { status: 400 }
      );
    }

    const updatedCart = await CartService.addItem(cartId, productId, quantity || 1);

    // Track event
    await EventService.logEvent({
      cartId,
      customerId: updatedCart.customerId,
      sessionId: updatedCart.sessionId,
      type: 'PRODUCT_ADDED_TO_CART',
      metadata: {
        productId,
        quantity: quantity || 1,
        cartTotal: updatedCart.total,
      },
    });

    return NextResponse.json({ success: true, cart: updatedCart }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to add item to cart' },
      { status: 500 }
    );
  }
}
