import React from 'react';
import Link from 'next/link';
import { AbandonedCartDetectionService } from '@/services/abandoned-cart.service';
import { EventService } from '@/services/event.service';
import { formatCurrency, formatDate, formatTimeAgo } from '@/lib/utils';
import {
  Users,
  ShoppingCart,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Activity,
  PhoneCall,
  Sparkles
} from 'lucide-react';

export const revalidate = 0;

export default async function AdminOverviewPage() {
  const metrics = await AbandonedCartDetectionService.getOverviewMetrics();
  const recentEvents = await EventService.getEvents({ limit: 8 });

  return (
    <div className="space-y-8">
      
      {/* Page Title & Intro */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            System Overview & Metrics
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time telemetry and cart lifecycle tracking for Agentic Abandoned Cart Recovery.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/admin/carts"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center space-x-1.5"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Manage Abandoned Carts</span>
          </Link>
        </div>
      </div>

      {/* Primary KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Total Customers */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Total Customers</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white">{metrics.totalCustomers}</div>
          <span className="text-[11px] text-slate-400 block">Identified in store</span>
        </div>

        {/* Active Carts */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Active Carts</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400">{metrics.activeCarts}</div>
          <span className="text-[11px] text-slate-400 block">Carts with items in session</span>
        </div>

        {/* Abandoned Carts */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Abandoned Carts</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400">{metrics.abandonedCarts}</div>
          <span className="text-[11px] text-amber-400/80 block">Requires AI agent recovery</span>
        </div>

        {/* Recovered Carts */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Recovered Carts</span>
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-teal-400">{metrics.recoveredCarts}</div>
          <span className="text-[11px] text-emerald-400 block">Successfully recovered</span>
        </div>
      </div>

      {/* Secondary Financial & Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Total Revenue */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Store Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">
            {formatCurrency(metrics.totalRevenue)}
          </div>
          <div className="text-xs text-slate-400">
            From <strong className="text-white">{metrics.totalOrders} completed orders</strong>
          </div>
        </div>

        {/* Recovery Rate */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Recovery Success Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400">
            {metrics.recoveryRate}%
          </div>
          <div className="text-xs text-slate-400">
            Ratio of recovered to total abandoned opportunities
          </div>
        </div>

        {/* Avg Abandoned Value */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Abandoned Value</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">
            {formatCurrency(metrics.avgAbandonedCartValue)}
          </div>
          <div className="text-xs text-slate-400">
            Average potential basket value per abandoned session
          </div>
        </div>
      </div>

      {/* Live Event Activity Feed & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Events Feed (8 Cols) */}
        <div className="lg:col-span-8 bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Live Telemetry Stream
              </h3>
            </div>
            <Link
              href="/admin/events"
              className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 font-semibold"
            >
              <span>View All Events</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentEvents.map((evt) => {
              let badgeColor = 'bg-slate-800 text-slate-300 border-slate-700';
              if (evt.type.includes('ABANDONED')) badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
              else if (evt.type.includes('ORDER')) badgeColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
              else if (evt.type.includes('ADDED')) badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
              else if (evt.type.includes('RECOVERY')) badgeColor = 'bg-purple-500/20 text-purple-300 border-purple-500/30';

              return (
                <div
                  key={evt.id}
                  className="p-3 bg-slate-900/80 rounded-xl border border-slate-800/80 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <span className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold border ${badgeColor}`}>
                      {evt.type}
                    </span>
                    <div className="truncate text-slate-300">
                      {evt.customer ? (
                        <span className="font-semibold text-white">{evt.customer.name}</span>
                      ) : (
                        <span className="text-slate-500 font-mono">Session ({evt.sessionId?.slice(0, 10)})</span>
                      )}
                      {evt.metadata && Object.keys(evt.metadata).length > 0 && (
                        <span className="text-slate-400 ml-2 font-mono text-[11px] truncate">
                          {JSON.stringify(evt.metadata).slice(0, 50)}...
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-slate-500 text-[11px] whitespace-nowrap ml-4">
                    {formatTimeAgo(evt.createdAt)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Scenario & Recovery Guide (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Recovery Quick Guide</span>
            </h3>

            <div className="space-y-3 text-xs text-slate-400 leading-relaxed">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="font-bold text-white block mb-1">1. Identify Abandoned Carts</span>
                <span>Carts with items inactive beyond the timeout appear in the Abandoned Carts manager.</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="font-bold text-white block mb-1">2. Trigger Recovery</span>
                <span>Select Voice, SMS, or WhatsApp channel and specify incentive codes (e.g. <code className="text-emerald-400 font-mono">RECOVER10</code>).</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                <span className="font-bold text-white block mb-1">3. Phase 2–8 AI Pipeline</span>
                <span>The recovery service will forward customer & cart context to the autonomous LLM calling engine.</span>
              </div>
            </div>

            <Link
              href="/admin/recovery"
              className="block text-center w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 text-xs font-bold rounded-xl border border-slate-700 transition"
            >
              View Recovery Hub & Logs &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
