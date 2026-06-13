/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles } from 'lucide-react';

interface FloatingNavProps {
  onOpenBooking: () => void;
  addToast: (title: string, msg: string, type: 'success' | 'info' | 'ai' | 'warning') => void;
}

export default function FloatingNav({ onOpenBooking, addToast }: FloatingNavProps) {
  
  const handleScrollToSegment = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      addToast('Directing view', `Navigating down to ${id.replace('-', ' ')} block.`, 'info');
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-2 max-w-6xl mx-auto mt-6 pointer-events-none">
      <div className="pointer-events-auto w-full flex items-center justify-between bg-[#1C1B1B] text-white rounded-full px-5 py-2.5 shadow-2xl border border-white/5">
        <div className="flex items-center gap-6 pl-1">
          {/* Circular logo badge */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-black tracking-tighter text-sm font-sans mt-0.5">L</span>
            </div>
            <span className="font-extrabold text-xs tracking-widest uppercase font-mono hidden sm:inline">LUMIO</span>
          </a>

          {/* Nav core hierarchy */}
          <nav className="hidden md:flex items-center gap-6 text-[11px] font-bold tracking-widest uppercase text-white/70">
            <a 
              href="#editorial-workspace" 
              onClick={(e) => handleScrollToSegment(e, 'editorial-workspace')}
              className="hover:text-white transition-colors"
            >
              Workspace Sandbox
            </a>
            <a 
              href="#bento-features" 
              onClick={(e) => handleScrollToSegment(e, 'bento-features')}
              className="hover:text-white transition-colors"
            >
              System Pillars
            </a>
            <a 
              href="#pricing-calculator" 
              onClick={(e) => handleScrollToSegment(e, 'pricing-calculator')}
              className="hover:text-white transition-colors"
            >
              Predictable Plans
            </a>
          </nav>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2">
          {/* Subtle live release bubble */}
          <span className="hidden lg:flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full text-[9px] font-bold text-white/80 font-mono">
            <Sparkles className="w-3 h-3 text-amber-400" />
            V2.0 LIVE
          </span>
          
          <button 
            onClick={onOpenBooking}
            className="bg-white text-black font-bold text-[11px] uppercase tracking-widest px-5 py-2.5 rounded-full hover:bg-neutral-200 transition-colors shrink-0 shadow-sm"
          >
            Book a consultation
          </button>
        </div>
      </div>
    </header>
  );
}
