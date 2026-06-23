import React from 'react';
import Card from '../ui/Card';

const ChatBox = ({ activeUser, children }) => {
  return (
    <Card className="flex flex-1 flex-col justify-between p-0 overflow-hidden">
      <div className="flex items-center gap-3 border-b border-slate-100 p-4 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50">
        <img src={activeUser.img} className="h-9 w-9 rounded-lg object-cover" />
        <div>
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100">{activeUser.name}</h3>
          <span className="text-[9px] text-emerald-500 font-semibold uppercase tracking-wider">Online</span>
        </div>
      </div>
      {children}
    </Card>
  );
};

export default ChatBox;
