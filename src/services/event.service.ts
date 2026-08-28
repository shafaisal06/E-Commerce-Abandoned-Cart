import { prisma } from '@/lib/prisma';
import { EventDTO } from '@/types';

export class EventService {
  private static mapEventDTO(event: any): EventDTO {
    return {
      ...event,
      metadata:
        typeof event.metadata === 'string'
          ? JSON.parse(event.metadata)
          : event.metadata || {},
    };
  }

  static async logEvent(data: {
    customerId?: string | null;
    sessionId?: string | null;
    cartId?: string | null;
    type: string;
    metadata?: Record<string, any>;
  }): Promise<EventDTO> {
    const created = await prisma.event.create({
      data: {
        customerId: data.customerId || null,
        sessionId: data.sessionId || null,
        cartId: data.cartId || null,
        type: data.type,
        metadata: JSON.stringify(data.metadata || {}),
      },
      include: {
        customer: true,
      },
    });

    return this.mapEventDTO(created);
  }

  static async getEvents(params?: {
    customerId?: string;
    cartId?: string;
    sessionId?: string;
    type?: string;
    limit?: number;
  }): Promise<EventDTO[]> {
    const where: any = {};
    if (params?.customerId) where.customerId = params.customerId;
    if (params?.cartId) where.cartId = params.cartId;
    if (params?.sessionId) where.sessionId = params.sessionId;
    if (params?.type) where.type = params.type;

    const events = await prisma.event.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: params?.limit || 50,
      include: {
        customer: true,
      },
    });

    return events.map(this.mapEventDTO);
  }
}
