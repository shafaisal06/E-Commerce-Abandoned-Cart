import React from 'react';
import { EventService } from '@/services/event.service';
import { EventStreamClient } from '@/components/admin/EventStreamClient';

export const revalidate = 0;

export default async function AdminEventsPage() {
  const events = await EventService.getEvents({ limit: 100 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Live Telemetry & Event Stream
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Complete chronological event logs capturing user behavior, browse history, cart actions, and recovery attempts.
        </p>
      </div>

      <EventStreamClient initialEvents={events} />
    </div>
  );
}
