/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type WorkspaceTab = 'doc-editor' | 'focus-timer' | 'task-flow' | 'team-pulse';

export interface Task {
  id: string;
  title: string;
  status: 'inbox' | 'focus' | 'completed';
  complexity: 'Low' | 'Medium' | 'High';
  assignee: {
    name: string;
    avatar: string;
    initials: string;
    color: string;
  };
}

export interface DocumentSnippet {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
}

export interface PricingPlan {
  name: string;
  headline: string;
  basePrice: number;
  perUserPrice: number;
  features: string[];
  isPopular?: boolean;
}

export interface CalendarSlot {
  time: string;
  available: boolean;
}

export interface SystemLog {
  timestamp: string;
  module: string;
  action: string;
  status: 'success' | 'warn' | 'active';
}
