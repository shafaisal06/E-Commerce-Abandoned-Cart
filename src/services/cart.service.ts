import { prisma } from '@/lib/prisma';
import { CartDTO, CartStatus } from '@/types';
import { config } from '@/lib/config';

export class CartService {
  private static mapCartDTO(cart: any): CartDTO {
    return {
      ...cart,
      items: cart.items.map((item: any) => ({
        ...item,
        product: item.product
          ? {
              ...item.product,
              images:
                typeof item.product.images === 'string'
                  ? JSON.parse(item.product.images)
                  : item.product.images,
              tags:
                typeof item.product.tags === 'string'
                  ? JSON.parse(item.product.tags)
                  : item.product.tags,
              specifications:
                typeof item.product.specifications === 'string'
                  ? JSON.parse(item.product.specifications)
                  : item.product.specifications,
            }
          : undefined,
      })),
    };
  }

  static async getCartById(cartId: string): Promise<CartDTO | null> {
    const cart = await prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        customer: true,
        items: {
          include: { product: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!cart) return null;
    return this.mapCartDTO(cart);
  }

  static async getOrCreateActiveCart(
    sessionId: string,
    customerId?: string | null
  ): Promise<CartDTO> {
    // 1. Try finding an active cart by customerId first if provided
    let cart = null;
    if (customerId) {
      cart = await prisma.cart.findFirst({
        where: {
          customerId,
          status: { in: ['ACTIVE', 'RECOVERY_IN_PROGRESS', 'ABANDONED'] },
        },
        include: {
          customer: true,
          items: { include: { product: true }, orderBy: { createdAt: 'asc' } },
        },
        orderBy: { updatedAt: 'desc' },
      });
    }

    // 2. Otherwise find by sessionId
    if (!cart && sessionId) {
      cart = await prisma.cart.findFirst({
        where: {
          sessionId,
          status: { in: ['ACTIVE', 'RECOVERY_IN_PROGRESS', 'ABANDONED'] },
        },
        include: {
          customer: true,
          items: { include: { product: true }, orderBy: { createdAt: 'asc' } },
        },
        orderBy: { updatedAt: 'desc' },
      });
    }

    // 3. If still no active cart, create a fresh one
    if (!cart) {
      const created = await prisma.cart.create({
        data: {
          sessionId,
          customerId: customerId || null,
          status: 'ACTIVE',
          subtotal: 0,
          discount: 0,
          tax: 0,
          shipping: 0,
          total: 0,
          lastActivityAt: new Date(),
        },
        include: {
          customer: true,
          items: { include: { product: true } },
        },
      });
      return this.mapCartDTO(created);
    }

    // If customerId is provided but cart didn't have it, link it
    if (customerId && !cart.customerId) {
      cart = await prisma.cart.update({
        where: { id: cart.id },
        data: { customerId, lastActivityAt: new Date() },
        include: {
          customer: true,
          items: { include: { product: true }, orderBy: { createdAt: 'asc' } },
        },
      });
    }

    return this.mapCartDTO(cart);
  }

  static async addItem(
    cartId: string,
    productId: string,
    quantity = 1
  ): Promise<CartDTO> {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) throw new Error('Product not found');

    const unitPrice = product.discountPrice ?? product.price;

    const existingItem = await prisma.cartItem.findFirst({
      where: { cartId, productId },
    });

    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity,
          unitPrice,
        },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId,
          productId,
          quantity,
          unitPrice,
        },
      });
    }

    return this.recalculateCart(cartId);
  }

  static async updateItemQuantity(
    cartId: string,
    itemId: string,
    quantity: number
  ): Promise<CartDTO> {
    if (quantity <= 0) {
      return this.removeItem(cartId, itemId);
    }

    await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
    });

    return this.recalculateCart(cartId);
  }

  static async removeItem(cartId: string, itemId: string): Promise<CartDTO> {
    await prisma.cartItem.delete({
      where: { id: itemId },
    });

    return this.recalculateCart(cartId);
  }

  static async clearCart(cartId: string): Promise<CartDTO> {
    await prisma.cartItem.deleteMany({
      where: { cartId },
    });

    const updated = await prisma.cart.update({
      where: { id: cartId },
      data: {
        subtotal: 0,
        discount: 0,
        tax: 0,
        shipping: 0,
        total: 0,
        couponCode: null,
        lastActivityAt: new Date(),
      },
      include: {
        customer: true,
        items: { include: { product: true } },
      },
    });

    return this.mapCartDTO(updated);
  }

  static async applyCoupon(cartId: string, couponCode: string): Promise<CartDTO> {
    const normalized = couponCode.trim().toUpperCase();
    await prisma.cart.update({
      where: { id: cartId },
      data: { couponCode: normalized },
    });

    return this.recalculateCart(cartId);
  }

  static async removeCoupon(cartId: string): Promise<CartDTO> {
    await prisma.cart.update({
      where: { id: cartId },
      data: { couponCode: null },
    });

    return this.recalculateCart(cartId);
  }

  static async linkCustomer(cartId: string, customerId: string): Promise<CartDTO> {
    const updated = await prisma.cart.update({
      where: { id: cartId },
      data: {
        customerId,
        lastActivityAt: new Date(),
      },
      include: {
        customer: true,
        items: { include: { product: true } },
      },
    });

    return this.mapCartDTO(updated);
  }

  static async updateCartStatus(
    cartId: string,
    status: CartStatus,
    extraData: { abandonedAt?: Date; recoveredAt?: Date } = {}
  ): Promise<CartDTO> {
    const updated = await prisma.cart.update({
      where: { id: cartId },
      data: {
        status,
        ...extraData,
        lastActivityAt: new Date(),
      },
      include: {
        customer: true,
        items: { include: { product: true } },
      },
    });

    return this.mapCartDTO(updated);
  }

  static async recalculateCart(cartId: string): Promise<CartDTO> {
    const cart = await prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: { include: { product: true } },
      },
    });

    if (!cart) throw new Error('Cart not found');

    let subtotal = 0;
    for (const item of cart.items) {
      const price = item.product?.discountPrice ?? item.product?.price ?? item.unitPrice;
      subtotal += price * item.quantity;
    }

    subtotal = Math.round(subtotal * 100) / 100;

    let discountRate = 0;
    if (cart.couponCode) {
      const code = cart.couponCode.toUpperCase();
      if (code === 'WELCOME10' || code === 'RECOVER10') discountRate = 0.10;
      else if (code === 'SAVE15' || code === 'RECOVER15') discountRate = 0.15;
      else if (code === 'VIP20') discountRate = 0.20;
      else if (code === 'HALFOFF50') discountRate = 0.50;
    }

    const discount = Math.round(subtotal * discountRate * 100) / 100;
    const taxableAmount = Math.max(0, subtotal - discount);
    const shipping = taxableAmount > 0 && taxableAmount < config.freeShippingThreshold ? config.standardShippingFee : 0;
    const tax = Math.round(taxableAmount * config.taxRate * 100) / 100;
    const total = Math.round((taxableAmount + shipping + tax) * 100) / 100;

    const updated = await prisma.cart.update({
      where: { id: cartId },
      data: {
        subtotal,
        discount,
        shipping,
        tax,
        total,
        lastActivityAt: new Date(),
      },
      include: {
        customer: true,
        items: { include: { product: true }, orderBy: { createdAt: 'asc' } },
      },
    });

    return this.mapCartDTO(updated);
  }
}
