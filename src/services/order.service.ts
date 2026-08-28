import { prisma } from '@/lib/prisma';
import { OrderDTO } from '@/types';

export class OrderService {
  private static mapOrderDTO(order: any): OrderDTO {
    return {
      ...order,
      shippingAddress:
        typeof order.shippingAddress === 'string'
          ? JSON.parse(order.shippingAddress)
          : order.shippingAddress,
    };
  }

  static async createOrderFromCart(params: {
    cartId: string;
    customerId: string;
    customerName: string;
    customerEmail: string;
    customerPhone?: string | null;
    shippingAddress: Record<string, string>;
    paymentMethod: string;
    paymentStatus?: string;
  }): Promise<OrderDTO> {
    const cart = await prisma.cart.findUnique({
      where: { id: params.cartId },
      include: {
        items: { include: { product: true } },
      },
    });

    if (!cart) throw new Error('Cart not found');
    if (!cart.items || cart.items.length === 0) throw new Error('Cart is empty');

    // Generate unique order number (e.g. NL-2026-9812)
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const orderNumber = `NL-${year}-${randomDigits}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerId: params.customerId,
        cartId: params.cartId,
        status: 'PROCESSING',
        subtotal: cart.subtotal,
        discount: cart.discount,
        tax: cart.tax,
        shipping: cart.shipping,
        total: cart.total,
        paymentMethod: params.paymentMethod,
        paymentStatus: params.paymentStatus || 'PAID',
        shippingAddress: JSON.stringify(params.shippingAddress),
        customerName: params.customerName,
        customerEmail: params.customerEmail,
        customerPhone: params.customerPhone || null,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            productName: item.product.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
          })),
        },
      },
      include: {
        items: true,
        customer: true,
      },
    });

    return this.mapOrderDTO(order);
  }

  static async getOrderById(id: string): Promise<OrderDTO | null> {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        customer: true,
        cart: true,
      },
    });

    if (!order) return null;
    return this.mapOrderDTO(order);
  }

  static async getOrderByNumber(orderNumber: string): Promise<OrderDTO | null> {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: true,
        customer: true,
        cart: true,
      },
    });

    if (!order) return null;
    return this.mapOrderDTO(order);
  }

  static async getAllOrders(): Promise<OrderDTO[]> {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
        customer: true,
      },
    });

    return orders.map(this.mapOrderDTO);
  }

  static async getOrdersByCustomer(customerId: string): Promise<OrderDTO[]> {
    const orders = await prisma.order.findMany({
      where: { customerId },
      orderBy: { createdAt: 'desc' },
      include: {
        items: true,
      },
    });

    return orders.map(this.mapOrderDTO);
  }
}
