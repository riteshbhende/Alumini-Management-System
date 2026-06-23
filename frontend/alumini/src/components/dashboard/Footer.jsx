import React from 'react';
import { useSocket } from '../../context/SocketContext';

const Footer = () => {
  const { isConnected } = useSocket();

  return (
    <footer className="mt-auto flex h-14 w-full flex-col items-center justify-between border-t border-slate-200 bg-white/40 px-6 py-2 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/40 sm:flex-row gap-2 shrink-0">
      <div>
        &copy; {new Date().getFullYear()} Smart Alumni Management System.
      </div>
      <div className="flex items-center gap-4">
        {/* Real-time backend connection status */}
        <div className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-emerald-500 shadow-md shadow-emerald-500/20' : 'bg-amber-500 animate-pulse'}`} />
          <span className="text-[10px] tracking-wide font-medium text-slate-400 dark:text-slate-500 uppercase">
            {isConnected ? 'Real-time Connected' : 'Server Off-line'}
          </span>
        </div>
        <span className="h-3 w-px bg-slate-200 dark:bg-slate-800" />
        <a href="#privacy" className="hover:text-slate-800 dark:hover:text-white transition-colors">Privacy</a>
        <a href="#support" className="hover:text-slate-800 dark:hover:text-white transition-colors">Support</a>
      </div>
    </footer>
  );
};

export default Footer;
