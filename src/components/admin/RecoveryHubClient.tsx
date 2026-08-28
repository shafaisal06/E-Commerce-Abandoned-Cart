'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RecoveryAttemptDTO, RecoveryOutcome, RecoveryStatus } from '@/types';
import { formatDate, formatCurrency, formatTimeAgo } from '@/lib/utils';
import {
  PhoneCall,
  MessageSquare,
  MessageCircle,
  Mail,
  Send,
  User,
  Bot,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Tag,
  Clock,
  X
} from 'lucide-react';

interface Props {
  initialAttempts: RecoveryAttemptDTO[];
}

export function RecoveryHubClient({ initialAttempts }: Props) {
  const router = useRouter();
  const [attempts, setAttempts] = useState<RecoveryAttemptDTO[]>(initialAttempts);
  const [selectedAttempt, setSelectedAttempt] = useState<RecoveryAttemptDTO | null>(
    initialAttempts[0] || null
  );

  // Message Simulator State
  const [replyRole, setReplyRole] = useState<'AI_AGENT' | 'CUSTOMER'>('AI_AGENT');
  const [replyContent, setReplyContent] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Status Update State
  const [updateStatus, setUpdateStatus] = useState<RecoveryStatus>('IN_PROGRESS');
  const [updateOutcome, setUpdateOutcome] = useState<RecoveryOutcome>('RECOVERED');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const activeConversation = selectedAttempt?.conversations?.[0];
  const messages = activeConversation?.messages || [];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !replyContent.trim()) return;

    setIsSending(true);
    try {
      const res = await fetch(
        `/api/recovery/conversations/${activeConversation.id}/messages`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            role: replyRole,
            content: replyContent.trim(),
            metadata: { simulatedVia: 'admin_recovery_hub' },
          }),
        }
      );

      const data = await res.json();
      if (data.success) {
        setReplyContent('');
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  const handleSaveStatus = async () => {
    if (!selectedAttempt) return;
    setIsUpdatingStatus(true);
    try {
      const res = await fetch(`/api/recovery/attempts/${selectedAttempt.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: updateStatus,
          outcome: updateOutcome,
        }),
      });
      const data = await res.json();
      if (data.success) {
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left List: Recovery Attempts (5 Cols) */}
      <div className="lg:col-span-5 bg-slate-950 rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-white">Recovery Attempts</h2>
            <p className="text-xs text-slate-400">All omnichannel customer engagements</p>
          </div>
          <span className="bg-slate-900 text-slate-400 text-xs font-mono font-bold px-2.5 py-1 rounded-xl">
            {attempts.length}
          </span>
        </div>

        {attempts.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            No recovery attempts created yet. Launch one from the Abandoned Carts table!
          </div>
        ) : (
          <div className="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
            {attempts.map((att) => {
              const isSelected = selectedAttempt?.id === att.id;

              return (
                <div
                  key={att.id}
                  onClick={() => {
                    setSelectedAttempt(att);
                    setUpdateStatus(att.status);
                    if (att.outcome) setUpdateOutcome(att.outcome as any);
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition text-xs space-y-2 ${
                    isSelected
                      ? 'bg-slate-900 border-emerald-500 shadow-md ring-1 ring-emerald-500/20'
                      : 'bg-slate-900/50 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center space-x-1.5">
                      <User className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{att.customer?.name || 'Anonymous User'}</span>
                    </span>
                    <span className="bg-slate-800 text-slate-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      {att.channel}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-400">
                    <span>Cart: <strong className="text-white">{formatCurrency(att.cart?.total || 0)}</strong></span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                        att.status === 'RECOVERED'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : att.status === 'IN_PROGRESS'
                          ? 'bg-purple-500/20 text-purple-400'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {att.status}
                    </span>
                  </div>

                  {att.incentiveOffered && (
                    <div className="text-[11px] text-emerald-400 font-semibold truncate">
                      Incentive: {att.incentiveOffered}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/60">
                    <span>Started {formatTimeAgo(att.startedAt)}</span>
                    {att.outcome && (
                      <span className="text-amber-400 font-bold uppercase">{att.outcome}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Right Pane: Conversation & Status Inspector (7 Cols) */}
      <div className="lg:col-span-7 bg-slate-950 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
        {selectedAttempt ? (
          <>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400">
                  <span>ATTEMPT: {selectedAttempt.id.slice(0, 12)}</span>
                  <span>•</span>
                  <span>CHANNEL: {selectedAttempt.channel}</span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">
                  {selectedAttempt.customer?.name || 'Customer'} Engagement
                </h3>
              </div>

              {/* Status Update Controls */}
              <div className="flex items-center space-x-2">
                <select
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value as any)}
                  className="px-3 py-1.5 bg-slate-900 text-xs font-bold text-white border border-slate-700 rounded-xl outline-none"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="CUSTOMER_RESPONDED">CUSTOMER_RESPONDED</option>
                  <option value="RECOVERED">RECOVERED</option>
                  <option value="FAILED">FAILED</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>

                <button
                  onClick={handleSaveStatus}
                  disabled={isUpdatingStatus}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Conversation Messages Transcript */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Conversation Transcript (Phase 4 AI Agent Preparation)</span>
                <span className="text-emerald-400">{messages.length} messages</span>
              </div>

              <div className="bg-slate-900/80 rounded-2xl border border-slate-800 p-4 max-h-80 overflow-y-auto space-y-3">
                {messages.length === 0 ? (
                  <div className="text-center p-6 text-xs text-slate-500">
                    No transcript recorded for this attempt yet.
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isAgent = msg.role === 'AI_AGENT';
                    const isCustomer = msg.role === 'CUSTOMER';

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col space-y-1 ${
                          isAgent ? 'items-start' : isCustomer ? 'items-end' : 'items-center'
                        }`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                          {isAgent && <Bot className="w-3 h-3 text-emerald-400" />}
                          {isCustomer && <User className="w-3 h-3 text-blue-400" />}
                          <span>{msg.role}</span>
                        </span>
                        <div
                          className={`p-3 rounded-2xl text-xs max-w-sm sm:max-w-md ${
                            isAgent
                              ? 'bg-slate-800 text-emerald-100 border border-slate-700'
                              : isCustomer
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'bg-slate-950 text-slate-400 text-center font-mono text-[11px]'
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {formatTimeAgo(msg.createdAt)}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Simulated Reply Box */}
            {activeConversation && (
              <form onSubmit={handleSendMessage} className="space-y-3 pt-2 border-t border-slate-800">
                <div className="flex items-center space-x-3 text-xs font-semibold text-slate-400">
                  <span>Simulate Response As:</span>
                  <div className="flex space-x-2">
                    <button
                      type="button"
                      onClick={() => setReplyRole('AI_AGENT')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                        replyRole === 'AI_AGENT'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      AI Agent
                    </button>
                    <button
                      type="button"
                      onClick={() => setReplyRole('CUSTOMER')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                        replyRole === 'CUSTOMER'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Customer
                    </button>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder={
                      replyRole === 'AI_AGENT'
                        ? 'Type agent message (e.g. "I can offer you 15% off with code SAVE15")...'
                        : 'Type customer objection or response...'
                    }
                    className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isSending || !replyContent.trim()}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </form>
            )}
          </>
        ) : (
          <div className="p-12 text-center text-slate-500 text-xs">
            Select a recovery attempt from the left list to inspect details and conversation transcript.
          </div>
        )}
      </div>
    </div>
  );
}
