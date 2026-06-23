import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiAlertCircle, FiCheck, FiX, FiActivity, FiUsers } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import toast from 'react-hot-toast';

const data = [
  { name: 'W1', users: 100 },
  { name: 'W2', users: 180 },
  { name: 'W3', users: 240 },
  { name: 'W4', users: 310 },
  { name: 'W5', users: 450 },
  { name: 'W6', users: 580 },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-6 animate-slide-up">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 md:p-8 text-white shadow-lg shadow-slate-950/20">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight margin-none">Admin Control Center</h1>
        <p className="text-slate-350 text-xs md:text-sm mt-1">
          Review verification logs, moderate discussion board posts, inspect system telemetry, and manage role permission boundaries.
        </p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Total Registered', count: '1,482', desc: '+12% from last week', icon: FiShield, color: 'from-brand-600 to-violet-600' },
          { title: 'Pending Approval', count: '14', desc: 'Require verification', icon: FiAlertCircle, color: 'from-amber-500 to-orange-500' },
          { title: 'Server Load', count: '18%', desc: 'All nodes healthy', icon: FiActivity, color: 'from-emerald-500 to-teal-500' },
          { title: 'Active Sessions', count: '320', desc: 'Live Socket.IO connections', icon: FiUsers, color: 'from-blue-500 to-cyan-500' },
        ].map((stat, i) => (
          <Card hoverable key={i} className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{stat.title}</span>
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr ${stat.color} text-white shadow-md`}>
                <stat.icon size={16} />
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold dark:text-white">{stat.count}</h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">{stat.desc}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts & Approvals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Registration Chart */}
        <Card title="User Onboarding Telemetry" subtitle="Weekly cumulative user sign-up rates" className="lg:col-span-2">
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(226, 232, 240, 0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Line type="monotone" dataKey="users" stroke="var(--color-brand-500)" strokeWidth={3} dot={{ strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Verification Approval Queue */}
        <Card title="Alumni Approvals" subtitle="Validate credentials against database records">
          <div className="space-y-4 mt-2">
            {[
              { id: '1', name: 'Tanmay Jain', details: 'Google SWE • CS Class of 2021', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
              { id: '2', name: 'Ananya Roy', details: 'Microsoft PM • IT Class of 2019', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
            ].map((alumnus, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 p-3 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <img src={alumnus.img} alt={alumnus.name} className="h-9 w-9 rounded-lg object-cover" />
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{alumnus.name}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{alumnus.details}</p>
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0 pl-2">
                  <button
                    onClick={() => toast.success(`Verified credentials for ${alumnus.name}`)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200 cursor-pointer transition-colors"
                  >
                    <FiCheck size={14} />
                  </button>
                  <button
                    onClick={() => toast.error(`Denied validation for ${alumnus.name}`)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100 text-red-700 hover:bg-red-200 cursor-pointer transition-colors"
                  >
                    <FiX size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
