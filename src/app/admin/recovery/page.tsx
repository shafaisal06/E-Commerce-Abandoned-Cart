import React from 'react';
import { RecoveryService } from '@/services/recovery.service';
import { RecoveryHubClient } from '@/components/admin/RecoveryHubClient';

export const revalidate = 0;

export default async function AdminRecoveryPage() {
  const attempts = await RecoveryService.getAllAttempts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Recovery Orchestrator & Hub
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review voice, SMS, and WhatsApp recovery engagements, conversation transcripts, and customer responses.
        </p>
      </div>

      <RecoveryHubClient initialAttempts={attempts} />
    </div>
  );
}
