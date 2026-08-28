'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { CartDTO } from '@/types';
import { getOrCreateSessionId, getStoredCustomer, CustomerSessionData } from '@/lib/session';
import { trackEvent } from '@/lib/events';

interface CartContextType {
  cart: CartDTO | null;
  isLoading: boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  customer: CustomerSessionData | null;
  setCustomer: (customer: CustomerSessionData | null) => void;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  applyCoupon: (code: string) => Promise<{ success: boolean; message?: string }>;
  removeCoupon: () => Promise<void>;
  refreshCart: () => Promise<void>;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customer, setCustomerState] = useState<CustomerSessionData | null>(null);

  const fetchCart = useCallback(async () => {
    try {
      const sessionId = getOrCreateSessionId();
      const storedCust = getStoredCustomer();
      const url = new URL('/api/cart', window.location.origin);
      url.searchParams.set('sessionId', sessionId);
      if (storedCust?.id) {
        url.searchParams.set('customerId', storedCust.id);
      }

      const res = await fetch(url.toString());
      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
      }
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    setCustomerState(getStoredCustomer());
    fetchCart();

    const handleCustomerUpdate = () => {
      setCustomerState(getStoredCustomer());
      fetchCart();
    };

    window.addEventListener('novaluxe_customer_updated', handleCustomerUpdate);
    return () => {
      window.removeEventListener('novaluxe_customer_updated', handleCustomerUpdate);
    };
  }, [fetchCart]);

  const addItem = async (productId: string, quantity = 1) => {
    try {
      const sessionId = getOrCreateSessionId();
      let currentCartId = cart?.id;

      if (!currentCartId) {
        const initRes = await fetch('/api/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, customerId: customer?.id }),
        });
        const initData = await initRes.json();
        currentCartId = initData.cart?.id;
      }

      if (!currentCartId) return;

      const res = await fetch('/api/cart/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartId: currentCartId,
          productId,
          quantity,
        }),
      });

      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
        setIsCartOpen(true);
      }
    } catch (err) {
      console.error('Failed to add item:', err);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!cart) return;
    try {
      const res = await fetch(`/api/cart/items/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartId: cart.id,
          quantity,
        }),
      });
      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
      }
    } catch (err) {
      console.error('Failed to update quantity:', err);
    }
  };

  const removeItem = async (itemId: string) => {
    if (!cart) return;
    try {
      const res = await fetch(`/api/cart/items/${itemId}?cartId=${cart.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
      }
    } catch (err) {
      console.error('Failed to remove item:', err);
    }
  };

  const clearCart = async () => {
    if (!cart) return;
    try {
      const res = await fetch(`/api/cart/${cart.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
      }
    } catch (err) {
      console.error('Failed to clear cart:', err);
    }
  };

  const applyCoupon = async (code: string) => {
    if (!cart) return { success: false, message: 'Cart not initialized' };
    try {
      const res = await fetch(`/api/cart/${cart.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ couponCode: code }),
      });
      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
        return { success: true };
      }
      return { success: false, message: data.error || 'Invalid coupon' };
    } catch (err: any) {
      return { success: false, message: err.message };
    }
  };

  const removeCoupon = async () => {
    if (!cart) return;
    try {
      const res = await fetch(`/api/cart/${cart.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ couponCode: null }),
      });
      const data = await res.json();
      if (data.success && data.cart) {
        setCart(data.cart);
      }
    } catch (err) {
      console.error('Failed to remove coupon:', err);
    }
  };

  const setCustomer = (cust: CustomerSessionData | null) => {
    setCustomerState(cust);
  };

  const totalItemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        isCartOpen,
        setIsCartOpen,
        customer,
        setCustomer,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        applyCoupon,
        removeCoupon,
        refreshCart: fetchCart,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
