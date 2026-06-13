/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Sparkles, Sliders, Receipt, CircleCheck, Info, FileDown } from 'lucide-react';
import { PricingPlan } from '../types';

interface PricingCalculatorProps {
  addToast: (title: string, msg: string, type: 'success' | 'info' | 'ai' | 'warning') => void;
}

export default function PricingCalculator({ addToast }: PricingCalculatorProps) {
  const [teamSize, setTeamSize] = useState<number>(10);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [addons, setAddons] = useState<{ id: string; name: string; price: number; selected: boolean }[]>([
    { id: 'vps', name: 'Private Region Cloud Server Single-Tenant', price: 150, selected: false },
    { id: 'sso', name: 'Enterprise SAML SSO & Directory Sync', price: 49, selected: false },
    { id: 'compliance', name: 'HIPAA & FedRAMP Compliance Shield', price: 199, selected: false }
  ]);

  const plans: PricingPlan[] = [
    {
      name: 'Personal Core',
      headline: 'For professional single workspace operators',
      basePrice: 0,
      perUserPrice: 12,
      features: [
        'Isolated focused markdown editor',
        'Single synthesized audio focus stream',
        'Basic Task Flow column architecture',
        '7-day document version memory logs',
        'Standard community support lines'
      ]
    },
    {
      name: 'Studio Symphony',
      headline: 'The operating structure for high-output teams',
      basePrice: 29,
      perUserPrice: 18,
      features: [
        'Unlimited shared document notebooks',
        'Interactive team synchronization grids',
        'Advanced soundscape synthesis parameters',
        'Operational coefficient dashboard analytics',
        'Priority email support response (4-hour SLA)',
        'Custom workspace tags & badge rules'
      ],
      isPopular: true
    },
    {
      name: 'Enterprise Grid',
      headline: 'Tailored compliance & velocity for scaling companies',
      basePrice: 199,
      perUserPrice: 24,
      features: [
        'Dedicated server instance clustering',
        'Continuous automatic focus-state audit trails',
        'Granular document roles and access keys',
        'Full operational coefficient raw exports',
        'Dedicated technical success manager access',
        'Custom integration API webhook payloads'
      ]
    }
  ];

  const toggleAddon = (id: string) => {
    setAddons(addons.map(a => a.id === id ? { ...a, selected: !a.selected } : a));
    const addon = addons.find(a => a.id === id);
    if (addon) {
      addToast(
        addon.selected ? 'Add-on Removed' : 'Add-on Selected',
        `${addon.name} updated in estimated quote.`,
        'info'
      );
    }
  };

  const getPrice = (plan: PricingPlan): number => {
    // Annual saves 20%
    const userCost = plan.perUserPrice * teamSize;
    let total = plan.basePrice + userCost;
    if (billingCycle === 'annual') {
      total = total * 0.8;
    }
    // Add selected custom corporate add-ons if plans is not basic personal
    if (plan.name !== 'Personal Core') {
      addons.filter(a => a.selected).forEach(a => {
        total += a.price;
      });
    }
    return Math.round(total);
  };

  const handleDownloadQuotation = (planName: string, price: number) => {
    addToast('Compiling Document', `Synthesizing professional corporate PDF invoice quote for ${planName}...`, 'ai');
    setTimeout(() => {
      addToast(
        'Quote Download Ready',
        'Your custom Lumio Workspace Invoice proposal has been compiled.',
        'success'
      );
    }, 1500);
  };

  return (
    <section id="pricing-calculator" className="py-24 bg-page-bg scroll-mt-24 text-on-surface">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-label-caps text-secondary font-bold tracking-widest text-[11px] block mb-3">
            Predictable Scaling Structure
          </span>
          <h2 className="text-title-h1 tracking-tight font-extrabold mb-4">
            Aesthetic plans for any scale
          </h2>
          <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
            No convoluted matrices. Toggle your team coordinates below and immediately visualize customized cost plans matching your exact scale.
          </p>
        </div>

        {/* Dynamic Sliders and Controls Container */}
        <div className="bg-card-bg border border-outline-variant/35 rounded-3xl p-8 mb-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Slider Control Block (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-wider text-secondary flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-primary" />
                  Team Core Members: <span className="font-mono text-lg text-primary">{teamSize}</span>
                </span>
                <span className="text-xs text-on-surface-variant font-medium">1 - 250 Workspace Seats</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={teamSize}
                onChange={(e) => setTeamSize(parseInt(e.target.value))}
                className="w-full accent-primary bg-soft-bg rounded-lg appearance-none h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-on-surface-variant font-semibold">
                <span>1 Operator (Solo)</span>
                <span>20 Team Members</span>
                <span>50 Studio Members</span>
                <span>100+ Enterprise Class</span>
              </div>
            </div>

            {/* Term Selection Switch (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center space-y-3">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Billing Term Period</span>
              <div className="bg-soft-bg p-1.5 rounded-full flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setBillingCycle('monthly');
                    addToast('Billing Changed', 'Pricing is now shown in monthly billing terms.', 'info');
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-black'
                  }`}
                >
                  Monthly Rate
                </button>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      setBillingCycle('annual');
                      addToast('Billing Changed', 'Pricing changed to annual. Enjoying a 20% discount!', 'success');
                    }}
                    className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                      billingCycle === 'annual'
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-on-surface-variant hover:text-black'
                    }`}
                  >
                    Annual Term
                  </button>
                  <span className="absolute -top-3.5 -right-2 bg-emerald-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse whitespace-nowrap">
                    Save 20%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Expansion Add-ons */}
          <div className="border-t border-outline-variant/30 mt-8 pt-6">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-4 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-primary" />
              Optional Infrastructure Addons (Applicable to Studio & Enterprise)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {addons.map((addon) => (
                <button
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  type="button"
                  className={`p-4 rounded-xl text-left border transition-all flex items-start gap-3 ${
                    addon.selected
                      ? 'bg-primary-container text-white border-primary-container shadow-sm'
                      : 'bg-page-bg hover:bg-soft-bg text-on-surface border-outline-variant/30'
                  }`}
                >
                  <input
                    type="checkbox"
                    readOnly
                    checked={addon.selected}
                    className="mt-0.5 accent-primary h-4 w-4 rounded border-gray-300 focus:outline-none"
                  />
                  <div>
                    <span className="text-xs font-bold block leading-snug">{addon.name}</span>
                    <span className={`text-[10px] block mt-1.5 font-semibold ${
                      addon.selected ? 'text-white/80' : 'text-on-surface-variant'
                    }`}>
                      +${addon.price}/mo flat
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Cards Horizontal Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => {
            const currentPrice = getPrice(p);
            return (
              <div
                key={p.name}
                id={`plan-card-${p.name.replace(/\s+/g, '-').toLowerCase()}`}
                className={`relative bg-card-bg border rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 ${
                  p.isPopular
                    ? 'border-primary border-2 shadow-xl'
                    : 'border-outline-variant/35 shadow-sm'
                }`}
              >
                {p.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow">
                    Most Popular Choice
                  </span>
                )}

                {/* Info block */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-title-h3 font-black tracking-tight">{p.name}</h3>
                    <p className="text-xs font-medium text-on-surface-variant min-h-[36px] mt-2 font-sans">
                      {p.headline}
                    </p>
                  </div>

                  {/* Calculated Price */}
                  <div className="p-4 bg-soft-bg/40 rounded-2xl flex items-baseline gap-1 relative overflow-hidden">
                    <span className="text-[14px] text-secondary font-bold">$</span>
                    <span className="text-4xl font-extrabold tracking-tight font-sans transition-all">
                      {currentPrice}
                    </span>
                    <span className="text-xs text-on-surface-variant font-medium">/ month total</span>
                  </div>

                  {/* Feature list item */}
                  <div className="space-y-3.5 pt-2">
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                      Capabilities Included:
                    </span>
                    <ul className="space-y-3">
                      {p.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-on-surface leading-normal">
                          <CircleCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="font-sans">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Call Action Button */}
                <div className="mt-8 pt-6 border-t border-outline-variant/20 space-y-3">
                  <button
                    onClick={() => addToast('Quote Requested', `Requested onboarding for plan: ${p.name}.`, 'success')}
                    className={`w-full py-3.5 rounded-xl text-center text-xs font-extrabold tracking-widest uppercase transition-all ${
                      p.isPopular
                        ? 'bg-primary text-white hover:opacity-95 shadow'
                        : 'bg-soft-bg text-on-surface hover:bg-outline-variant/40'
                    }`}
                  >
                    Select {p.name.split(' ')[0]} Workspace
                  </button>

                  {p.name !== 'Personal Core' && (
                    <button
                      onClick={() => handleDownloadQuotation(p.name, currentPrice)}
                      type="button"
                      className="w-full py-2.5 text-xs font-bold text-secondary hover:text-black flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <FileDown className="w-4 h-4" />
                      Get Invoice Estimation
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
