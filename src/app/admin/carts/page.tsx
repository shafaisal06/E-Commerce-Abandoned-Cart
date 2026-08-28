import React from 'react';
import { AbandonedCartDetectionService } from '@/services/abandoned-cart.service';
import { AbandonedCartTableClient } from '@/components/admin/AbandonedCartTableClient';

export const revalidate = 0;

export default async function AdminCartsPage() {
  const abandonedCarts = await AbandonedCartDetectionService.getAbandonedCarts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Abandoned Carts Manager
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review inactive shopping carts, examine customer journeys, and trigger recovery dispatches.
        </p>
      </div>

      <AbandonedCartTableClient initialCarts={abandonedCarts} />
    </div>
  );
}
