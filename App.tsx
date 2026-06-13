/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, ArrowRight, UserCheck, CheckCircle2, ChevronDown, Zap, Shield, AlertTriangle } from 'lucide-react';

import FloatingNav from './components/FloatingNav';
import WorkspaceSimulator from './components/WorkspaceSimulator';
import BentoFeatures from './components/BentoFeatures';
import PricingCalculator from './components/PricingCalculator';
import DemoBookingModal from './components/DemoBookingModal';
import FeedbackToasts, { Toast } from './components/FeedbackToasts';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Stateful Toasts generator
  const addToast = (title: string, message: string, type: 'success' | 'info' | 'ai' | 'warning' = 'success') => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);

    // Automatically remove after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Welcome user with a helpful AI Toast on load
  useEffect(() => {
    setTimeout(() => {
      addToast(
        'Welcome to Lumio Sandbox 🏢',
        'Explore our live Workspace Simulator below. Play with the Focus soundscape synth and tasks!',
        'ai'
      );
    }, 1200);
  }, []);

  const testimonials = [
    {
      quote: "Lumio replaced three fragmented document and task metrics databases for us. Our engineers spend double the hours in deep focus states now.",
      author: "Marcus Aurelius Vance",
      role: "VP of Product, ACME Corp",
      metric: "Focus time increased by 38%"
    },
    {
      quote: "The cozy soundscape synth and distraction vault are pure design genius. The interface feels completely meditative and quiet.",
      author: "Elena Rostov",
      role: "Lead Creative Technologist, Nexus Studio",
      metric: "94% developer satisfaction score"
    },
    {
      quote: "Single-tenant private regions combined with continuous compliance memory allows our teams to ship medical APIs with maximum velocity.",
      author: "David Chen",
      role: "Chief Compliance Officer, GlobalTek",
      metric: "FedRAMP & HIPAA certified compliant"
    }
  ];

  const faqs = [
    {
      q: "How does the cozy acoustic synthesizer generate sound waves?",
      a: "It uses the native Web Audio API directly in your browser. When you select a soundscape (like perfect fifth analog drones or 220Hz alpha wave binaural sweeps), the engine initiates audio nodes and oscillates clean wave patterns. It is client-side, lightweight, and procedurally generated."
    },
    {
      q: "Can we migrate our current Jira and markdown folders into Lumio?",
      a: "Absolutely. Our Asynchronous syncer supports single-click API imports for Jira, linear backlog arrays, and standard Git-flavored markdown directory files, converting them into Lumio document coordinates."
    },
    {
      q: "Is there an offline-mode fallback for single workspace developers?",
      a: "Yes. Lumio is designed with local-first parameters. All task moves, document composing sessions, and timer logs are securely saved inside your client's localStorage space and sync to the cloud once network nodes reconnect."
    },
    {
      q: "What is your typical Enterprise support SLA?",
      a: "Our Enterprise Grid subscription includes a 4-hour SLA response guarantee, direct slack priority channels, and a dedicated workspace solution architect to design custom pipelines."
    }
  ];

  const handleSmoothScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      addToast('Navigating view', `Directing down to: ${id.replace('-', ' ')}`, 'info');
    }
  };

  return (
    <div className="min-h-screen bg-page-bg text-on-surface flex flex-col font-sans antialiased text-body-editorial-md relative soft-noise-bg pb-0">
      
      {/* Dynamic Floating Global Navigator */}
      <FloatingNav onOpenBooking={() => setBookingOpen(true)} addToast={addToast} />

      {/* Floating Stateful Toasts Alerts Drawer */}
      <FeedbackToasts toasts={toasts} removeToast={removeToast} />

      {/* Hero Section */}
      <section className="pt-[160px] pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Subtle Release Alert Chip */}
        <div className="bg-soft-bg hover:bg-outline-variant/40 transition-colors inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 cursor-pointer border border-outline-variant/35" onClick={() => setBookingOpen(true)}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-[10px] font-bold tracking-widest uppercase font-mono text-secondary flex items-center gap-1">
            Now Scheduling Private Tours for V2.0
            <ArrowRight className="w-3 h-3 text-primary ml-1" />
          </span>
        </div>

        {/* Display Typography Title */}
        <h1 className="text-display-header max-w-4xl mb-6 text-primary select-none cursor-default">
          The operating system for modern Lumio work
        </h1>

        {/* Narrative Description Pitch */}
        <p className="text-body-editorial-lg text-on-surface-variant max-w-2xl mb-12 font-sans tracking-tight">
          Decode your operational DNA. Bring absolute clarity to your organization's most critical assets with a gorgeous platform built specifically for quiet, deep-focus development.
        </p>

        {/* Strategic Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          <a
            href="#editorial-workspace"
            onClick={(e) => handleSmoothScrollTo(e, 'editorial-workspace')}
            className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full hover:opacity-90 transition-opacity flex items-center gap-2 shadow-sm"
          >
            Launch Free Sandbox Preview
            <Zap className="w-4 h-4 fill-white" />
          </a>
          
          <button
            onClick={() => setBookingOpen(true)}
            className="bg-card-bg text-on-surface border border-outline-variant/40 font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full hover:bg-soft-bg transition-all flex items-center gap-2"
          >
            Book Personalized Corporate Tour
            <Calendar className="w-4 h-4 text-secondary" />
          </button>
        </div>

        {/* Primary Interactive Focus: THE EDITORIAL WORKSPACE SIMULATOR */}
        <div id="editorial-workspace" className="w-full scroll-mt-28">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-left max-w-6xl mx-auto px-4 font-sans">
            <div>
              <span className="text-[10px] font-black tracking-widest uppercase text-secondary">
                Interactive Operational Sandbox
              </span>
              <p className="text-xs text-on-surface-variant mt-1">
                This is a live preview. Click on tabs to write documents, test ambient sound synthesizers, and manage task flows.
              </p>
            </div>
            <div className="flex bg-emerald-500/10 text-emerald-700 px-3 py-1.5 rounded-lg border border-emerald-500/20 text-xs items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              Live Sandbox Simulator Online
            </div>
          </div>
          
          {/* Active Workspace Simulator widget */}
          <WorkspaceSimulator addToast={addToast} />
        </div>
      </section>

      {/* Trust Leader Banner section */}
      <section className="py-20 px-6 border-t border-outline-variant/30 max-w-7xl mx-auto flex flex-col items-center">
        <p className="text-label-caps text-on-surface-variant mb-12 tracking-[0.2em] text-center text-[10px]">
          Trusted by modern studio innovators from
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-12 sm:gap-20 items-center justify-center opacity-40 select-none">
          <span className="font-sans font-black text-xl tracking-tighter text-center">ACME CORP</span>
          <span className="font-sans font-black text-xl tracking-tighter text-center">GLOBALTEK</span>
          <span className="font-sans font-black text-xl tracking-tighter text-center">NEXUS STUDIO</span>
          <span className="font-sans font-black text-xl tracking-tighter text-center font-serif italic">Stark Industries</span>
          <span className="font-mono font-extrabold text-lg tracking-widest text-center">WAYNE.ENT</span>
        </div>
      </section>

      {/* Bento Grid features column */}
      <BentoFeatures addToast={addToast} />

      {/* Premium Testimonials Dot Slider */}
      <section id="testimonials" className="py-24 bg-card-bg/40 border-t border-outline-variant/30 text-on-surface">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-label-caps text-secondary font-bold tracking-widest text-[11px] block mb-4">
            Voice of Operations
          </span>
          
          <div className="min-h-[180px] flex flex-col justify-center animate-fade-in">
            {/* Display Quotes */}
            <p className="text-xl md:text-2xl font-serif text-primary leading-relaxed italic text-balance mb-8">
              "{testimonials[activeTestimonial].quote}"
            </p>
            
            {/* Metadata */}
            <div className="space-y-1">
              <span className="text-sm font-extrabold text-primary block">
                {testimonials[activeTestimonial].author}
              </span>
              <span className="text-xs text-on-surface-variant block">
                {testimonials[activeTestimonial].role}
              </span>
            </div>

            {/* Performance highlight chip */}
            <div className="mt-4">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 px-3 py-1.5 rounded-full inline-block">
                📈 Result: {testimonials[activeTestimonial].metric}
              </span>
            </div>
          </div>

          {/* Bullet Selectors */}
          <div className="flex justify-center items-center gap-2.5 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveTestimonial(index);
                  addToast('Review shifted', `Moved quote carousel index to ${index + 1}.`, 'info');
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeTestimonial === index ? 'w-8 bg-black' : 'w-2.5 bg-soft-bg'
                }`}
                aria-label={`Slide testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Live Interactive Pricing Calculator */}
      <PricingCalculator addToast={addToast} />

      {/* Collapsible FAQ Section */}
      <section id="faq-accordions" className="py-24 border-t border-outline-variant/35 bg-card-bg">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-label-caps text-secondary font-bold tracking-widest text-[11px] block mb-3">
              Operational Answers
            </span>
            <h2 className="text-title-h1 tracking-tight font-extrabold mb-4">
              Clearing up system queries
            </h2>
          </div>

          <div className="space-y-4 font-sans">
            {faqs.map((faq, index) => {
              const open = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-page-bg border border-outline-variant/30 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => {
                      setActiveFaq(open ? null : index);
                      if (!open) {
                        addToast('FAQ Consulted', `Displaying answer for: ${faq.q.slice(0, 25)}...`, 'info');
                      }
                    }}
                    className="w-full p-6 text-left flex items-center justify-between gap-6 hover:bg-soft-bg transition-colors"
                  >
                    <span className="text-sm font-semibold text-primary">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-secondary transition-transform duration-300 ${
                      open ? 'transform rotate-180' : ''
                    }`} />
                  </button>
                  
                  {/* Expanding block */}
                  <div className={`transition-all duration-300 overflow-hidden ${
                    open ? 'max-h-96 border-t border-outline-variant/15 p-6 bg-card-bg' : 'max-h-0'
                  }`}>
                    <p className="text-xs leading-relaxed text-on-surface-variant font-medium">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Corporate Footer section with thick charcoal style */}
      <footer className="bg-[#1C1B1B] text-white pt-24 pb-12 rounded-t-[40px] px-6 mt-20 relative">
        <div className="max-w-6xl mx-auto">
          
          <div className="border-b border-white/5 pb-16 mb-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Footer Logo display columns */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-inner">
                  <span className="font-black text-black tracking-tighter text-base mt-0.5">L</span>
                </div>
                <h2 className="text-3xl font-black tracking-widest uppercase font-mono">LUMIO</h2>
              </div>
              <p className="text-xs text-white/50 max-w-sm font-sans leading-relaxed">
                The operating system for modern Lumio work. Decode your operational DNA. Restructure chaotic telemetry datasets securely.
              </p>
            </div>

            {/* Quick newsletter/Waitlist */}
            <div className="md:col-span-4 space-y-3 font-sans">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">
                Stay updated in operational sync
              </span>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  addToast('Waitlist Joined', 'We have logged your email address to the upcoming developer beta.', 'success');
                }}
                className="flex items-center gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10"
              >
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="flex-1 bg-transparent border-0 text-xs px-3 focus:ring-0 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-white text-black px-4 py-2 text-[10px] font-bold uppercase rounded-lg hover:bg-neutral-200 transition-colors"
                >
                  Join List
                </button>
              </form>
            </div>
          </div>

          {/* Links structure columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 mb-16 text-left font-sans text-xs">
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Product</span>
              <a href="#editorial-workspace" onClick={(e) => handleSmoothScrollTo(e, 'editorial-workspace')} className="text-white/60 hover:text-white transition-colors">Workspace Sandbox</a>
              <a href="#bento-features" onClick={(e) => handleSmoothScrollTo(e, 'bento-features')} className="text-white/60 hover:text-white transition-colors">Features Grid</a>
              <a href="#pricing-calculator" onClick={(e) => handleSmoothScrollTo(e, 'pricing-calculator')} className="text-white/60 hover:text-white transition-colors">Pricing Options</a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Company</span>
              <a href="#" className="text-white/60 hover:text-white transition-colors">About Us</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Careers (We are hiring!)</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Design Synthesis Blog</a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Security</span>
              <a href="#" className="text-white/60 hover:text-white transition-colors">HIPAA Safe Shield</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">SOC-2 Audit Trails</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Compliance Certifications</a>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider mb-1">Support</span>
              <a href="#faq-accordions" onClick={(e) => handleSmoothScrollTo(e, 'faq-accordions')} className="text-white/60 hover:text-white transition-colors">Help Center / FAQs</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Developer Forum</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Operations</a>
            </div>

            <div className="flex flex-col gap-2.5 lg:col-span-3 lg:items-end lg:justify-start">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 max-w-[240px] text-left">
                <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block">
                  ● Cluster Status
                </span>
                <p className="text-[11px] text-white/70 font-mono">
                  All systems operational on port 3000. Latency metrics consistent at 9ms.
                </p>
              </div>
            </div>
          </div>

          {/* Legal bottom row */}
          <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-10 text-[11px] text-white/40">
            <p>© 2026 Lumio Operating Systems Inc. Decode your operational DNA securely.</p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white/80 transition-colors">Privacy Principles</a>
              <span>•</span>
              <a href="#" className="hover:text-white/80 transition-colors">Security Disclosures</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Book a Demo Sliding drawer instance */}
      <DemoBookingModal 
        isOpen={bookingOpen} 
        onClose={() => setBookingOpen(false)} 
        addToast={addToast} 
      />
    </div>
  );
}
