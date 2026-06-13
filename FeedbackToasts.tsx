/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle, AlertCircle, Sparkles, Bell } from 'lucide-react';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'ai' | 'warning';
  title: string;
}

interface FeedbackToastsProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
}

export default function FeedbackToasts({ toasts, removeToast }: FeedbackToastsProps) {
  return (
    <div 
      id="lumio-toasts-container" 
      className="fixed top-6 right-6 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          id={`toast-${toast.id}`}
          className="pointer-events-auto bg-primary-container dark:bg-primary-container border border-surface-tint/20 text-white rounded-xl p-4 shadow-xl flex items-start gap-3 transform translate-y-0 opacity-100 transition-all duration-300 animate-slide-in"
        >
          <div className="mt-0.5 shrink-0">
            {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
            {toast.type === 'info' && <Bell className="w-5 h-5 text-sky-400" />}
            {toast.type === 'ai' && <Sparkles className="w-5 h-5 text-amber-400" />}
            {toast.type === 'warning' && <AlertCircle className="w-5 h-5 text-rose-400" />}
          </div>
          <div className="flex-1">
            <h5 className="font-semibold text-sm text-surface-container-lowest tracking-tight">
              {toast.title}
            </h5>
            <p className="text-xs text-on-primary-container mt-1 font-sans">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-on-primary-container hover:text-white transition-colors text-xs ml-2 self-start"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
