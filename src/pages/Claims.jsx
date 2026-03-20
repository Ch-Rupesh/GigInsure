import React, { useState } from 'react';
import { Zap, CheckCircle2, Share, FileText, IndianRupee, CloudLightning, Activity, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

export default function Claims() {
  const [triggering, setTriggering] = useState(false);
  const [activeClaim, setActiveClaim] = useState(null);

  const simulateTrigger = () => {
    setTriggering(true);
    setTimeout(() => {
      setActiveClaim({
        id: 'CLM-' + Math.floor(100000 + Math.random() * 900000),
        amount: 2500,
        cause: 'Heavy Rain (> 50mm/hr)',
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        status: 'Processing'
      });
      
      setTimeout(() => {
        setActiveClaim(prev => ({...prev, status: 'Approved & Paid'}));
        setTriggering(false);
      }, 2500);
      
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-900/40 rounded-2xl mb-6 text-indigo-600 dark:text-indigo-400 shadow-inner">
            <Zap size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Claims Automation</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xl mt-2">No paperwork, no waiting. Claims are generated automatically when real-time thresholds are breached.</p>
        </div>
        
        <button 
          onClick={simulateTrigger}
          disabled={triggering || activeClaim?.status === 'Processing'}
          className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest text-sm rounded-2xl transition-all shadow-xl shadow-indigo-600/20 flex items-center gap-3 disabled:opacity-50 disabled:shadow-none active:scale-95"
        >
          {triggering ? <Activity className="animate-spin" /> : <CloudLightning size={20} />}
          {triggering ? 'Analyzing...' : 'Simulate Trigger'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {activeClaim && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-10 border border-slate-200 dark:border-slate-800 shadow-xl shadow-blue-500/5 animate-in slide-in-from-top-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-indigo-500"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Claim ID {activeClaim.id}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    Generated Today at {activeClaim.time}
                  </p>
                </div>
                <div className={clsx(
                  "px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest border",
                  activeClaim.status === 'Processing' 
                    ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800 animate-pulse shadow-inner" 
                    : "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 shadow-sm"
                )}>
                  {activeClaim.status}
                </div>
              </div>

              {/* Steps Flow */}
              <div className="relative mb-12 mt-4 px-4 sm:px-8">
                <div className="absolute top-6 left-10 right-10 h-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-full z-0"></div>
                <div className="absolute top-6 left-10 h-1.5 bg-blue-500 rounded-full z-0 transition-all duration-[2000ms] ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: activeClaim.status === 'Processing' ? '40%' : 'calc(100% - 5rem)' }}></div>
                
                <div className="relative z-10 flex justify-between">
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-blue-600 border-[5px] border-white dark:border-slate-900 flex items-center justify-center text-white mb-4 shadow-xl">
                      <CloudLightning size={24} />
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Triggered</span>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className={clsx("w-14 h-14 rounded-full border-[5px] border-white dark:border-slate-900 flex items-center justify-center mb-4 shadow-xl transition-all duration-500", activeClaim.status === 'Processing' ? "bg-amber-500 text-white scale-110 ring-4 ring-amber-500/20" : "bg-blue-600 text-white")}>
                      <Activity size={24} className={activeClaim.status === 'Processing' ? "animate-spin" : ""} />
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">AI Review</span>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className={clsx("w-14 h-14 rounded-full border-[5px] border-white dark:border-slate-900 flex items-center justify-center mb-4 shadow-xl transition-all duration-700 delay-300", activeClaim.status === 'Processing' ? "bg-slate-200 dark:bg-slate-800 text-slate-400" : "bg-emerald-500 text-white scale-110 shadow-emerald-500/30")}>
                      <IndianRupee size={24} />
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200">Paid Out</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-1.5">Trigger Condition</p>
                  <p className="text-slate-900 dark:text-white font-black text-xl">{activeClaim.cause}</p>
                </div>
                <div className="sm:text-right pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800 w-full sm:w-auto">
                  <p className="text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-1.5">Total Direct Payout</p>
                  <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">₹{activeClaim.amount.toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Past Claims History</h3>
            
            <div className="space-y-4">
              {[
                { id: 'CLM-089123', date: 'Aug 14, 2023', amount: 1200, cause: 'AQI > 300', status: 'Paid Automatically' },
                { id: 'CLM-076234', date: 'Jul 02, 2023', amount: 3500, cause: 'Waterlogging (Red Alert)', status: 'Paid Automatically' }
              ].map((claim) => (
                <div key={claim.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-colors gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 shrink-0">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 dark:text-white">{claim.id}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold mt-0.5">{claim.cause} &bull; {claim.date}</p>
                    </div>
                  </div>
                  <div className="sm:text-right flex sm:block items-center justify-between border-t sm:border-t-0 border-slate-200 dark:border-slate-700 pt-3 sm:pt-0">
                    <p className="font-extrabold text-slate-900 dark:text-white text-lg">₹{claim.amount}</p>
                    <span className="text-xs font-black uppercase tracking-widest text-emerald-500 flex items-center gap-1.5 justify-end mt-1"><CheckCircle2 size={14}/> Paid</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-2xl flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
          
          <div>
            <div className="inline-block p-3 bg-white/10 rounded-2xl backdrop-blur-sm mb-6 border border-white/20">
              <Zap size={24} className="text-blue-400" />
            </div>
            <h3 className="text-2xl font-extrabold mb-3 text-white tracking-tight">How automated payouts work.</h3>
            <p className="text-slate-400 font-medium text-sm mb-10 leading-relaxed max-w-[250px]">Instant money transfers powered by verifiable weather APIs.</p>

            <div className="space-y-8 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/30 font-black text-lg">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1.5 text-lg">Weather Monitored</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">System constantly polls OpenWeatherMap APIs using GPS coords.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-500/30 font-black text-lg">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1.5 text-lg">Threshold Breached</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">If disruption is recorded, an event is logged in the cloud ledger.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30 font-black text-lg">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1.5 text-lg">Contract Executed</h4>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">No human adjusters. Your payout is calculated and wired.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}