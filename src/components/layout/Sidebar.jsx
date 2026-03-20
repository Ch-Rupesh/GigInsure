import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, Home, LayoutDashboard, AlertTriangle, FileText, Settings, UserCircle, Droplet, Wind, Zap, Layers } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';

const Sidebar = () => {
  const { user } = useAuth();
  
  const navItems = user ? [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Active Plans', icon: FileText, path: '/plans' },
    { name: 'Risk Engine', icon: AlertTriangle, path: '/risk-engine' },
    { name: 'Claims Auto', icon: Zap, path: '/claims' },
    { name: 'Fraud Check', icon: Shield, path: '/fraud' },
    { name: 'AI Insights', icon: UserCircle, path: '/ai-insights' },
    { name: 'Settings', icon: Settings, path: '/settings' },
    { name: 'Tech Stack', icon: Layers, path: '/tech-stack' },
  ] : [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Plans', icon: FileText, path: '/plans' },
    { name: 'Login', icon: UserCircle, path: '/login' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-[100dvh] flex flex-col sticky top-0 md:flex">
      <div className="p-6 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800">
        <div className="bg-blue-600 text-white p-2 rounded-lg shadow-lg shadow-blue-600/20">
          <Shield size={24} />
        </div>
        <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
          GigInsure
        </span>
      </div>
      
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                isActive 
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 shadow-sm" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100"
              )
            }
          >
            <item.icon size={20} className={({ isActive }) => clsx("transition-transform", isActive && "scale-110")} />
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      {user && (
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl">
            <div className="h-10 w-10 mt-1 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md flex-shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{user.name}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate mt-0.5">{user.workType}</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
