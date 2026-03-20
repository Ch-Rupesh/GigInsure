import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CloudRain, Wind, AlertCircle, ShieldCheck, Zap, TrendingUp, Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const features = [
  { icon: Zap, title: "Instant Auto Claims", desc: "No paperwork. Claims are triggered automatically based on weather APIs." },
  { icon: ShieldCheck, title: "Fraud Protection", desc: "AI-powered fraud detection ensures payouts are secure and verified." },
  { icon: TrendingUp, title: "Weekly Pricing", desc: "Pay only when you work. Flexible weekly plans matching your schedule." }
];

const steps = [
  { icon: CloudRain, title: "Weather Changes", desc: "We monitor real-time weather and AQI." },
  { icon: AlertCircle, title: "Risk Triggered", desc: "If conditions cross thresholds, risk is flagged." },
  { icon: Zap, title: "Auto Claim", desc: "A claim is instantly generated for you." },
  { icon: ShieldCheck, title: "Payout Sent", desc: "Funds are transferred directly to your account safely." }
];

export default function LandingPage() {
  const [city, setCity] = useState('Mumbai');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkWeather = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API Call
    setTimeout(() => {
      const isHighRisk = Math.random() > 0.5;
      setWeatherData({
        temp: Math.floor(Math.random() * 15) + 20,
        rain: isHighRisk ? Math.floor(Math.random() * 50) + 20 : Math.floor(Math.random() * 5),
        aqi: isHighRisk ? Math.floor(Math.random() * 200) + 150 : Math.floor(Math.random() * 80) + 20,
        risk: isHighRisk ? 'High' : 'Low'
      });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8"
            >
              Protect Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Daily Earnings</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto font-medium"
            >
              Parametric insurance for gig workers. Get paid instantly when extreme weather, floods, or curfews stop you from working.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/register" className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/plans" className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-2xl transition-all shadow-sm flex items-center justify-center">
                View Plans
              </Link>
            </motion.div>
          </div>

          {/* Live Weather Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-20 max-w-4xl mx-auto bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">Live Risk Check</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6 font-medium">Enter your city to see current conditions and active parametric risk levels.</p>
                <form onSubmit={checkWeather} className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Enter city..."
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white font-medium transition-shadow"
                      required
                    />
                  </div>
                  <button type="submit" disabled={loading} className="px-6 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors disabled:opacity-50">
                    {loading ? 'Checking...' : 'Check'}
                  </button>
                </form>
              </div>
              
              <div className="w-full md:w-1/2 bg-slate-50 dark:bg-slate-950 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 min-h-[180px] flex items-center justify-center shrink-0">
                {!weatherData ? (
                  <p className="text-slate-400 font-medium">Submit to see live risk score</p>
                ) : (
                  <div className="w-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex justify-between items-center pb-5 border-b border-slate-200 dark:border-slate-800">
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Risk Level</p>
                        <div className="flex items-center gap-2">
                          <div className={clsx("w-3 h-3 rounded-full animate-pulse", weatherData.risk === 'High' ? "bg-red-500" : "bg-emerald-500")}></div>
                          <p className={clsx("text-2xl font-black", weatherData.risk === 'High' ? "text-red-500" : "text-emerald-500")}>
                            {weatherData.risk}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Temp</p>
                        <p className="text-2xl font-black text-slate-900 dark:text-white">{weatherData.temp}°C</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center px-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                          <CloudRain className="text-blue-600 dark:text-blue-400" size={20} />
                        </div>
                        <span className="text-slate-700 dark:text-slate-200 font-bold text-lg">{weatherData.rain} mm</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg">
                          <Wind className="text-indigo-600 dark:text-indigo-400" size={20} />
                        </div>
                        <span className="text-slate-700 dark:text-slate-200 font-bold text-lg">AQI <span className="text-indigo-600 dark:text-indigo-400">{weatherData.aqi}</span></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">Why GigInsure?</h2>
            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium">Built specifically for the modern delivery partner.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/10">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 shadow-sm">
                  <f.icon size={30} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{f.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">How It Works</h2>
            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium">Zero human intervention. Fully automated.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[44px] left-[12.5%] right-[12.5%] h-1 bg-slate-200 dark:bg-slate-800 z-0 rounded-full"></div>
            {steps.map((s, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-[88px] h-[88px] bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900/50 rounded-full flex items-center justify-center mb-6 shadow-xl transition-all">
                  <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-inner">
                    <s.icon size={28} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium max-w-[200px]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}