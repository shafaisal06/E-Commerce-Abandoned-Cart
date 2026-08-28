import { prisma } from '@/lib/prisma';
import { CartService } from './cart.service';
import { CustomerService } from './customer.service';
import { OrderService } from './order.service';
import { EventService } from './event.service';
import { OrderDTO } from '@/types';

export interface CheckoutPayload {
  cartId: string;
  customer: {
    name: string;
    email: string;
    phone?: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  payment: {
    method: 'CARD' | 'UPI' | 'COD';
    // Simulated card or UPI details
    cardDetails?: {
      cardNumberLast4?: string;
      cardHolder?: string;
    };
    upiId?: string;
  };
}

export class CheckoutService {
  static async processCheckout(payload: CheckoutPayload): Promise<OrderDTO> {
    const cart = await CartService.getCartById(payload.cartId);
    if (!cart) throw new Error('Cart not found');
    if (!cart.items || cart.items.length === 0) {
      throw new Error('Cannot checkout an empty cart');
    }

    // 1. Upsert customer
    const customer = await CustomerService.upsertCustomer({
      name: payload.customer.name,
      email: payload.customer.email,
      phone: payload.customer.phone || null,
    });

    // 2. Link customer to cart
    await CartService.linkCustomer(cart.id, customer.id);

    // 3. Create order from cart
    const order = await OrderService.createOrderFromCart({
      cartId: cart.id,
      customerId: customer.id,
      customerName: payload.customer.name,
      customerEmail: payload.customer.email,
      customerPhone: payload.customer.phone || null,
      shippingAddress: payload.shippingAddress,
      paymentMethod: payload.payment.method,
      paymentStatus: 'PAID',
    });

    // 4. Mark cart as CONVERTED
    await CartService.updateCartStatus(cart.id, 'CONVERTED');

    // 5. Track ORDER_CREATED event
    await EventService.logEvent({
      customerId: customer.id,
      cartId: cart.id,
      sessionId: cart.sessionId,
      type: 'ORDER_CREATED',
      metadata: {
        orderId: order.id,
        orderNumber: order.orderNumber,
        total: order.total,
        paymentMethod: payload.payment.method,
        itemCount: order.items.length,
      },
    });

    return order;
  }
}
