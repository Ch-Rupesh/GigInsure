import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Lock, Bell, Shield, MapPin, Briefcase, Save, CheckCircle } from 'lucide-react';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    city: user?.city || '',
    workType: user?.workType || ''
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto py-8 animate-in fade-in duration-500">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">Account Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium tracking-wide">Manage your profile, preferences, and parametric coverage limits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="md:col-span-1 space-y-3">
          <button className="w-full flex items-center gap-3 px-6 py-4 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-extrabold rounded-2xl transition-colors shadow-sm">
            <User size={20} /> Personal Info
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold rounded-2xl transition-colors">
            <Lock size={20} /> Security
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold rounded-2xl transition-colors">
            <Bell size={20} /> Notifications
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-4 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold rounded-2xl transition-colors">
            <Shield size={20} /> Policy Settings
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-3">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm relative">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight">Profile Information</h3>
            
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5">Full Name</label>
                  <input 
                    type="text" name="name" value={formData.name} onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white font-semibold transition-shadow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5">Email Address</label>
                  <input 
                    type="email" name="email" value={formData.email} onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white font-semibold transition-shadow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5">Phone Number</label>
                  <input 
                    type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white font-semibold transition-shadow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5">Base City</label>
                  <input 
                    type="text" name="city" value={formData.city} onChange={handleChange}
                    className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white font-semibold transition-shadow"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2.5">Primary Work Type</label>
                <select 
                  name="workType" value={formData.workType} onChange={handleChange}
                  className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white font-semibold appearance-none transition-shadow"
                >
                  <option value="Food Delivery">Food Delivery</option>
                  <option value="Grocery">Grocery</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Ride Hailing">Ride Hailing</option>
                </select>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="w-full sm:w-auto">
                  {saved && (
                    <span className="flex items-center justify-center sm:justify-start gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm bg-emerald-50 dark:bg-emerald-900/30 px-5 py-3 rounded-xl animate-in fade-in border border-emerald-200 dark:border-emerald-800 shadow-sm">
                      <CheckCircle size={18} strokeWidth={3} /> Profile Updated Successfully
                    </span>
                  )}
                </div>
                <button 
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-sm rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                >
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}