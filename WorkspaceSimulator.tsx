/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Play, Pause, RotateCcw, Volume2, Plus, 
  Trash2, Code, MoveRight, Layers, HelpCircle, 
  Terminal, CheckSquare, Sparkles, Send, BrainCircuit
} from 'lucide-react';
import { Task, WorkspaceTab, DocumentSnippet, SystemLog } from '../types';
import { soundscapeEngine } from './SleekAudioSynth';

interface WorkspaceSimulatorProps {
  addToast: (title: string, msg: string, type: 'success' | 'info' | 'ai' | 'warning') => void;
}

export default function WorkspaceSimulator({ addToast }: WorkspaceSimulatorProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('doc-editor');

  // ================= DOCUMENT COMPOSER STATE =================
  const documentTemplates: DocumentSnippet[] = [
    {
      id: "doc-1",
      title: "Lumio Brand Synthesis Manifest.md",
      category: "Branding",
      tags: ["Creative", "Core-DNA", "Quiet-Luxury"],
      content: `# LUMIO STACK SYNTHESIS\n\nLumio represents the modern operational plane for high-clarity software studios. We build interfaces around vertical rhythm and generous negative space, allowing developers to target deep-focus states.\n\nOur design language avoids unnecessary gradients, heavy drop shadows, or margins decorated with system metadata. We believe quiet software lets engineers build flawless mechanics.`
    },
    {
      id: "doc-2",
      title: "Flow Coefficient Formula Draft.txt",
      category: "Engineering",
      tags: ["Formula", "KPIs", "Focus-Tracking"],
      content: `// DETERMINING TEAM SYNC RATIO\n\nLet C = Focus Coefficient\nLet V = Individual Velocity Index\nLet S = System Latency Factor\n\nC = ((V_completed * 0.6) + (V_focused * 0.4)) / (1.0 + (S / 100))\n\nTarget C should remain > 1.25 for optimal team synchronicity. Daily outputs under this index suggest operational clutter.`
    },
    {
      id: "doc-3",
      title: "Studio Operating Principles.md",
      category: "Corporate Team",
      tags: ["Principles", "Guide", "Onboarding"],
      content: `# OPERATIONAL FRAMEWORK PRINCIPLES\n\n1. ASYNCHRONOUS OVER CLUTTER: Avoid meetings unless documentation synthesis fails.\n2. HIGH-DENSITY WHITE SPACE: Cards and dashboards require generous padding to retain readability.\n3. TRUTHS OVER METRICS: System stats must reflect real human operations rather than simulation benchmarks.`
    }
  ];

  const [docs, setDocs] = useState<DocumentSnippet[]>(documentTemplates);
  const [selectedDocId, setSelectedDocId] = useState<string>("doc-1");
  const [editorContent, setEditorContent] = useState<string>(documentTemplates[0].content);
  const [isAiRefining, setIsAiRefining] = useState<boolean>(false);

  // Sync editor when document selection changes
  const handleSelectDoc = (id: string) => {
    const doc = docs.find(d => d.id === id);
    if (doc) {
      setSelectedDocId(id);
      setEditorContent(doc.content);
      addToast('Document Loaded', `Switched workspace to: ${doc.title}`, 'info');
    }
  };

  const handleUpdateContent = (text: string) => {
    setEditorContent(text);
    setDocs(docs.map(d => d.id === selectedDocId ? { ...d, content: text } : d));
  };

  const handleAiRefinement = (promptStyle: string) => {
    setIsAiRefining(true);
    addToast('AI Synthesis Active', `Analyzing current document with style preset: ${promptStyle}...`, 'ai');

    // Simulate an incredibly polished Gemini response or hit local model
    setTimeout(() => {
      let refined = '';
      if (promptStyle === 'executive') {
        refined = `# EXECUTIVE RESTRUCTURING: ${docs.find(d => d.id === selectedDocId)?.title.toUpperCase()}\n\nSUMMARY:\nThis synthesis outlines Lumio's targeted strategic goals to elevate high-focus team capacity. By adopting isolated operating planes, engineers minimize overhead and yield structured velocity.\n\nRECOMMENDATIONS:\n* Standardize document versioning to reduce Slack sync latency.\n* Retain focus indexes consistently over 1.35.\n\n*Refined beautifully by Lumio AI.*`;
      } else if (promptStyle === 'poetic') {
        refined = `_Whispers of clarity:_\n\nThe quiet software plane is a silent garden. We sweep away the clutter of bright banners and chaotic telemetry, leaving only the pristine typography, the focus timer humming like a distant oscillator, and the steady hand of the creator.\n\nEvery line of code is an architectural gesture in modern space. Let it breath.`;
      } else {
        refined = `// BESPOKE TS INTERFACE STRUCTURE\n\nexport interface ILumioManifest {\n  operationalPlane: 'high-clarity';\n  rhythm: 'vertical';\n  readabilityIndex: number; // calculated in real-time\n  focusCoefficient: number;\n  targetSLA: '4-hour-response';\n}\n\n// Compiled successfully.`;
      }
      
      handleUpdateContent(refined);
      setIsAiRefining(false);
      addToast('Document Synthesized', 'AI has restructured your text with premium editorial formatting.', 'success');
    }, 2000);
  };


  // ================= FOCUS TIMER STATE =================
  const [timerDuration, setTimerDuration] = useState<number>(25 * 60); // 25 minutes default
  const [timerRemaining, setTimerRemaining] = useState<number>(25 * 60);
  const [timerIsRunning, setTimerIsRunning] = useState<boolean>(false);
  const [selectedAmbient, setSelectedAmbient] = useState<'none' | 'drone' | 'sine' | 'binaural'>('none');
  const [focusNotes, setFocusNotes] = useState<string[]>(['Workspace Initialized']);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (timerIsRunning) {
      timerRef.current = setInterval(() => {
        setTimerRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setTimerIsRunning(false);
            soundscapeEngine.stop();
            setSelectedAmbient('none');
            addToast('Focus Slot Complete! 🛎️', 'Time to take a deep, mindful breath before returning.', 'success');
            setFocusNotes(n => [`Focus round completed at ${new Date().toLocaleTimeString()}`, ...n]);
            return timerDuration;
          }
          // Play subtle procedural clock-click every second to satisfy touch audio
          if (prev % 5 === 0) {
            // soundscapeEngine.playClickTick(); (optional ambient click)
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerIsRunning, timerDuration]);

  const handleToggleTimer = () => {
    setTimerIsRunning(!timerIsRunning);
    addToast(
      timerIsRunning ? 'Timer Paused' : 'Focus Session Running ⏳',
      timerIsRunning ? 'Take a moment to relax.' : 'Core tracking engine is listening.',
      timerIsRunning ? 'info' : 'success'
    );
  };

  const handleResetTimer = (minutes: number) => {
    setTimerIsRunning(false);
    setTimerDuration(minutes * 60);
    setTimerRemaining(minutes * 60);
    addToast('Timer Reset', `Duration adjusted to ${minutes} minutes.`, 'info');
  };

  const handleAmbientChange = (ambient: 'none' | 'drone' | 'sine' | 'binaural') => {
    setSelectedAmbient(ambient);
    if (ambient === 'none') {
      soundscapeEngine.stop();
      addToast('Synthesizer Paused', 'Ambient sound generators offline.', 'info');
    } else {
      let type: 'focus-drone' | 'sine-wave' | 'binaural-beats' = 'focus-drone';
      if (ambient === 'sine') type = 'sine-wave';
      if (ambient === 'binaural') type = 'binaural-beats';
      
      soundscapeEngine.playAmbientSound(type);
      addToast(
        'Ambient Active 🎧',
        `Procedurally generating ${ambient === 'drone' ? 'warm analog fifth drones' : ambient === 'sine' ? 'pure 220Hz focus waves' : 'binaural depth waves'} in real-time.`,
        'success'
      );
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };


  // ================= TASK FLOW ENGINE STATE =================
  const initialTasks: Task[] = [
    {
      id: "task-1",
      title: "Synthesize corporate color-palette ratios",
      status: "focus",
      complexity: "Medium",
      assignee: { name: "Sarah Connor", avatar: "", initials: "SC", color: "bg-amber-600" }
    },
    {
      id: "task-2",
      title: "Configure private VPS tenant firewall variables",
      status: "inbox",
      complexity: "High",
      assignee: { name: "Eliot Alderson", avatar: "", initials: "EA", color: "bg-indigo-600" }
    },
    {
      id: "task-3",
      title: "Audit document memory logs SLA response",
      status: "completed",
      complexity: "Low",
      assignee: { name: "Ada Lovelace", avatar: "", initials: "AL", color: "bg-emerald-600" }
    }
  ];

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [newTaskComplexity, setNewTaskComplexity] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const moveTask = (id: string, newStatus: 'inbox' | 'focus' | 'completed') => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    addToast('Task Transitioned', `Moved task to: ${newStatus.toUpperCase()}`, 'info');
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const created: Task = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      status: 'inbox',
      complexity: newTaskComplexity,
      assignee: {
        name: "You",
        avatar: "",
        initials: "ME",
        color: "bg-black"
      }
    };

    setTasks([...tasks, created]);
    setNewTaskTitle('');
    addToast('Task Registered', 'Created new system task in operational Inbox.', 'success');
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    addToast('Task Deleted', 'Removed task entry from dashboard flow.', 'warning');
  };

  // Live Metric Formulas
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const inFocusCount = tasks.filter(t => t.status === 'focus').length;
  const velocityIndex = (completedCount * 12 + inFocusCount * 4).toFixed(1);
  const focusCoefficient = (((completedCount * 0.6) + (inFocusCount * 0.4)) / 1.1 + 1.0).toFixed(2);


  // ================= TEAM PULSE BOARD STATE =================
  const [logs, setLogs] = useState<SystemLog[]>([
    { timestamp: '10:34:01', module: 'SYNCHRONIZER', action: 'Connected cluster nodes on port 3000', status: 'success' },
    { timestamp: '10:34:05', module: 'SECURITY_SHIELD', action: 'Enforced HIPAA data sandbox isolation', status: 'success' },
    { timestamp: '10:34:10', module: 'AUDIT_TRAIL', action: 'Logged focus credentials review round', status: 'success' }
  ]);

  const [chatMessage, setChatMessage] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<{ sender: string; text: string; time: string; system?: boolean }[]>([
    { sender: 'AI Assistant', text: 'Operational workspace configured. Ask me to refine docs or monitor stream logs.', time: '10:34:02' },
    { sender: 'Eliot A.', text: 'Enforcing the tenant firewall variables now. SSO seems fully operational.', time: '10:34:08' }
  ]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userTime = new Date().toLocaleTimeString().split(' ')[0];
    const userMsg = { sender: 'You', text: chatMessage, time: userTime };
    setChatHistory(c => [...c, userMsg]);
    const originalText = chatMessage;
    setChatMessage('');

    // Trigger terminal logging
    setLogs(l => [{ timestamp: userTime, module: 'USER_INTERFACE', action: `Dispatched chat packet: "${originalText.slice(0, 20)}..."`, status: 'active' }, ...l]);

    // Fast AI response
    setTimeout(() => {
      const respTime = new Date().toLocaleTimeString().split(' ')[0];
      const responses = [
        "Analyzing operational structures. Let us complete task-1 first to maximize output coefficients.",
        "SSO and directory servers are performing at 9ms latency. Workspace synchronization is complete.",
        "Refining the active document index. Document manifested nicely under MD syntax guidelines.",
        "Core sounds are active. Remember, a 25-minute quiet sprint is your team's sweet spot."
      ];
      const randomReply = responses[Math.floor(Math.random() * responses.length)];
      setChatHistory(c => [...c, { sender: 'AI Assistant', text: randomReply, time: respTime }]);
      setLogs(l => [{ timestamp: respTime, module: 'AI_SYNAPSE', action: 'Emitted telemetry recommendation payload', status: 'success' }, ...l]);
    }, 1200);
  };

  const handleTriggerAlert = () => {
    const alertTime = new Date().toLocaleTimeString().split(' ')[0];
    const newLog: SystemLog = {
      timestamp: alertTime,
      module: 'COMPLIANCE',
      action: 'Simulated FedRAMP Shield active test. Blocked unauthorized proxy endpoint.',
      status: 'warn'
    };
    setLogs(prev => [newLog, ...prev]);
    addToast('Security Block Triggered 🛡️', 'Compliance Shield detected and logged an unauthorized query attempt.', 'warning');
  };

  // Clean Audio on Unmount
  useEffect(() => {
    return () => {
      soundscapeEngine.stop();
    };
  }, []);

  return (
    <div id="workspace-simulator-container" className="w-full max-w-6xl mx-auto bg-card-bg border border-outline-variant/30 rounded-[32px] overflow-hidden premium-shadow-lg flex flex-col z-10 relative">
      
      {/* 1. Header Toolbar Controls */}
      <div className="bg-primary-container text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="relative w-3.5 h-3.5 flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </div>
          <div>
            <span className="text-white text-xs font-bold tracking-wider font-mono uppercase block">Lumio OS Sandbox</span>
            <span className="text-[10px] text-on-primary-container font-medium block">WORKSPACE CONNECTED / STABLE 2026-06-11</span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-white/5 rounded-full p-1 border border-white/10 overflow-x-auto">
          <button
            onClick={() => setActiveTab('doc-editor')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'doc-editor' ? 'bg-white text-black shadow' : 'text-on-primary-container hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Lore DNA Editor
          </button>
          
          <button
            onClick={() => setActiveTab('focus-timer')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'focus-timer' ? 'bg-white text-black shadow' : 'text-on-primary-container hover:text-white'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            Cozy Focus Timer
          </button>

          <button
            onClick={() => setActiveTab('task-flow')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'task-flow' ? 'bg-white text-black shadow' : 'text-on-primary-container hover:text-white'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            Task Flow Canvas
          </button>

          <button
            onClick={() => setActiveTab('team-pulse')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'team-pulse' ? 'bg-white text-black shadow' : 'text-on-primary-container hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            Team Pulse Logs
          </button>
        </div>
      </div>

      {/* 2. Main Simulator Active Screen Area */}
      <div className="flex-1 min-h-[550px] flex flex-col md:flex-row bg-page-bg text-on-surface">
        
        {/* ================= TAB 1: DOCUMENT COMPOSER ================= */}
        {activeTab === 'doc-editor' && (
          <div className="w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-outline-variant/20 animate-fade-in">
            {/* Template Directory Panel (Left 1/3) */}
            <div className="w-full md:w-80 p-6 space-y-6 bg-card-bg">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                  Document Stream
                </span>
                <p className="text-xs text-on-surface-variant font-sans leading-relaxed">
                  Bespoke text guidelines mapped to your creative team.
                </p>
              </div>

              <div className="space-y-2">
                {docs.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => handleSelectDoc(d.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedDocId === d.id
                        ? 'bg-page-bg border-primary/50 premium-shadow-sm font-semibold'
                        : 'bg-card-bg border-outline-variant/10 hover:border-outline-variant/45'
                    }`}
                  >
                    <span className="text-xs font-bold block truncate text-primary">{d.title}</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md bg-soft-bg text-secondary">
                        {d.category}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Tag statistics */}
              <div className="border-t border-outline-variant/30 pt-6 space-y-3 font-sans">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                  Interactive Properties
                </span>
                <div className="p-3 bg-page-bg rounded-lg space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Word Count:</span>
                    <span className="font-mono font-bold truncate">{editorContent.split(/\s+/).filter(Boolean).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Formatting SLA:</span>
                    <span className="font-mono text-emerald-500 font-bold">100% Compliant</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editor Workspace Core (Right 2/3) */}
            <div className="flex-1 flex flex-col min-h-[480px]">
              {/* AI action bar */}
              <div className="p-4 border-b border-outline-variant/20 bg-card-bg/50 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold text-secondary flex items-center gap-1">
                  <Sparkles className="text-amber-500 w-3.5 h-3.5" />
                  Lumio Generative AI Synthesizer
                </span>
                
                <div className="flex items-center gap-2">
                  <button
                    disabled={isAiRefining}
                    onClick={() => handleAiRefinement('executive')}
                    className="px-3 py-1.5 bg-primary text-white text-[11px] font-black rounded-lg hover:opacity-90 disabled:opacity-40 transition-opacity uppercase tracking-wider"
                  >
                    Format Executive
                  </button>
                  <button
                    disabled={isAiRefining}
                    onClick={() => handleAiRefinement('poetic')}
                    className="px-3 py-1.5 bg-soft-bg text-on-surface text-[11px] font-black rounded-lg hover:bg-outline-variant/40 disabled:opacity-40 transition-opacity uppercase tracking-wider"
                  >
                    Editorial Poetic
                  </button>
                  <button
                    disabled={isAiRefining}
                    onClick={() => handleAiRefinement('code')}
                    className="px-3 py-1.5 bg-soft-bg text-on-surface text-[11px] font-black rounded-lg hover:bg-outline-variant/40 disabled:opacity-40 transition-opacity uppercase tracking-wider"
                  >
                    TypeScript Node
                  </button>
                </div>
              </div>

              {/* Active editing plane */}
              <div className="flex-1 p-6 relative">
                {isAiRefining && (
                  <div className="absolute inset-0 bg-page-bg/85 backdrop-blur-xs flex flex-col items-center justify-center space-y-3 z-10">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <span className="text-xs font-bold text-primary animate-pulse tracking-wide font-mono uppercase">Refining document coordinates...</span>
                  </div>
                )}
                <textarea
                  value={editorContent}
                  onChange={(e) => handleUpdateContent(e.target.value)}
                  className="w-full h-full min-h-[300px] bg-transparent resize-none font-mono text-sm leading-relaxed text-on-surface focus:outline-none focus:ring-0 border-0 p-0"
                  placeholder="Draft your thoughts here in real markdown style..."
                />
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: COZY FOCUS TIMER ================= */}
        {activeTab === 'focus-timer' && (
          <div className="w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-outline-variant/20 animate-fade-in bg-card-bg">
            {/* Analog timer ring center */}
            <div className="flex-1 p-8 flex flex-col items-center justify-center space-y-8 bg-page-bg">
              <div className="text-center">
                <span className="text-label-caps text-secondary text-[10px] tracking-widest block mb-1">
                  Active Mindfulness Block
                </span>
                <span className="text-xs text-on-surface-variant font-sans block">
                  Align team mental parameters quietly.
                </span>
              </div>

              {/* Circular Digital readout */}
              <div className="w-64 h-64 rounded-full border-4 border-outline-variant/20 flex flex-col items-center justify-center relative shadow-lg bg-card-bg overflow-hidden">
                {/* Simulated live breathing background expansion */}
                <div className={`absolute inset-0 bg-primary/2.5 transition-all duration-1000 transform scale-90 ${
                  timerIsRunning ? 'animate-pulse scale-100' : ''
                }`} />
                <span className="text-5xl font-extrabold tracking-widest font-mono text-primary z-10 select-none">
                  {formatTime(timerRemaining)}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-secondary mt-2 font-mono z-10">
                  {timerIsRunning ? 'deep focus' : 'paused'}
                </span>
              </div>

              {/* Play buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleToggleTimer}
                  className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow hover:opacity-90 transition-opacity"
                >
                  {timerIsRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                </button>
                
                <button
                  onClick={() => {
                    handleResetTimer(timerDuration / 60);
                  }}
                  className="w-11 h-11 rounded-full bg-soft-bg text-on-surface flex items-center justify-center hover:bg-outline-variant/30 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Adjust minutes templates */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleResetTimer(15)}
                  className="px-3 py-1.5 text-[11px] font-bold bg-card-bg rounded-lg hover:border-primary/50 border border-outline-variant/20 transition-all font-mono"
                >
                  15m Sprint
                </button>
                <button
                  type="button"
                  onClick={() => handleResetTimer(25)}
                  className="px-3 py-1.5 text-[11px] font-bold bg-card-bg rounded-lg hover:border-primary/50 border border-outline-variant/20 transition-all font-mono"
                >
                  25m Pomodoro
                </button>
                <button
                  type="button"
                  onClick={() => handleResetTimer(45)}
                  className="px-3 py-1.5 text-[11px] font-bold bg-card-bg rounded-lg hover:border-primary/50 border border-outline-variant/20 transition-all font-mono"
                >
                  45m Architect Flow
                </button>
              </div>
            </div>

            {/* Synthesizer panel (Right) */}
            <div className="w-full md:w-96 p-6 space-y-6">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-1">
                  <BrainCircuit className="text-primary w-4 h-4" />
                  Acoustic soundscape module
                </span>
                <p className="text-xs text-on-surface-variant font-sans leading-relaxed">
                  Trigger procedural Web Audio synthesis in your headphones. Helps secure calm attention.
                </p>
              </div>

              {/* Synthesizer options */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => handleAmbientChange('none')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedAmbient === 'none'
                      ? 'bg-primary-container text-white border-primary-container shadow'
                      : 'bg-page-bg text-on-surface border-outline-variant/20 hover:border-outline-variant/40'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">No Acoustics (Pure silence)</span>
                    <span className={`text-[10px] block mt-1 ${
                      selectedAmbient === 'none' ? 'text-white/70' : 'text-on-surface-variant'
                    }`}>No oscillator soundwaves</span>
                  </div>
                  {selectedAmbient === 'none' && <span className="text-xs">Active</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleAmbientChange('drone')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedAmbient === 'drone'
                      ? 'bg-primary-container text-white border-primary-container shadow'
                      : 'bg-page-bg text-on-surface border-outline-variant/20 hover:border-outline-variant/40'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">Perfect Fifth Focus Drone (110Hz + 165Hz)</span>
                    <span className={`text-[10px] block mt-1 ${
                      selectedAmbient === 'drone' ? 'text-white/70' : 'text-on-surface-variant'
                    }`}>Synthesizes organic warm grounding waves</span>
                  </div>
                  {selectedAmbient === 'drone' && <span className="text-xs">Active</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleAmbientChange('sine')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedAmbient === 'sine'
                      ? 'bg-primary-container text-white border-primary-container shadow'
                      : 'bg-page-bg text-on-surface border-outline-variant/20 hover:border-outline-variant/40'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">Pure 220Hz Alpha Sine Sweep</span>
                    <span className={`text-[10px] block mt-1 ${
                      selectedAmbient === 'sine' ? 'text-white/70' : 'text-on-surface-variant'
                    }`}>Clear sine clean focus stream</span>
                  </div>
                  {selectedAmbient === 'sine' && <span className="text-xs">Active</span>}
                </button>

                <button
                  type="button"
                  onClick={() => handleAmbientChange('binaural')}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                    selectedAmbient === 'binaural'
                      ? 'bg-primary-container text-white border-primary-container shadow'
                      : 'bg-page-bg text-on-surface border-outline-variant/20 hover:border-outline-variant/40'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold block">Binaural Beat Separation (150Hz/155Hz)</span>
                    <span className={`text-[10px] block mt-1 ${
                      selectedAmbient === 'binaural' ? 'text-white/70' : 'text-on-surface-variant'
                    }`}>Pan separation for deep brain wave focus</span>
                  </div>
                  {selectedAmbient === 'binaural' && <span className="text-xs">Active</span>}
                </button>
              </div>

              {/* Log Notes List (Recent focus actions) */}
              <div className="border-t border-outline-variant/30 pt-4 space-y-3 font-sans">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                  Session Logs Tracked
                </span>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {focusNotes.map((note, index) => (
                    <div key={index} className="text-[11px] leading-relaxed text-on-surface-variant border-l-2 border-primary/30 pl-2 font-mono">
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: TASK FLOW KANBAN ================= */}
        {activeTab === 'task-flow' && (
          <div className="w-full p-6 flex flex-col gap-6 animate-fade-in">
            {/* Formula Dashboard header */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-card-bg border border-outline-variant/20 p-4 rounded-2xl flex flex-col justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Completed / Total tasks
                </span>
                <span className="text-2xl font-extrabold block text-primary mt-1 font-mono">
                  {completedCount} / {tasks.length}
                </span>
                <div className="w-full bg-soft-bg h-1.5 rounded-full mt-3 overflow-hidden">
                  <div 
                    className="bg-primary h-full transition-all duration-500" 
                    style={{ width: `${(completedCount / Math.max(tasks.length, 1)) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-card-bg border border-outline-variant/20 p-4 rounded-2xl flex flex-col justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Team Focus Coefficient
                </span>
                <span className="text-2xl font-extrabold block text-indigo-600 mt-1 font-mono">
                  {focusCoefficient}
                </span>
                <span className="text-[9px] text-on-surface-variant mt-2 font-mono">
                  Target is stable &gt; 1.25. (Velocity calculation active)
                </span>
              </div>

              <div className="bg-card-bg border border-outline-variant/20 p-4 rounded-2xl flex flex-col justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">
                  Work Flow Output velocity
                </span>
                <span className="text-2xl font-extrabold block text-emerald-600 mt-1 font-mono animate-pulse">
                  {velocityIndex} pts
                </span>
                <span className="text-[9px] text-on-surface-variant mt-2 font-mono">
                  Updates procedurally with task state modifications.
                </span>
              </div>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['inbox', 'focus', 'completed'].map((col) => {
                const colTasks = tasks.filter(t => t.status === col);
                return (
                  <div key={col} className="bg-soft-bg/35 rounded-2xl p-4 flex flex-col min-h-[300px]">
                    <div className="flex items-center justify-between mb-4 border-b border-outline-variant/10 pb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                        {col === 'inbox' ? '📬 System Inbox' : col === 'focus' ? '⚡ Active Focus' : '✅ Completed'}
                      </span>
                      <span className="text-xs font-mono font-bold bg-card-bg px-2 py-0.5 rounded-full border border-outline-variant/15 text-primary">
                        {colTasks.length}
                      </span>
                    </div>

                    <div className="space-y-3 flex-1 overflow-y-auto max-h-[290px]">
                      {colTasks.map((t) => (
                        <div
                          key={t.id}
                          className="bg-card-bg border border-outline-variant/25 rounded-xl p-4 shadow-sm hover:border-primary/40 transition-all group flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-start gap-2 mb-2">
                              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                                t.complexity === 'High' ? 'bg-orange-500/10 text-orange-600' :
                                t.complexity === 'Medium' ? 'bg-amber-500/10 text-amber-600' :
                                'bg-emerald-500/10 text-emerald-600'
                              }`}>
                                {t.complexity} Impact
                              </span>
                              <button
                                onClick={() => handleDeleteTask(t.id)}
                                className="opacity-0 group-hover:opacity-100 text-on-surface-variant hover:text-red-500 text-xs transition-opacity self-start"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="text-xs font-semibold leading-normal text-primary font-sans mb-3">
                              {t.title}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-outline-variant/10">
                            <span className="text-[10px] text-on-surface-variant font-medium">Assignee: {t.assignee.initials}</span>
                            {/* Actions to shift */}
                            <div className="flex items-center gap-1">
                              {col !== 'inbox' && (
                                <button
                                  onClick={() => moveTask(t.id, 'inbox')}
                                  title="Move to Inbox"
                                  className="p-1 rounded bg-page-bg hover:bg-soft-bg text-on-surface-variant text-[10px]"
                                >
                                  📬
                                </button>
                              )}
                              {col !== 'focus' && (
                                <button
                                  onClick={() => moveTask(t.id, 'focus')}
                                  title="Set Active Focus"
                                  className="p-1 rounded bg-page-bg hover:bg-soft-bg text-indigo-600 text-[10px]"
                                >
                                  ⚡
                                </button>
                              )}
                              {col !== 'completed' && (
                                <button
                                  onClick={() => moveTask(t.id, 'completed')}
                                  title="Complete Task"
                                  className="p-1 rounded bg-page-bg hover:bg-soft-bg text-emerald-600 text-[10px]"
                                >
                                  ✅
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}

                      {colTasks.length === 0 && (
                        <div className="h-24 rounded-xl border border-dashed border-outline-variant/30 flex items-center justify-center text-xs text-on-surface-variant/50 font-sans">
                          Empty queue
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Task input form */}
            <form onSubmit={handleAddTask} className="bg-card-bg p-4 rounded-2xl border border-outline-variant/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 shrink-0">
                <Plus className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">Fast-track task</span>
              </div>
              <input
                type="text"
                required
                placeholder="e.g. Map system SSO secrets configurations..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="flex-1 bg-page-bg border border-outline-variant/30 rounded-lg px-4 py-2 text-xs focus:ring-0 focus:outline-none"
              />
              <div className="flex items-center gap-3">
                <select
                  value={newTaskComplexity}
                  onChange={(e: any) => setNewTaskComplexity(e.target.value)}
                  className="bg-page-bg border border-outline-variant/30 rounded-lg p-2 text-xs font-semibold focus:outline-none"
                >
                  <option value="Low">Low impact</option>
                  <option value="Medium">Medium impact</option>
                  <option value="High">High impact</option>
                </select>
                <button
                  type="submit"
                  className="bg-primary text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg hover:opacity-95"
                >
                  Inject Task
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= TAB 4: TEAM PULSE TELEMETRY ================= */}
        {activeTab === 'team-pulse' && (
          <div className="w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-outline-variant/20 animate-fade-in font-mono">
            {/* Operational Alert log (Left) */}
            <div className="flex-1 p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-outline-variant/25 pb-3">
                  <span className="text-xs font-bold text-secondary uppercase tracking-widest flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-primary" />
                    Live System Telemetry Logs
                  </span>
                  <button
                    onClick={handleTriggerAlert}
                    className="px-2.5 py-1 text-[10px] bg-red-500/10 text-red-600 font-bold rounded hover:bg-red-500/15"
                  >
                    Simulate Warning Trigger
                  </button>
                </div>

                <div className="space-y-2.5 max-h-[350px] overflow-y-auto">
                  {logs.map((log, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border text-xs flex flex-wrap justify-between items-center gap-4 ${
                        log.status === 'warn'
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-700 font-bold'
                          : log.status === 'active'
                          ? 'bg-sky-500/10 border-sky-500/30 text-sky-700'
                          : 'bg-card-bg border-outline-variant/10 text-on-surface'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-on-surface-variant font-bold">[{log.timestamp}]</span>
                        <span className="px-1.5 py-0.5 bg-soft-bg rounded text-[10px] font-bold text-secondary">
                          {log.module}
                        </span>
                        <span>{log.action}</span>
                      </div>
                      <span className={`text-[10px] uppercase font-black ${
                        log.status === 'warn' ? 'text-rose-600' : 'text-emerald-600'
                      }`}>
                        ● {log.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status footer stats */}
              <div className="p-4 bg-card-bg rounded-xl border border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant">
                <span>Cluster Node ping: <strong className="text-emerald-600">8.4ms (Stable)</strong></span>
                <span>Active sockets: <strong className="text-indigo-600">4 active users</strong></span>
              </div>
            </div>

            {/* Simulated Live Workspace Chat (Right) */}
            <div className="w-full md:w-96 p-6 flex flex-col justify-between bg-card-bg">
              <div className="space-y-4 flex flex-col h-full">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest border-b border-outline-variant/10 pb-2">
                  🔐 Channel #Focus-Room-A
                </span>

                {/* Chat items scroll box */}
                <div className="flex-1 space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
                  {chatHistory.map((chat, index) => (
                    <div key={index} className={`flex flex-col ${chat.sender === 'You' ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] text-on-surface-variant font-sans">
                        <span className="font-bold">{chat.sender}</span>
                        <span>{chat.time}</span>
                      </div>
                      <div className={`p-3 rounded-2xl text-xs max-w-[85%] font-sans leading-relaxed ${
                        chat.sender === 'You'
                          ? 'bg-primary text-white rounded-tr-none'
                          : 'bg-page-bg text-on-surface rounded-tl-none'
                      }`}>
                        {chat.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendChat} className="border-t border-outline-variant/20 pt-4 mt-4 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Query workspace assistant..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  className="flex-1 bg-page-bg border border-outline-variant/35 rounded-xl px-4 py-2.5 text-xs focus:ring-0 focus:outline-none font-sans"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:opacity-90 shrink-0"
                >
                  <Send className="w-3.5 h-3.5 fill-white" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* 3. Operational bottom logs bar */}
      <div className="bg-primary-container text-on-primary-container px-6 py-2.5 text-[10px] flex items-center justify-between border-t border-white/5 font-mono">
        <span className="flex items-center gap-1.5 text-white/55">
          <Code className="w-3.5 h-3.5" />
          COMPILE: SUCCESSFUL
        </span>
        <span className="text-white/60">
          INDEX_VELOCITY: {velocityIndex} pts | SYNC_COEFFICIENT: {focusCoefficient}
        </span>
      </div>
    </div>
  );
}
