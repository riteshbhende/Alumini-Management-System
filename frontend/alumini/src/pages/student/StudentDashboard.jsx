import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiUsers, FiTrendingUp, FiCalendar } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { name: 'Jan', applications: 2, matches: 3 },
  { name: 'Feb', applications: 5, matches: 6 },
  { name: 'Mar', applications: 8, matches: 5 },
  { name: 'Apr', applications: 12, matches: 9 },
  { name: 'May', applications: 15, matches: 14 },
  { name: 'Jun', applications: 18, matches: 17 },
];

const StudentDashboard = () => {
  return (
    <div className="space-y-6 animate-slide-up">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-brand-600 via-violet-600 to-indigo-600 p-6 md:p-8 text-white shadow-lg shadow-brand-500/10">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight margin-none">Welcome back, Aarav!</h1>
        <p className="text-brand-100 text-xs md:text-sm mt-1">
          Explore mentoring programs, apply to referral postings, and fast track your software developer career.
        </p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Job Openings', count: '142', desc: '12 added this week', icon: FiBriefcase, color: 'from-blue-500 to-cyan-500' },
          { title: 'Verified Mentors', count: '89', desc: 'Available for chats', icon: FiUsers, color: 'from-emerald-500 to-teal-500' },
          { title: 'Referral Matches', count: '24', desc: 'Based on your major', icon: FiTrendingUp, color: 'from-brand-500 to-violet-500' },
          { title: 'Upcoming Events', count: '5', desc: 'Next: Career Hackathon', icon: FiCalendar, color: 'from-orange-500 to-amber-500' },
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

      {/* Charts & Updates */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Analytics Card */}
        <Card title="Career Search Analytics" subtitle="Monthly job applications vs mentorship match rates" className="lg:col-span-2">
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-brand-500)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--color-brand-500)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMatches" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(226, 232, 240, 0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Area type="monotone" dataKey="applications" stroke="var(--color-brand-500)" strokeWidth={2} fillOpacity={1} fill="url(#colorApps)" />
                <Area type="monotone" dataKey="matches" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMatches)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Mentors Card */}
        <Card title="Recommended Mentors" subtitle="Connect with matching alumni" className="flex flex-col justify-between">
          <div className="space-y-4 mt-2">
            {[
              { name: 'Siddharth Roy', role: 'Staff Engineer at Google', major: 'CS Class of 2020', img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&q=80' },
              { name: 'Neha Sharma', role: 'Product Lead at Stripe', major: 'IT Class of 2018', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
              { name: 'Kabir Mehta', role: 'Quant Analyst at Goldman', major: 'Math Class of 2021', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
            ].map((mentor, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-850/55 transition-colors">
                <img src={mentor.img} alt={mentor.name} className="h-10 w-10 rounded-lg object-cover" />
                <div className="overflow-hidden">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{mentor.name}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{mentor.role}</p>
                  <p className="text-[9px] text-brand-500 font-semibold mt-0.5">{mentor.major}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full text-center mt-3 text-xs font-semibold text-brand-650 hover:underline dark:text-brand-450">
            View All Mentors
          </button>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;
