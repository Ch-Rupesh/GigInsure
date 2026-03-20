import fs from 'fs';
import path from 'path';

const pagesDir = 'src/pages';
const authDir = 'src/pages/Auth';

[pagesDir, authDir].forEach(d => fs.mkdirSync(d, { recursive: true }));

const pages = [
  'LandingPage', 'Plans', 'Dashboard', 'RiskEngine', 'Claims', 'FraudCheck', 'AIInsights', 'Settings'
];

pages.forEach(p => {
  fs.writeFileSync(path.join(pagesDir, `${p}.jsx`), `export default function ${p}() { return <div className="p-8 animate-in fade-in zoom-in-95 duration-300"><h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">${p}</h1><div className="mt-8 p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"><p className="text-slate-500 dark:text-slate-400">Page content coming soon...</p></div></div>; }`);
});

['Login', 'Register'].forEach(p => {
  fs.writeFileSync(path.join(authDir, `${p}.jsx`), `export default function ${p}() { return <div className="p-8 max-w-md mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-500"><div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl"><h1 className="text-3xl font-extrabold text-center text-slate-900 dark:text-white">${p}</h1><p className="mt-4 text-center text-slate-500">Coming soon...</p></div></div>; }`);
});
