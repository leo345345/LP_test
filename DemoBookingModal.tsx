/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, Globe, ArrowRight, UserCheck, Check, Sparkles } from 'lucide-react';
import { CalendarSlot } from '../types';

interface DemoBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  addToast: (title: string, msg: string, type: 'success' | 'info' | 'ai' | 'warning') => void;
}

export default function DemoBookingModal({ isOpen, onClose, addToast }: DemoBookingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState<string>('2026-06-15');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [timezone, setTimezone] = useState<string>('America/New_York (EST)');
  const [interests, setInterests] = useState<string[]>([]);
  const [email, setEmail] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [teamSize, setTeamSize] = useState<string>('5-20');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const dates = [
    { label: 'Mon Jun 15', value: '2026-06-15', spots: 4 },
    { label: 'Tue Jun 16', value: '2026-06-16', spots: 6 },
    { label: 'Wed Jun 17', value: '2026-06-17', spots: 3 },
    { label: 'Thu Jun 18', value: '2026-06-18', spots: 7 },
    { label: 'Fri Jun 19', value: '2026-06-19', spots: 2 },
  ];

  const slots: CalendarSlot[] = [
    { time: '09:00 AM', available: true },
    { time: '10:30 AM', available: false },
    { time: '11:00 AM', available: true },
    { time: '01:30 PM', available: true },
    { time: '03:00 PM', available: true },
    { time: '04:30 PM', available: false },
  ];

  const interestOptions = [
    'Workflow Orchestration',
    'Deep-Focus Mechanics',
    'Bespoke Studio Docs',
    'Flow Analytics Tracker',
    'Enterprise SSO Integration',
  ];

  const handleToggleInterest = (opt: string) => {
    if (interests.includes(opt)) {
      setInterests(interests.filter(i => i !== opt));
    } else {
      setInterests([...interests, opt]);
    }
  };

  const handleNextStep = () => {
    if (!selectedSlot) {
      addToast('Slot Required', 'Please select a preferred time slot to proceed.', 'warning');
      return;
    }
    setStep(2);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      addToast('Incomplete Fields', 'Please fill in both your name and company email address.', 'warning');
      return;
    }

    setIsSubmitting(true);
    addToast('Booking Initiated', 'Validating operational availability in the cloud engine...', 'info');

    setTimeout(() => {
      setIsSubmitting(false);
      addToast(
        'Demo Scheduled Successfully 🎉',
        `A calendar invitation has been assigned to ${email} for ${selectedDate} at ${selectedSlot}.`,
        'success'
      );
      // Give a tiny bonus AI recommendation toast
      setTimeout(() => {
        addToast(
          'Lumio Guide recommendation',
          'Our workspace architects suggest connecting your document stack before the demo.',
          'ai'
        );
      }, 1000);

      // Close modal
      onClose();
      // Reset state for subsequent openings
      setStep(1);
      setSelectedSlot('');
      setEmail('');
      setName('');
      setInterests([]);
    }, 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden flex items-center justify-end font-sans pointer-events-auto"
      id="booking-modal-overlay"
    >
      {/* Background Dim Backdrop */}
      <div 
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm transition-opacity duration-500" 
        onClick={onClose}
      />

      {/* Drawer Body Container */}
      <div 
        className="relative w-full max-w-2xl bg-page-bg h-full shadow-2xl flex flex-col justify-between overflow-y-auto z-10 animate-slide-in-right transform translate-x-0 transition-transform duration-500 border-l border-outline-variant/30 text-on-surface"
        id="booking-drawer-content"
      >
        {/* Header Block with Editorial Branding */}
        <div className="p-8 border-b border-outline-variant/30 flex items-center justify-between bg-card-bg">
          <div>
            <span className="text-label-caps text-secondary tracking-widest text-[11px] block mb-1">
              Private Tour Request
            </span>
            <h3 className="text-title-h3 font-extrabold tracking-tight">
              Design consultation & demo
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-outline-variant/40 hover:bg-soft-bg flex items-center justify-center transition-colors text-lg"
          >
            ✕
          </button>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-8">
          {step === 1 ? (
            <div className="space-y-8 animate-fade-in">
              {/* Introduction Text */}
              <div className="p-5 bg-card-bg rounded-2xl border border-outline-variant/20">
                <p className="text-sm leading-relaxed text-on-surface-variant font-sans">
                  Choose a date and coordinate details for a 30-minute workspace review with a Lumio systems architect. Let's design the optimal focus stack for your specific studio constraints.
                </p>
              </div>

              {/* Step Title */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-primary" />
                  1. Choose Date
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {dates.map((d) => (
                    <button
                      key={d.value}
                      onClick={() => {
                        setSelectedDate(d.value);
                        setSelectedSlot('');
                      }}
                      className={`p-3 rounded-xl border transition-all text-center flex flex-col items-center justify-center ${
                        selectedDate === d.value
                          ? 'bg-primary text-white border-primary shadow-lg scale-102'
                          : 'bg-card-bg text-on-surface hover:bg-soft-bg border-outline-variant/30'
                      }`}
                    >
                      <span className="text-xs font-semibold block">{d.label.split(' ')[0]}</span>
                      <span className="text-lg font-bold block mt-1">{d.label.split(' ')[2]}</span>
                      <span className={`text-[10px] mt-2 px-1.5 py-0.5 rounded-full ${
                        selectedDate === d.value ? 'bg-white/20 text-white' : 'bg-soft-bg text-on-surface-variant'
                      }`}>
                        {d.spots} spots
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Timezone Config */}
              <div className="bg-card-bg rounded-xl p-4 flex items-center justify-between border border-soft-bg">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-secondary" />
                  <div>
                    <span className="text-xs text-on-surface-variant block">Primary Timezone</span>
                    <span className="text-sm font-semibold">{timezone}</span>
                  </div>
                </div>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="bg-page-bg border border-outline-variant/30 text-xs rounded-lg p-2 font-medium focus:border-primary focus:outline-none"
                >
                  <option value="America/New_York (EST)">America/New_York (EST)</option>
                  <option value="Europe/London (GMT)">Europe/London (GMT)</option>
                  <option value="Asia/Tokyo (JST)">Asia/Tokyo (JST)</option>
                  <option value="Australia/Sydney (AEDT)">Australia/Sydney (AEDT)</option>
                  <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST)</option>
                </select>
              </div>

              {/* Slot Picker */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-primary" />
                  2. Choose Specific Hour Block
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {slots.map((s) => (
                    <button
                      key={s.time}
                      disabled={!s.available}
                      onClick={() => setSelectedSlot(s.time)}
                      className={`p-3 rounded-lg text-sm font-medium border text-center transition-all flex items-center justify-center gap-2 ${
                        !s.available
                          ? 'bg-soft-bg/30 text-on-surface-variant/40 border-outline-variant/10 cursor-not-allowed line-through'
                          : selectedSlot === s.time
                          ? 'bg-primary text-white border-primary shadow-md'
                          : 'bg-card-bg text-on-surface hover:border-primary/50 border-outline-variant/30'
                      }`}
                    >
                      <span>{s.time}</span>
                      {selectedSlot === s.time && <Check className="w-4 h-4 text-white" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitBooking} className="space-y-6 animate-fade-in">
              {/* Review Selected Details */}
              <div className="p-4 bg-primary text-white rounded-xl flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-lg">
                    📅
                  </div>
                  <div>
                    <span className="text-[10px] text-white/70 block uppercase tracking-widest font-bold">Selected Slot</span>
                    <span className="text-sm font-semibold font-mono">{selectedDate} @ {selectedSlot}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-3 py-1.5 bg-white text-primary text-xs font-semibold rounded-lg hover:bg-soft-bg transition-colors"
                >
                  Change Slot
                </button>
              </div>

              {/* User credentials */}
              <div>
                <label className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2"> Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Johnathan Miller"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-card-bg px-4 py-3 rounded-lg border border-outline-variant/30 text-sm focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">Work Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@yourcompany.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-card-bg px-4 py-3 rounded-lg border border-outline-variant/30 text-sm focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">Company Size</label>
                <select
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full bg-card-bg px-4 py-3 rounded-lg border border-outline-variant/30 text-sm focus:border-primary focus:outline-none transition-colors font-medium"
                >
                  <option value="1-5">1 - 5 individuals</option>
                  <option value="5-20">5 - 20 individuals</option>
                  <option value="20-100">20 - 100 individuals</option>
                  <option value="100-250">100 - 250 individuals</option>
                  <option value="250-1000">250 - 1000 (Scale Plus)</option>
                  <option value="1000+">1000+ Enterprise Elite</option>
                </select>
              </div>

              {/* Focus Goals Checkboxes */}
              <div>
                <label className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  Area of Interest for Workspace Optimization
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {interestOptions.map((opt) => {
                    const selected = interests.includes(opt);
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => handleToggleInterest(opt)}
                        className={`px-3 py-2 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                          selected
                            ? 'bg-primary-container text-white border-primary-container shadow-sm'
                            : 'bg-card-bg text-on-surface-variant border-outline-variant/30 hover:bg-soft-bg'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3 text-white" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-8 border-t border-outline-variant/30 bg-card-bg flex items-center justify-between">
          <button 
            type="button"
            onClick={onClose}
            className="text-xs font-bold tracking-wider text-on-surface-variant hover:text-black uppercase"
          >
            Cancel
          </button>

          {step === 1 ? (
            <button
              onClick={handleNextStep}
              className="bg-primary text-on-primary text-xs font-bold tracking-widest uppercase px-6 py-3.5 rounded-full hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              Configure Details
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              disabled={isSubmitting}
              onClick={handleSubmitBooking}
              className="bg-accent-black hover:opacity-90 text-white text-xs font-bold tracking-widest uppercase px-8 py-3.5 rounded-full transition-opacity flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Locking Slot...
                </>
              ) : (
                <>
                  Confirm Secure Booking
                  <UserCheck className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
