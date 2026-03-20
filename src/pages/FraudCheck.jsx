import React from 'react';
import { ShieldAlert, Crosshair, MapPin, Map, Fingerprint, Copy, AlertTriangle, ShieldCheck, FileWarning } from 'lucide-react';
import clsx from 'clsx';

export default function FraudCheck() {
  const alerts = [
    {
      id: 'FRAUD-991',
      user: 'Rahul S.',
      issue: 'Location Mismatch',
      desc: 'Claim filed from inside home Wi-Fi instead of delivery zone.',
      confidence: 94,
      status: 'Suspicious'
    },
    {
      id: 'FRAUD-992',
      user: 'Ashish K.',
      issue: 'Duplicate Device',
      desc: 'Same IMEI filed claims for 3 different gig worker accounts.',
      confidence: 98,
      status: 'Blocked'
    },
    {
      id: 'FRAUD-993',
      user: 'Pooja T.',
      issue: 'GPS Spoofing',
      desc: 'Sudden location jump of 40km in 2 minutes detected.',
      confidence: 87,
      status: 'Suspicious'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/40 rounded-2xl mb-6 text-red-600 dark:text-red-400 shadow-inner">
            <ShieldAlert size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">AI Fraud Detection</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xl">
            Because claims are 100% automated, we rely on advanced ML heuristics to instantly block malicious activities.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-2xl text-slate-600 dark:text-slate-400">
            <Fingerprint size={28} />
          </div>
          <div>
            <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">12,482</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1.5">Scans Today</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-2xl text-red-600 dark:text-red-400 shadow-inner">
            <ShieldAlert size={28} />
          </div>
          <div>
            <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">34</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1.5">Blocked Claims</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-2xl text-emerald-600 dark:text-emerald-400 shadow-inner">
            <ShieldCheck size={28} />
          </div>
          <div>
            <p className="text-4xl font-black text-emerald-600 dark:text-emerald-500 tracking-tight">₹4.2L</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1.5">Money Saved</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Recent Fraud Alerts</h3>
          <span className="bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div> Live Monitor
          </span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {alerts.map((alert, i) => (
            <div key={i} className="p-8 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
              <div className="flex gap-6 items-start max-w-xl">
                <div className={clsx("p-4 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm",
                  alert.issue.includes('Location') || alert.issue.includes('GPS') ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 border-amber-200 dark:border-amber-800" : "bg-purple-100 dark:bg-purple-900/30 text-purple-600 border-purple-200 dark:border-purple-800"
                )}>
                  {alert.issue.includes('Location') || alert.issue.includes('GPS') ? <MapPin size={28} /> : <Copy size={28} />}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="font-extrabold text-slate-900 dark:text-white text-xl tracking-tight">{alert.issue}</span>
                    <span className="text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 shadow-sm text-center">ID {alert.id.split('-')[1]}</span>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mb-3 text-base">{alert.desc}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <FileWarning size={14}/> User: <span className="text-slate-700 dark:text-slate-300">{alert.user}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-row md:flex-col items-center md:items-end gap-4 w-full md:w-auto mt-4 md:mt-0 pt-6 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full w-32 overflow-hidden shadow-inner">
                     <div className="h-full bg-red-500 rounded-full" style={{ width: `${alert.confidence}%` }}></div>
                  </div>
                  <span className="text-sm font-black text-slate-700 dark:text-slate-300 w-20 text-right">{alert.confidence}% Match</span>
                </div>
                
                <span className={clsx("px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border shadow-sm w-full md:w-auto text-center mt-2", 
                  alert.status === 'Blocked' ? "bg-red-100 dark:bg-red-900/30 text-red-600 border-red-200 dark:border-red-800" : "bg-amber-100 dark:bg-amber-900/30 text-amber-600 border-amber-200 dark:border-amber-800"
                )}>
                  {alert.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}