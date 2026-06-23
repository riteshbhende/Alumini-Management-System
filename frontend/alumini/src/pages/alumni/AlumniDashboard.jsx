import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBriefcase, FiCompass, FiHeart } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import toast from 'react-hot-toast';

const data = [
  { name: 'Jan', referrals: 4, hired: 1 },
  { name: 'Feb', referrals: 3, hired: 2 },
  { name: 'Mar', referrals: 6, hired: 3 },
  { name: 'Apr', referrals: 8, hired: 4 },
  { name: 'May', referrals: 5, hired: 2 },
  { name: 'Jun', referrals: 10, hired: 5 },
];

const AlumniDashboard = () => {
  return (
    <div className="space-y-6 animate-slide-up">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-violet-600 via-purple-650 to-pink-600 p-6 md:p-8 text-white shadow-lg shadow-violet-500/10">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight margin-none">Welcome back, Siddharth!</h1>
        <p className="text-violet-100 text-xs md:text-sm mt-1">
          Thank you for giving back. Review mentoring requests, create referral postings, and help juniors reach Google.
        </p>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Mentorship Hours', count: '38h', desc: '+4 hours this month', icon: FiHeart, color: 'from-pink-500 to-rose-500' },
          { title: 'Referrals Given', count: '36', desc: '5 candidates hired', icon: FiBriefcase, color: 'from-blue-500 to-indigo-500' },
          { title: 'Active Job Posts', count: '4', desc: 'View job board logs', icon: FiCompass, color: 'from-emerald-500 to-teal-500' },
          { title: 'Forum Posts', count: '12', desc: 'Last: Interview guide', icon: FiUsers, color: 'from-violet-500 to-purple-500' },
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

      {/* Charts & Table Requests */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Referral Analytics */}
        <Card title="Referral Analytics" subtitle="Hiring tracking via your custom link requests" className="lg:col-span-2">
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(226, 232, 240, 0.1)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="referrals" fill="var(--color-brand-500)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="hired" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Action Panel: Mentorship Invites */}
        <Card title="Mentorship Requests" subtitle="Pending requests from students">
          <div className="space-y-4 mt-2">
            {[
              { id: '1', name: 'Aarav Sharma', query: 'Preparation for SWE backend interview at Stripe.', major: 'CS Soph', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
              { id: '2', name: 'Riya Gupta', query: 'Resume review & portfolio feedback for UI designer role.', major: 'Design Jun', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80' },
            ].map((req, i) => (
              <div key={i} className="flex flex-col gap-2.5 rounded-xl border border-slate-100 p-3.5 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <img src={req.img} alt={req.name} className="h-9 w-9 rounded-lg object-cover" />
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{req.name}</h4>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold">{req.major}</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 italic line-clamp-2">"{req.query}"</p>
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => toast.success(`Mentorship approved for ${req.name}`)}
                    className="flex-1 rounded-lg bg-brand-600 py-1.5 text-[10px] font-bold text-white hover:bg-brand-700 cursor-pointer transition-colors"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => toast.error(`Declined session with ${req.name}`)}
                    className="flex-1 rounded-lg border border-slate-200 bg-white py-1.5 text-[10px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-350 dark:hover:bg-slate-850 transition-colors"
                  >
                    Decline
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

export default AlumniDashboard;
