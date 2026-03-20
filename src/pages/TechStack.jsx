import React from 'react';
import { Layers, Database, Palette, ShieldCheck, CreditCard, Cpu } from 'lucide-react';
import clsx from 'clsx';

export default function TechStack() {
  const stack = [
    { title: 'Frontend Core', icon: Layers, tech: 'React.js, Vite', desc: 'Component-based architecture with blazing fast HMR allowing modern responsive UIs.', classes: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800', shadow: 'hover:shadow-blue-500/10' },
    { title: 'Styling', icon: Palette, tech: 'Tailwind CSS, framer-motion', desc: 'Utility-first framework with dark mode support & complex gradient animations.', classes: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800', shadow: 'hover:shadow-emerald-500/10' },
    { title: 'Data Viz', icon: Cpu, tech: 'Recharts', desc: 'Interactive charts rendering dynamic SVG paths for dashboard metrics.', classes: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800', shadow: 'hover:shadow-amber-500/10' },
    { title: 'Backend / Services', icon: Database, tech: 'Spring Boot (Simulated)', desc: 'Robust enterprise-level back office rule engine and API handling.', classes: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800', shadow: 'hover:shadow-purple-500/10' },
    { title: 'AI & Inference', icon: ShieldCheck, tech: 'Ollama (Simulated)', desc: 'Hyperlocal analysis and automated fraud detection using LLMs.', classes: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800', shadow: 'hover:shadow-red-500/10' },
    { title: 'Payment Gateway', icon: CreditCard, tech: 'Razorpay (Simulated)', desc: 'Instant gig-worker payouts using smart contracting logic.', classes: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800', shadow: 'hover:shadow-indigo-500/10' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in duration-500">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">Under the Hub</h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
          Built with an enterprise-ready modern technology stack ensuring scalability, speed, and beautiful UI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stack.map((item, idx) => (
          <div key={idx} className={clsx("bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col gap-6 shadow-sm transition-all duration-300 hover:-translate-y-1 group", item.shadow)}>
            <div className={clsx(`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-110 shadow-inner`, item.classes)}>
              <item.icon size={32} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1.5">{item.title}</p>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">{item.tech}</h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium text-base leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center p-8 bg-slate-900 dark:bg-white rounded-3xl shadow-xl">
         <p className="text-xl font-bold text-white dark:text-slate-900">
            Open-source mindset. Built for production.
         </p>
         <button className="mt-6 px-8 py-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-black uppercase tracking-widest text-sm rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            View Source on Github
         </button>
      </div>
    </div>
  );
}
