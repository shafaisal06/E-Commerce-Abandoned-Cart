import { prisma } from '@/lib/prisma';
import { config } from '@/lib/config';
import { EventService } from './event.service';
import { CartDTO } from '@/types';

export class AbandonedCartDetectionService {
  private static mapCartDTO(cart: any): CartDTO {
    return {
      ...cart,
      items: (cart.items || []).map((item: any) => ({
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

  /**
   * Scans for active carts with items that have not had activity within the timeout threshold.
   * Updates their status to ABANDONED and logs a CART_ABANDONED event.
   */
  static async detectAndMarkAbandonedCarts(
    timeoutMinutes: number = config.abandonedCartTimeoutMinutes
  ): Promise<{
    detectedCount: number;
    abandonedCarts: CartDTO[];
  }> {
    const thresholdDate = new Date(Date.now() - timeoutMinutes * 60 * 1000);

    // Find active carts that have items and are older than threshold
    const candidates = await prisma.cart.findMany({
      where: {
        status: 'ACTIVE',
        lastActivityAt: { lte: thresholdDate },
        items: {
          some: {},
        },
      },
      include: {
        customer: true,
        items: { include: { product: true } },
      },
    });

    const abandonedCarts: CartDTO[] = [];

    for (const cart of candidates) {
      const now = new Date();
      const updated = await prisma.cart.update({
        where: { id: cart.id },
        data: {
          status: 'ABANDONED',
          abandonedAt: now,
        },
        include: {
          customer: true,
          items: { include: { product: true } },
          recoveryAttempts: true,
        },
      });

      // Emit event
      await EventService.logEvent({
        customerId: cart.customerId,
        sessionId: cart.sessionId,
        cartId: cart.id,
        type: 'CART_ABANDONED',
        metadata: {
          reason: 'inactivity_timeout',
          timeoutMinutes,
          inactivityDurationMinutes: Math.round(
            (now.getTime() - new Date(cart.lastActivityAt).getTime()) / (60 * 1000)
          ),
          cartValue: cart.total,
          itemCount: cart.items.length,
          customerIdentified: !!cart.customerId,
        },
      });

      abandonedCarts.push(this.mapCartDTO(updated));
    }

    return {
      detectedCount: abandonedCarts.length,
      abandonedCarts,
    };
  }

  static async getAbandonedCarts(): Promise<CartDTO[]> {
    const carts = await prisma.cart.findMany({
      where: {
        status: { in: ['ABANDONED', 'RECOVERY_IN_PROGRESS', 'RECOVERED'] },
        items: { some: {} },
      },
      orderBy: { updatedAt: 'desc' },
      include: {
        customer: true,
        items: { include: { product: true }, orderBy: { createdAt: 'asc' } },
        recoveryAttempts: {
          orderBy: { createdAt: 'desc' },
          include: { conversations: { include: { messages: true } } },
        },
      },
    });

    return carts.map(this.mapCartDTO);
  }

  static async getOverviewMetrics(): Promise<{
    totalCustomers: number;
    activeCarts: number;
    abandonedCarts: number;
    recoveredCarts: number;
    totalOrders: number;
    totalRevenue: number;
    recoveryRate: number;
    avgAbandonedCartValue: number;
  }> {
    const totalCustomers = await prisma.customer.count();
    const activeCarts = await prisma.cart.count({ where: { status: 'ACTIVE', items: { some: {} } } });
    const abandonedCarts = await prisma.cart.count({ where: { status: 'ABANDONED' } });
    const recoveredCarts = await prisma.cart.count({ where: { status: 'RECOVERED' } });
    const convertedCarts = await prisma.cart.count({ where: { status: 'CONVERTED' } });
    const totalOrders = await prisma.order.count();

    const ordersSum = await prisma.order.aggregate({
      _sum: { total: true },
    });
    const totalRevenue = ordersSum._sum.total || 0;

    const abandonedCartsAgg = await prisma.cart.aggregate({
      where: { status: { in: ['ABANDONED', 'RECOVERY_IN_PROGRESS', 'RECOVERED'] } },
      _avg: { total: true },
    });
    const avgAbandonedCartValue = abandonedCartsAgg._avg.total || 0;

    const totalRecoverable = abandonedCarts + recoveredCarts;
    const recoveryRate = totalRecoverable > 0 ? (recoveredCarts / totalRecoverable) * 100 : 0;

    return {
      totalCustomers,
      activeCarts,
      abandonedCarts,
      recoveredCarts,
      totalOrders,
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      recoveryRate: Math.round(recoveryRate * 10) / 10,
      avgAbandonedCartValue: Math.round(avgAbandonedCartValue * 100) / 100,
    };
  }
}
