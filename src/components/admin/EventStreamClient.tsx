'use client';

import React, { useState } from 'react';
import { EventDTO } from '@/types';
import { formatTimeAgo, formatDate } from '@/lib/utils';
import { Activity, User, Filter, ChevronDown, ChevronUp, Clock, Code2 } from 'lucide-react';

interface Props {
  initialEvents: EventDTO[];
}

const EVENT_FILTER_TYPES = [
  'ALL',
  'SESSION_STARTED',
  'PRODUCT_VIEWED',
  'PRODUCT_ADDED_TO_CART',
  'PRODUCT_REMOVED_FROM_CART',
  'CART_VIEWED',
  'CHECKOUT_STARTED',
  'CUSTOMER_INFORMATION_ENTERED',
  'PAYMENT_STARTED',
  'ORDER_CREATED',
  'CART_ABANDONED',
  'RECOVERY_STARTED',
];

export function EventStreamClient({ initialEvents }: Props) {
  const [selectedType, setSelectedType] = useState('ALL');
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  const filtered = selectedType === 'ALL'
    ? initialEvents
    : initialEvents.filter((e) => e.type === selectedType);

  return (
    <div className="space-y-6">
      
      {/* Filter Bar */}
      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center gap-2">
        <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 mr-2">
          <Filter className="w-3.5 h-3.5 text-emerald-400" />
          <span>Filter Events:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {EVENT_FILTER_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition ${
                selectedType === type
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Events Stream Table */}
      <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <h2 className="text-base font-bold text-white">Event Log ({filtered.length})</h2>
          </div>
          <span className="text-xs text-slate-500 font-mono">
            Showing latest real-time user events
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500">
            No events found matching the selected filter.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/60">
            {filtered.map((evt) => {
              const isExpanded = expandedEventId === evt.id;
              let badgeColor = 'bg-slate-800 text-slate-300 border-slate-700';
              if (evt.type.includes('ABANDONED')) badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
              else if (evt.type.includes('ORDER')) badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
              else if (evt.type.includes('ADDED')) badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
              else if (evt.type.includes('RECOVERY')) badgeColor = 'bg-purple-500/20 text-purple-300 border-purple-500/30';

              return (
                <div key={evt.id} className="p-4 hover:bg-slate-900/40 transition">
                  <div
                    onClick={() => setExpandedEventId(isExpanded ? null : evt.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <span className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold border ${badgeColor}`}>
                        {evt.type}
                      </span>
                      <div className="text-xs text-slate-300">
                        {evt.customer ? (
                          <span className="font-bold text-white">{evt.customer.name}</span>
                        ) : (
                          <span className="text-slate-500 font-mono">Anonymous Session</span>
                        )}
                        {evt.cartId && (
                          <span className="ml-2 text-slate-400 font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                            Cart: {evt.cartId.slice(0, 8)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-xs text-slate-400">
                      <span className="flex items-center space-x-1 font-mono text-[11px]">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{formatTimeAgo(evt.createdAt)}</span>
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Expanded JSON Inspector */}
                  {isExpanded && (
                    <div className="mt-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono space-y-2 animate-fade-in">
                      <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800 text-[11px]">
                        <div className="flex items-center space-x-1.5">
                          <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Event Payload Metadata (JSON)</span>
                        </div>
                        <span>Timestamp: {formatDate(evt.createdAt)}</span>
                      </div>
                      <pre className="text-emerald-300 text-[11px] overflow-x-auto whitespace-pre-wrap">
                        {JSON.stringify(evt.metadata || {}, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
