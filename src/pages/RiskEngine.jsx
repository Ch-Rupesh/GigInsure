import React, { useState } from 'react';
import { Activity, CloudRain, Wind, Car, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../context/AuthContext';

export default function RiskEngine() {
  const { user, updateUser } = useAuth();
  const [inputs, setInputs] = useState({
    rainfall: 5,
    aqi: 60,
    traffic: 30
  });
  
  const [result, setResult] = useState(null);

  const calculateRisk = () => {
    // Weighted Calculation
    // Rainfall: max 100mm -> weight 40%
    // AQI: max 500 -> weight 40%
    // Traffic: max 100% -> weight 20%
    
    const rainScore = Math.min((inputs.rainfall / 100) * 40, 40);
    const aqiScore = Math.min((inputs.aqi / 500) * 40, 40);
    const trafficScore = Math.min((inputs.traffic / 100) * 20, 20);
    
    const totalScore = Math.round(rainScore + aqiScore + trafficScore);
    
    let category = 'Low';
    if (totalScore > 70) category = 'Critical';
    else if (totalScore > 40) category = 'Moderate';
    
    setResult({ score: totalScore, category });
    
    if (user) {
      updateUser({ riskScore: totalScore });
    }
  };

  const getRiskColor = (cat) => {
    if (cat === 'Critical') return 'text-red-500 bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800';
    if (cat === 'Moderate') return 'text-amber-500 bg-amber-100 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800';
    return 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800';
  };

  return (
    <div className="max-w-5xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-2xl mb-6 text-blue-600 dark:text-blue-400 shadow-inner">
          <Activity size={32} />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">Parametric Risk Engine</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">Test our rule-based calculation algorithm. Adjust external disruption variables to see the real-time effect on risk scores.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
            <AlertTriangle className="text-blue-500" /> Simulator Inputs
          </h3>
          
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-3">
                <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <CloudRain size={18} /> Rainfall (mm/hr)
                </label>
                <span className="font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-lg">{inputs.rainfall} mm</span>
              </div>
              <input 
                type="range" min="0" max="150" value={inputs.rainfall}
                onChange={(e) => setInputs({...inputs, rainfall: Number(e.target.value)})}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Wind size={18} /> AQI Level
                </label>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-lg">{inputs.aqi}</span>
              </div>
              <input 
                type="range" min="0" max="500" value={inputs.aqi}
                onChange={(e) => setInputs({...inputs, aqi: Number(e.target.value)})}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <Car size={18} /> Traffic Congestion (%)
                </label>
                <span className="font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 px-3 py-1 rounded-lg">{inputs.traffic}%</span>
              </div>
              <input 
                type="range" min="0" max="100" value={inputs.traffic}
                onChange={(e) => setInputs({...inputs, traffic: Number(e.target.value)})}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-amber-600"
              />
            </div>

            <button 
              onClick={calculateRisk}
              className="w-full py-4 mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] text-lg"
            >
              Calculate Risk Score
            </button>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 blur-3xl rounded-full pointer-events-none"></div>
          {!result ? (
            <div className="text-slate-400 relative z-10">
              <Activity size={64} className="mx-auto mb-6 opacity-30" />
              <p className="font-semibold text-lg">Adjust variables and click calculate</p>
            </div>
          ) : (
            <div className="animate-in zoom-in-95 duration-500 w-full relative z-10">
              <p className="text-sm font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-8">Calculated Status</p>
              
              <div className="relative inline-flex items-center justify-center w-56 h-56 rounded-full border-8 border-slate-100 dark:border-slate-800 mb-8 bg-white dark:bg-slate-950 shadow-2xl">
                <div className="text-center transition-all">
                  <span className="text-7xl font-black text-slate-900 dark:text-white block tracking-tighter">{result.score}</span>
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1 block">Score / 100</span>
                </div>
              </div>

              <div className={clsx("inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 font-black text-lg uppercase tracking-wide", getRiskColor(result.category))}>
                {result.category === 'Critical' && <AlertTriangle size={20} />}
                {result.category} Risk
              </div>
              
              <p className="mt-8 text-base text-slate-600 dark:text-slate-400 font-semibold px-4">
                {result.score > 70 ? 'Threshold exceeded. Automatic claims will be immediately processed for affected zones.' : 'Conditions are within normal operational limits. No automatic triggers active.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}