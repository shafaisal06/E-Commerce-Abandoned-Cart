import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '@/services/cart.service';
import { EventService } from '@/services/event.service';

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { cartId, quantity } = body;

    if (!cartId || quantity === undefined) {
      return NextResponse.json(
        { success: false, error: 'cartId and quantity are required' },
        { status: 400 }
      );
    }

    const updatedCart = await CartService.updateItemQuantity(cartId, params.id, quantity);

    return NextResponse.json({ success: true, cart: updatedCart });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update item quantity' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(req.url);
    const cartId = searchParams.get('cartId');

    if (!cartId) {
      return NextResponse.json(
        { success: false, error: 'cartId query parameter is required' },
        { status: 400 }
      );
    }

    const updatedCart = await CartService.removeItem(cartId, params.id);

    // Track removal event
    await EventService.logEvent({
      cartId,
      customerId: updatedCart.customerId,
      sessionId: updatedCart.sessionId,
      type: 'PRODUCT_REMOVED_FROM_CART',
      metadata: { itemId: params.id, newTotal: updatedCart.total },
    });

    return NextResponse.json({ success: true, cart: updatedCart });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to remove item from cart' },
      { status: 500 }
    );
  }
}
