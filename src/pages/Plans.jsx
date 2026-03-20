import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, CloudRain, Wind, AlertTriangle, Check, Zap } from 'lucide-react';
import clsx from 'clsx';

const plans = [
  {
    id: 'rainshield',
    name: 'RainShield Basic',
    price: 29,
    icon: CloudRain,
    colorClasses: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    coverage: 'Up to ₹2,000/week',
    features: ['Heavy rain protection', 'Auto-claim on 20mm/hr rain', '24/7 Support'],
    recommended: false
  },
  {
    id: 'pollution',
    name: 'Pollution Protect',
    price: 19,
    icon: Wind,
    colorClasses: 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
    coverage: 'Up to ₹1,500/week',
    features: ['AQI > 300 protection', 'Health advisory alerts', 'Priority support'],
    recommended: false
  },
  {
    id: 'disaster',
    name: 'Disaster Plus',
    price: 49,
    icon: AlertTriangle,
    colorClasses: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
    coverage: 'Up to ₹5,000/week',
    features: ['Flood & Cyclone cover', 'Curfew/Riot protection', 'Instant max payout'],
    recommended: false
  },
  {
    id: 'smart-combo',
    name: 'Smart Combo',
    price: 79,
    icon: Zap,
    colorClasses: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
    coverage: 'Up to ₹10,000/week',
    features: ['All weather risks covered', 'Zero deduction claims', 'AI-priority processing', 'Premium Support'],
    recommended: true
  }
];

export default function Plans() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState(null);

  const handleBuy = (plan) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setLoadingPlan(plan.id);
    setTimeout(() => {
      updateUser({ 
        activePolicy: plan.name, 
        weeklyPremium: plan.price,
        earningsProtected: parseInt(plan.coverage.replace(/[^0-9]/g, ''), 10)
      });
      setLoadingPlan(null);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-2xl mb-6 text-blue-600 dark:text-blue-400 shadow-inner">
          <Shield size={32} />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Protect Your Earnings</h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
          Choose a weekly plan that fits your delivery area and season. Pay only when you work. Cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={clsx(
              "relative bg-white dark:bg-slate-900 rounded-3xl p-8 border hover:-translate-y-2 transition-transform duration-300 flex flex-col",
              plan.recommended 
                ? "border-indigo-500 shadow-2xl shadow-indigo-500/20 z-10 scale-105" 
                : "border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none mt-4 lg:mt-0"
            )}
          >
            {plan.recommended && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className={clsx("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", plan.colorClasses)}>
              <plan.icon size={28} />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
            
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">₹{plan.price}</span>
              <span className="text-slate-500 dark:text-slate-400 font-bold ml-1">/ week</span>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-8 border border-slate-100 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Max Coverage</p>
              <p className="text-xl font-black text-slate-900 dark:text-white">{plan.coverage}</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-slate-600 dark:text-slate-300 text-sm font-semibold leading-relaxed">{feat}</span>
                </li>
              ))}
            </ul>
            
            <button
              onClick={() => handleBuy(plan)}
              disabled={loadingPlan === plan.id || user?.activePolicy === plan.name}
              className={clsx(
                "w-full py-4 rounded-xl font-bold transition-all shadow-md text-base",
                user?.activePolicy === plan.name
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 shadow-none cursor-default border border-emerald-200 dark:border-emerald-800"
                  : plan.recommended
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20"
                    : "bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900"
              )}
            >
              {loadingPlan === plan.id 
                ? 'Processing...' 
                : user?.activePolicy === plan.name 
                  ? 'Current Plan' 
                  : (user ? 'Activate Plan' : 'Login to Buy')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}