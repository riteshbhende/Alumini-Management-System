import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import ServerStatus from '../components/ui/ServerStatus';

const AuthLayout = () => {
  return (
    <div className="flex min-h-screen w-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Brand Sidepanel (Hidden on Mobile) */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-slate-950 p-12 text-white lg:flex overflow-hidden">
        {/* Modern high-end mesh gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-950 via-slate-950 to-violet-950 opacity-90" />
        <div className="absolute -left-1/4 -top-1/4 h-96 w-96 rounded-full bg-brand-600/10 blur-3xl" />
        <div className="absolute -right-1/4 -bottom-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20 shadow-xl">
            <FaGraduationCap size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            AlumniHub
          </span>
        </div>

        <div className="relative z-10 my-auto max-w-md space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl font-extrabold tracking-tight leading-tight"
          >
            Empowering Connections Across Generations.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-400 text-sm leading-relaxed"
          >
            Join the Smart Alumni Management System to discover job matches, schedule 1-on-1 mentorship sessions, write referral posts, and network with leading professionals in real-time.
          </motion.p>
        </div>

        <div className="relative z-10 flex justify-between text-[11px] text-slate-500 border-t border-white/5 pt-6">
          <span>&copy; {new Date().getFullYear()} AlumniHub Core</span>
          <div className="flex gap-4">
            <a href="#about" className="hover:text-white transition-colors">About System</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>
      </div>

      {/* Form Area */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 lg:px-12 bg-slate-50 dark:bg-slate-950 transition-colors relative">
        {/* Live Backend Connection Indicator */}
        <div className="absolute top-6 right-6 z-20">
          <ServerStatus />
        </div>

        <div className="w-full max-w-md space-y-8">
          <div className="flex flex-col items-center lg:hidden mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-xl shadow-brand-500/20 mb-3">
              <FaGraduationCap size={26} />
            </div>
            <h2 className="text-2xl font-bold dark:text-white">AlumniHub</h2>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
