import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { ShieldAlert, IndianRupee, Activity, Calendar, Shield, AlertTriangle, CloudRain, Clock, Check, Wind } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import clsx from 'clsx';

const mockChartData = [
  { name: 'Week 1', income: 12000, loss: 0 },
  { name: 'Week 2', income: 11000, loss: 1000 },
  { name: 'Week 3', income: 8000, loss: 4000 },
  { name: 'Week 4', income: 12500, loss: 0 },
];

export default function Dashboard() {
  const { user } = useAuth();

  const getRiskColor = (score) => {
    if (score < 30) return 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/40';
    if (score < 70) return 'text-amber-500 bg-amber-100 dark:bg-amber-900/40';
    return 'text-red-500 bg-red-100 dark:bg-red-900/40';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Welcome back, {user?.name}</p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <div className="text-right">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Live Location</p>
            <p className="font-bold text-slate-900 dark:text-white leading-tight">{user?.city}</p>
          </div>
        </div>
      </div>

      {/* Top Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Active Policy</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {user?.activePolicy || 'No Active Plan'}
              </h3>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl group-hover:scale-110 transition-transform">
              <Shield size={24} />
            </div>
          </div>
          {!user?.activePolicy && (
            <Link to="/plans" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">Get Protected &rarr;</Link>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Live Risk Score</p>
              <div className="flex items-end gap-1.5">
                <h3 className="text-4xl font-black text-slate-900 dark:text-white leading-none">{user?.riskScore || 0}</h3>
                <span className="text-slate-500 font-bold mb-0.5">/ 100</span>
              </div>
            </div>
            <div className={clsx("p-3 rounded-2xl group-hover:scale-110 transition-transform", getRiskColor(user?.riskScore || 0))}>
              <Activity size={24} />
            </div>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 mt-2 overflow-hidden">
             <div className={clsx("h-full rounded-full transition-all duration-1000 ease-out", user?.riskScore > 70 ? 'bg-red-500' : user?.riskScore > 30 ? 'bg-amber-500' : 'bg-emerald-500')} style={{ width: `${user?.riskScore || 0}%` }}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Earnings Protected</p>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">₹{user?.earningsProtected?.toLocaleString() || 0}</h3>
            </div>
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-2xl group-hover:scale-110 transition-transform">
              <IndianRupee size={24} />
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Max payout for current week</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1.5">Weekly Premium</p>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">₹{user?.weeklyPremium || 0}</h3>
            </div>
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-2xl group-hover:scale-110 transition-transform">
              <Calendar size={24} />
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Auto-deducted next Monday</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Income vs Loss Analysis</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Past 4 weeks overview</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} width={60} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)', backgroundColor: 'var(--tw-colors-slate-900)', color: 'white' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="income" name="Income (₹)" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="loss" name="Loss (₹)" stroke="#ef4444" strokeWidth={4} fillOpacity={1} fill="url(#colorLoss)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Claim Summary */}
        <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Claims</h3>
            <Link to="/claims" className="text-blue-600 dark:text-blue-400 text-sm font-bold hover:underline">View All</Link>
          </div>
          
          <div className="space-y-4 flex-1">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 flex gap-4 items-start relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/20 to-transparent rounded-bl-full"></div>
              <div className="p-2.5 bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 rounded-xl shrink-0 shadow-sm relative z-10">
                <Check size={20} strokeWidth={3} />
              </div>
              <div className="relative z-10 w-full">
                <div className="flex justify-between items-center mb-1 w-full">
                  <h4 className="font-bold text-slate-900 dark:text-white">Payout Approved</h4>
                  <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-sm bg-white dark:bg-emerald-900/50 px-2 py-0.5 rounded-lg shadow-sm">₹4,000</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 font-semibold mt-1"><CloudRain size={12}/> Heavy Rain trigger (Week 3)</p>
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-2 flex items-center gap-1.5 font-medium"><Clock size={12}/> Oct 12, 2:30 PM</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 flex gap-4 items-start relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-bl-full"></div>
              <div className="p-2.5 bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 rounded-xl shrink-0 shadow-sm relative z-10">
                <AlertTriangle size={20} className="animate-pulse" />
              </div>
              <div className="relative z-10 w-full">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-slate-900 dark:text-white">Risk Warning</h4>
                  <span className="text-amber-600 dark:text-amber-400 font-extrabold text-sm bg-white dark:bg-amber-900/50 px-2 py-0.5 rounded-lg shadow-sm">Active</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold mt-1 flex items-center gap-1"><Wind size={12}/> High AQI detected</p>
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5 font-medium"><Clock size={12}/> Today, 9:00 AM</p>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-6 py-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl transition-colors border border-slate-200 dark:border-slate-700">
            File Manual Claim
          </button>
        </div>
      </div>
    </div>
  );
}