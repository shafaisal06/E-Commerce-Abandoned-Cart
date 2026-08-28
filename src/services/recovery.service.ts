import { prisma } from '@/lib/prisma';
import { RecoveryAttemptDTO, RecoveryChannel, RecoveryOutcome, RecoveryStatus } from '@/types';
import { EventService } from './event.service';
import { CartService } from './cart.service';

export interface CreateRecoveryAttemptInput {
  cartId: string;
  customerId?: string | null;
  channel: RecoveryChannel;
  notes?: string;
  incentiveOffered?: string;
}

export class RecoveryService {
  private static mapRecoveryDTO(attempt: any): RecoveryAttemptDTO {
    return {
      ...attempt,
      metadata:
        typeof attempt.metadata === 'string'
          ? JSON.parse(attempt.metadata)
          : attempt.metadata || null,
      cart: attempt.cart
        ? {
            ...attempt.cart,
            items: (attempt.cart.items || []).map((item: any) => ({
              ...item,
              product: item.product
                ? {
                    ...item.product,
                    images:
                      typeof item.product.images === 'string'
                        ? JSON.parse(item.product.images)
                        : item.product.images,
                  }
                : undefined,
            })),
          }
        : undefined,
    };
  }

  static async createAttempt(input: CreateRecoveryAttemptInput): Promise<RecoveryAttemptDTO> {
    const cart = await prisma.cart.findUnique({
      where: { id: input.cartId },
      include: { customer: true },
    });

    if (!cart) throw new Error('Cart not found');

    const customerId = input.customerId || cart.customerId;

    // Create the recovery attempt record
    const attempt = await prisma.recoveryAttempt.create({
      data: {
        cartId: input.cartId,
        customerId,
        channel: input.channel,
        status: 'IN_PROGRESS',
        notes: input.notes || null,
        incentiveOffered: input.incentiveOffered || null,
        startedAt: new Date(),
        metadata: JSON.stringify({
          triggeredFrom: 'admin_dashboard',
          cartValue: cart.total,
          couponCode: cart.couponCode,
        }),
      },
      include: {
        cart: { include: { items: { include: { product: true } } } },
        customer: true,
      },
    });

    // Update cart status to RECOVERY_IN_PROGRESS
    await CartService.updateCartStatus(cart.id, 'RECOVERY_IN_PROGRESS');

    // Create initial conversation session linked to this attempt
    const conversation = await prisma.conversation.create({
      data: {
        cartId: cart.id,
        customerId,
        recoveryAttemptId: attempt.id,
        channel: input.channel,
        status: 'ACTIVE',
        summary: `Recovery initiated via ${input.channel}.`,
      },
    });

    // Add initial system message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'SYSTEM',
        content: `Recovery session initiated on channel ${input.channel} with incentive "${input.incentiveOffered || 'None'}".`,
      },
    });

    // Track recovery started event
    await EventService.logEvent({
      customerId,
      cartId: cart.id,
      sessionId: cart.sessionId,
      type: 'RECOVERY_STARTED',
      metadata: {
        attemptId: attempt.id,
        channel: input.channel,
        incentiveOffered: input.incentiveOffered,
      },
    });

    return this.mapRecoveryDTO(attempt);
  }

  static async updateAttemptStatus(
    attemptId: string,
    params: {
      status: RecoveryStatus;
      outcome?: RecoveryOutcome;
      notes?: string;
    }
  ): Promise<RecoveryAttemptDTO> {
    const existing = await prisma.recoveryAttempt.findUnique({
      where: { id: attemptId },
      include: { cart: true },
    });

    if (!existing) throw new Error('Recovery attempt not found');

    const isCompleted = params.status === 'COMPLETED' || params.status === 'RECOVERED' || params.status === 'FAILED';

    const updated = await prisma.recoveryAttempt.update({
      where: { id: attemptId },
      data: {
        status: params.status,
        outcome: params.outcome || existing.outcome,
        notes: params.notes ?? existing.notes,
        completedAt: isCompleted ? new Date() : existing.completedAt,
      },
      include: {
        cart: { include: { items: { include: { product: true } } } },
        customer: true,
        conversations: { include: { messages: true } },
      },
    });

    // If marked as RECOVERED, update cart status and recoveredAt
    if (params.status === 'RECOVERED' || params.outcome === 'RECOVERED') {
      await CartService.updateCartStatus(existing.cartId, 'RECOVERED', {
        recoveredAt: new Date(),
      });
      await EventService.logEvent({
        customerId: updated.customerId,
        cartId: updated.cartId,
        type: 'RECOVERY_CONVERTED',
        metadata: { attemptId: updated.id, channel: updated.channel },
      });
    }

    return this.mapRecoveryDTO(updated);
  }

  static async getAllAttempts(): Promise<RecoveryAttemptDTO[]> {
    const attempts = await prisma.recoveryAttempt.findMany({
      orderBy: { startedAt: 'desc' },
      include: {
        cart: { include: { items: { include: { product: true } } } },
        customer: true,
        conversations: {
          include: {
            messages: {
              orderBy: { createdAt: 'asc' },
            },
          },
        },
      },
    });

    return attempts.map(this.mapRecoveryDTO);
  }

  static async getAttemptById(id: string): Promise<RecoveryAttemptDTO | null> {
    const attempt = await prisma.recoveryAttempt.findUnique({
      where: { id },
      include: {
        cart: { include: { items: { include: { product: true } } } },
        customer: true,
        conversations: {
          include: {
            messages: {
              orderBy: { createdAt: 'asc' },
            },
          },
        },
      },
    });

    if (!attempt) return null;
    return this.mapRecoveryDTO(attempt);
  }

  static async addMessageToConversation(
    conversationId: string,
    role: 'CUSTOMER' | 'AI_AGENT' | 'SYSTEM',
    content: string,
    metadata?: Record<string, any>
  ) {
    const message = await prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    });

    return message;
  }
}

// Future AI Agent & Omnichannel Interfaces for Phases 2–8
export interface ICustomerContactService {
  dispatchCall(customerId: string, phone: string, promptTemplate: string): Promise<{ callId: string; status: string }>;
  sendWhatsApp(phone: string, text: string): Promise<{ messageId: string; status: string }>;
  sendSMS(phone: string, text: string): Promise<{ messageId: string; status: string }>;
  sendEmail(email: string, subject: string, html: string): Promise<{ emailId: string; status: string }>;
}

export interface IAIConversationService {
  handleCustomerUtterance(sessionId: string, transcript: string): Promise<{ responseText: string; toolCalls?: any[] }>;
  evaluateCartIncentive(cartId: string, customerSentiment: string): Promise<{ couponCode: string; discountPercent: number }>;
}
