import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const ServerStatus = () => {
  const [isOnline, setIsOnline] = useState(false);
  const [checking, setChecking] = useState(true);

  const checkStatus = () => {
    api.get('/auth/health')
      .then((res) => {
        if (res.data === 'OK') {
          setIsOnline(true);
        } else {
          setIsOnline(false);
        }
      })
      .catch(() => {
        setIsOnline(false);
      })
      .finally(() => {
        setChecking(false);
      });
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border bg-white/70 backdrop-blur-md shadow-sm text-[11px] font-medium transition-all duration-300 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800">
      <span className="relative flex h-2.5 w-2.5">
        {isOnline && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        )}
        <span
          className={`relative inline-flex rounded-full h-2.5 w-2.5 transition-colors duration-300 ${
            checking
              ? 'bg-amber-400'
              : isOnline
                ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]'
                : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]'
          }`}
        ></span>
      </span>
      <span className="text-slate-600 dark:text-slate-350 tracking-tight">
        {checking ? 'Checking Server...' : isOnline ? 'API Server: Online' : 'API Server: Offline'}
      </span>
    </div>
  );
};

export default ServerStatus;
