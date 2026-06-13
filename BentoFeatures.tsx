/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldAlert, Fingerprint, RefreshCw, Zap, Cpu, Lock, HelpCircle } from 'lucide-react';

interface BentoFeaturesProps {
  addToast: (title: string, msg: string, type: 'success' | 'info' | 'ai' | 'warning') => void;
}

export default function BentoFeatures({ addToast }: BentoFeaturesProps) {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const features = [
    {
      id: "feat-focus",
      title: "Cozy Distraction-Safe Vault",
      span: "md:col-span-8",
      icon: <Fingerprint className="w-6 h-6 text-primary" />,
      tag: "Focus Block",
      short: "Locks out background workspace noise on demand, calculating a procedural velocity score.",
      long: "The Distraction-Safe Vault is an isolated container within Lumio. When toggled, external chat, Slack notifications, and unrated documentation requests are cached until your Pomodoro timer resolves. This ensures that engineers can complete hard logic sprints without ambient interruption."
    },
    {
      id: "feat-security",
      title: "Isolated VPS Sandbox Security",
      span: "md:col-span-4",
      icon: <ShieldAlert className="w-6 h-6 text-rose-600" />,
      tag: "Compliance Shield",
      short: "Pre-configured tenant sandboxes matching HIPAA regulations.",
      long: "Every Enterprise Lumio cluster runs on isolated, single-tenant virtual private regions. Your document assets, Task Flow velocity formulas, and communication threads are private and encrypted of both transit and storage, pre-audited to exceed standard corporate SOC-2 type II requirements."
    },
    {
      id: "feat-sync",
      title: "Asynchronous Document Syncer",
      span: "md:col-span-4",
      icon: <RefreshCw className="w-6 h-6 text-emerald-600" />,
      tag: "Stream Automation",
      short: "Restructure long documents into actionable checklists dynamically.",
      long: "By using our server-side document index parser, team members can transition raw meeting transcripts or product designs into standard kanban checklist items with single-click actions, calculating real-time alignment metrics procedurally."
    },
    {
      id: "feat-speed",
      title: "Sub-9ms Operational Latency",
      span: "md:col-span-8",
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      tag: "Velocity Guarantee",
      short: "Delivering instantaneous telemetry outputs and cluster states.",
      long: "No loader waiting indicators. Lumio's state engine communicates over fast WebSocket connections, distributing focus streams, checklist updates, and team alerts in under 9 milliseconds on average. Experience immediate, flow-state productivity feedback."
    }
  ];

  const handleRevealDetails = (id: string, title: string) => {
    if (selectedFeature === id) {
      setSelectedFeature(null);
    } else {
      setSelectedFeature(id);
      addToast('Drilling Feature', `Opening deeper architectural logs for: ${title}`, 'info');
    }
  };

  return (
    <section id="bento-features" className="py-24 bg-page-bg border-t border-outline-variant/30 scroll-mt-24 text-on-surface">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section header typography */}
        <div className="max-w-xl mb-16 text-left">
          <span className="text-label-caps text-secondary font-bold tracking-widest text-[11px] block mb-3">
            Core System Pillars
          </span>
          <h2 className="text-title-h1 tracking-tight font-extrabold mb-4">
            Designed for serious builders
          </h2>
          <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
            Lumio discards cluttered dashboard widgets. We build our micro-components on high-performance infrastructure, prioritizing your attention span above all else.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {features.map((f) => {
            const isActive = selectedFeature === f.id;
            return (
              <div
                key={f.id}
                onClick={() => handleRevealDetails(f.id, f.title)}
                className={`group cursor-pointer rounded-[32px] p-8 border transition-all duration-300 transform flex flex-col justify-between ${f.span} ${
                  isActive
                    ? 'bg-primary-container text-white border-primary shadow-xl scale-[1.01]'
                    : 'bg-card-bg border-outline-variant/30 hover:border-black/30 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl ${isActive ? 'bg-white/10' : 'bg-soft-bg'} transition-colors`}>
                      {f.icon}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-soft-bg text-secondary'
                    }`}>
                      {f.tag}
                    </span>
                  </div>

                  <h3 className={`text-title-h3 font-extrabold tracking-tight mb-3 ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}>
                    {f.title}
                  </h3>
                  
                  <p className={`text-xs font-sans leading-normal ${
                    isActive ? 'text-white/80' : 'text-on-surface-variant'
                  }`}>
                    {f.short}
                  </p>
                </div>

                {/* Conditional detailed panel */}
                <div className={`transition-all duration-500 overflow-hidden ${
                  isActive ? 'max-h-60 mt-6 border-t border-white/15 pt-6' : 'max-h-0'
                }`}>
                  <p className="text-xs font-sans leading-relaxed text-white/70">
                    {f.long}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-amber-300">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>METRIC_STATUS: SOC2 COMPLIANT ENCRYPTED_GCM</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isActive ? 'text-white/60' : 'text-secondary/60'
                  }`}>
                    {isActive ? 'Click to hide diagram' : 'Click to analyze infrastructure'}
                  </span>
                  <span className={`text-sm transform transition-transform group-hover:translate-x-1 ${
                    isActive ? 'text-white' : 'text-primary'
                  }`}>
                    →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
