'use client';

import React, { useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { RefreshCw, Play, CheckCircle2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectResult, setDetectResult] = useState<string | null>(null);

  const handleRunDetection = async () => {
    setIsDetecting(true);
    setDetectResult(null);
    try {
      const res = await fetch('/api/abandoned-carts/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (data.success) {
        setDetectResult(data.message);
        router.refresh();
      } else {
        setDetectResult('Detection failed: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      setDetectResult('Detection failed: ' + err.message);
    } finally {
      setIsDetecting(false);
      setTimeout(() => setDetectResult(null), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      <AdminSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Action Bar */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-semibold text-slate-400">Environment:</span>
            <span className="bg-emerald-500/20 text-emerald-400 text-[11px] font-mono font-bold px-2 py-0.5 rounded">
              Phase 1 Developer Mode
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleRunDetection}
              disabled={isDetecting}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-600/20 flex items-center space-x-2 transition"
              title="Runs AbandonedCartDetectionService.detectAndMarkAbandonedCarts()"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isDetecting ? 'animate-spin' : ''}`} />
              <span>{isDetecting ? 'Scanning Carts...' : 'Run Abandoned Cart Detector'}</span>
            </button>
          </div>
        </header>

        {/* Scan Result Toast */}
        {detectResult && (
          <div className="bg-emerald-950 border-b border-emerald-800 px-6 py-2.5 text-xs text-emerald-200 flex items-center space-x-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{detectResult}</span>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
