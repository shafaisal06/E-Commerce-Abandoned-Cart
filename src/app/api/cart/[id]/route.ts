import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '@/services/cart.service';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cart = await CartService.getCartById(params.id);
    if (!cart) {
      return NextResponse.json({ success: false, error: 'Cart not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, cart });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    let updatedCart = null;

    if (body.couponCode !== undefined) {
      if (body.couponCode === '' || body.couponCode === null) {
        updatedCart = await CartService.removeCoupon(params.id);
      } else {
        updatedCart = await CartService.applyCoupon(params.id, body.couponCode);
      }
    }

    if (body.customerId) {
      updatedCart = await CartService.linkCustomer(params.id, body.customerId);
    }

    if (body.status) {
      updatedCart = await CartService.updateCartStatus(params.id, body.status);
    }

    if (!updatedCart) {
      updatedCart = await CartService.getCartById(params.id);
    }

    return NextResponse.json({ success: true, cart: updatedCart });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update cart' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cleared = await CartService.clearCart(params.id);
    return NextResponse.json({ success: true, cart: cleared });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to clear cart' },
      { status: 500 }
    );
  }
}
