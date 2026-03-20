import React from 'react';
import { BrainCircuit, Lightbulb, ShieldAlert, FileText, Zap, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AIInsights() {
  const { user } = useAuth();
  
  return (
    <div className="max-w-5xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900/40 rounded-2xl mb-6 text-purple-600 dark:text-purple-400 shadow-inner">
          <BrainCircuit size={32} />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">AI Insights & Optimization</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">
          Our specialized ML models analyze hyperlocal data to recommend the best coverage and explain parametric triggers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors"></div>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-2xl shadow-inner">
              <Lightbulb size={24} />
            </div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Policy Recommendation</h3>
          </div>
          <div className="space-y-6">
            <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed text-lg">
              Based on your location (<span className="font-extrabold text-indigo-600 dark:text-indigo-400">{user?.city || 'Mumbai'}</span>) and historical weather patterns for the upcoming month, we detect a <span className="font-bold text-red-500 bg-red-50 dark:bg-red-900/30 px-2 py-0.5 rounded">42% higher probability</span> of heavy rainfall.
            </p>
            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 h-full"></div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">AI Suggestion</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-1">Upgrade to <span className="text-indigo-600 dark:text-indigo-400">Smart Combo</span></p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">Maximum coverage of ₹10,000/week to offset high storm risk.</p>
              <button className="mt-6 w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-black uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98]">Switch Plan</button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-colors"></div>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3.5 bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 rounded-2xl shadow-inner">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Risk Explanation</h3>
          </div>
          <div className="space-y-6">
            <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed text-lg">
              Why was your risk score <span className="font-extrabold text-amber-600 dark:text-amber-500">elevated</span> yesterday?
            </p>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 space-y-4 shadow-sm">
               <div className="flex items-center justify-between">
                 <span className="text-sm font-bold text-slate-700 dark:text-slate-300">AQI crossed 350+ in your zone</span>
                 <span className="text-emerald-500 font-black text-sm bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded">+20 Pts</span>
               </div>
               <div className="flex items-center justify-between">
                 <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Traffic velocity dropped 40%</span>
                 <span className="text-emerald-500 font-black text-sm bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded">+15 Pts</span>
               </div>
               <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700 mt-2">
                 <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Impact</span>
                 <span className="text-amber-600 dark:text-amber-500 font-black text-xl">74/100 (High)</span>
               </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-10 border border-slate-200 dark:border-slate-800 shadow-sm mt-2 flex flex-col lg:flex-row gap-10 items-center justify-between overflow-hidden relative">
           <div className="absolute top-0 right-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 w-full h-full pointer-events-none mix-blend-overlay"></div>
           
           <div className="flex-1 relative z-10">
             <div className="flex items-center gap-4 mb-6">
                <div className="p-3.5 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-2xl shadow-inner">
                  <ShieldAlert size={24} />
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">Fraud Prevention Logic</h3>
             </div>
             <p className="text-slate-600 dark:text-slate-400 font-semibold mb-6 max-w-xl leading-relaxed text-lg">
               Our models run continuously to verify claims. Last week, we successfully blocked a coordinated GPS spoofing attack.
             </p>
             <ul className="space-y-4 text-sm font-bold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
               <li className="flex items-center gap-3"><div className="bg-blue-100 dark:bg-blue-900/50 p-1 rounded"><ChevronRight size={14} className="text-blue-600 dark:text-blue-400"/></div> Analyzed 450+ concurrent claims</li>
               <li className="flex items-center gap-3"><div className="bg-blue-100 dark:bg-blue-900/50 p-1 rounded"><ChevronRight size={14} className="text-blue-600 dark:text-blue-400"/></div> Detected anomalous coordinate jumps</li>
               <li className="flex items-center gap-3"><div className="bg-blue-100 dark:bg-blue-900/50 p-1 rounded"><ChevronRight size={14} className="text-blue-600 dark:text-blue-400"/></div> Verified against cellular tower logs automatically</li>
             </ul>
           </div>
           
           <div className="w-full lg:w-72 h-72 shrink-0 bg-slate-50 dark:bg-slate-950 rounded-full border-8 border-white dark:border-slate-900 flex items-center justify-center relative shadow-2xl relative z-10">
             <div className="absolute inset-3 border-4 border-dashed border-slate-200 dark:border-slate-700 rounded-full animate-[spin_25s_linear_infinite] opacity-50"></div>
             <div className="absolute inset-8 border-[12px] border-emerald-500 rounded-full opacity-20"></div>
             <div className="absolute inset-8 border-[12px] border-emerald-500 rounded-full" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 99%, 0 0)' }}></div>
             <div className="text-center z-10 bg-white dark:bg-slate-900 w-40 h-40 flex flex-col items-center justify-center rounded-full shadow-lg">
               <span className="block text-4xl font-black text-slate-900 dark:text-white tracking-tighter">99.8%</span>
               <span className="text-xs font-black text-slate-400 uppercase tracking-widest mt-1">Accuracy</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}