export type CartStatus =
  | 'ACTIVE'
  | 'ABANDONED'
  | 'RECOVERY_IN_PROGRESS'
  | 'RECOVERED'
  | 'EXPIRED'
  | 'CONVERTED';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export type RecoveryChannel = 'VOICE' | 'SMS' | 'WHATSAPP' | 'EMAIL' | 'CHAT';

export type RecoveryStatus =
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'FAILED'
  | 'CUSTOMER_RESPONDED'
  | 'RECOVERED';

export type RecoveryOutcome =
  | 'RECOVERED'
  | 'NOT_RECOVERED'
  | 'CUSTOMER_DECLINED'
  | 'CUSTOMER_UNREACHABLE'
  | 'CUSTOMER_REQUESTED_LATER'
  | 'PRODUCT_UNAVAILABLE'
  | 'PRICE_OBJECTION'
  | 'PAYMENT_PROBLEM'
  | 'TECHNICAL_PROBLEM'
  | 'OTHER';

export type EventType =
  | 'SESSION_STARTED'
  | 'PRODUCT_VIEWED'
  | 'PRODUCT_SEARCHED'
  | 'PRODUCT_ADDED_TO_CART'
  | 'PRODUCT_REMOVED_FROM_CART'
  | 'CART_VIEWED'
  | 'CHECKOUT_STARTED'
  | 'CUSTOMER_INFORMATION_ENTERED'
  | 'ADDRESS_ENTERED'
  | 'PAYMENT_STARTED'
  | 'PAYMENT_FAILED'
  | 'PAYMENT_COMPLETED'
  | 'ORDER_CREATED'
  | 'CHECKOUT_ABANDONED'
  | 'CART_ABANDONED'
  | 'RECOVERY_STARTED'
  | 'RECOVERY_MESSAGE_SENT'
  | 'RECOVERY_CUSTOMER_REPLIED'
  | 'RECOVERY_CONVERTED';

export interface ProductDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number | null;
  category: string;
  brand: string;
  sku: string;
  stock: number;
  images: string[];
  rating: number;
  reviewCount: number;
  tags: string[];
  specifications: Record<string, string>;
  availability: boolean;
  isFeatured: boolean;
  isPopular: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerDTO {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItemDTO {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  product?: ProductDTO;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartDTO {
  id: string;
  customerId?: string | null;
  sessionId: string;
  status: CartStatus;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  couponCode?: string | null;
  lastActivityAt: Date;
  abandonedAt?: Date | null;
  recoveredAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  customer?: CustomerDTO | null;
  items: CartItemDTO[];
}

export interface OrderItemDTO {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface OrderDTO {
  id: string;
  orderNumber: string;
  customerId?: string | null;
  cartId?: string | null;
  status: OrderStatus;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  shippingAddress: Record<string, string>;
  customerName: string;
  customerEmail: string;
  customerPhone?: string | null;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItemDTO[];
  customer?: CustomerDTO | null;
}

export interface EventDTO {
  id: string;
  customerId?: string | null;
  sessionId?: string | null;
  cartId?: string | null;
  type: EventType | string;
  metadata: Record<string, any>;
  createdAt: Date;
  customer?: CustomerDTO | null;
  cart?: CartDTO | null;
}

export interface RecoveryAttemptDTO {
  id: string;
  cartId: string;
  customerId?: string | null;
  channel: RecoveryChannel;
  status: RecoveryStatus;
  outcome?: RecoveryOutcome | null;
  notes?: string | null;
  incentiveOffered?: string | null;
  startedAt: Date;
  completedAt?: Date | null;
  metadata?: Record<string, any> | null;
  createdAt: Date;
  updatedAt: Date;
  cart?: CartDTO;
  customer?: CustomerDTO | null;
  conversations?: ConversationDTO[];
}

export interface ConversationDTO {
  id: string;
  customerId?: string | null;
  cartId?: string | null;
  recoveryAttemptId?: string | null;
  channel: string;
  status: string;
  summary?: string | null;
  createdAt: Date;
  updatedAt: Date;
  messages?: MessageDTO[];
}

export interface MessageDTO {
  id: string;
  conversationId: string;
  role: 'CUSTOMER' | 'AI_AGENT' | 'SYSTEM';
  content: string;
  metadata?: Record<string, any> | null;
  createdAt: Date;
}
