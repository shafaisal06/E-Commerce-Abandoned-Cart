export const config = {
  abandonedCartTimeoutMinutes: Number(process.env.ABANDONED_CART_TIMEOUT_MINUTES || 2),
  storeName: process.env.NEXT_PUBLIC_STORE_NAME || 'NovaLuxe Commerce',
  currencySymbol: process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$',
  currencyCode: process.env.NEXT_PUBLIC_CURRENCY_CODE || 'USD',
  freeShippingThreshold: Number(process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD || 100),
  standardShippingFee: 15.0,
  taxRate: Number(process.env.NEXT_PUBLIC_TAX_RATE || 0.08),
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
};
