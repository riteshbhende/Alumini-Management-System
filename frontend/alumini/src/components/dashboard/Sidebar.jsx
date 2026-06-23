import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, FiBriefcase, FiUserCheck, FiShare2, 
  FiMessageSquare, FiUsers, FiCalendar, FiPieChart, 
  FiLogOut, FiX
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { toggleSidebar } from '../../store/slices/uiSlice';
import { logout } from '../../store/slices/authSlice';

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen);
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // Get active dashboard route based on user's role
  const getDashboardRoute = () => {
    if (!user) return '/student/dashboard';
    return `/${user.role}/dashboard`;
  };

  // Define navigation based on availability or role
  const menuItems = [
    { name: 'Dashboard', path: getDashboardRoute(), icon: FiHome },
    { name: 'Jobs Portal', path: '/jobs', icon: FiBriefcase },
    { name: 'Mentorship', path: '/mentorship', icon: FiUserCheck },
    { name: 'Referrals', path: '/referrals', icon: FiShare2 },
    { name: 'Chat Hub', path: '/chat', icon: FiMessageSquare },
    { name: 'Community', path: '/community', icon: FiUsers },
    { name: 'Events', path: '/events', icon: FiCalendar },
    { name: 'Analytics', path: '/analytics', icon: FiPieChart },
  ];

  const sidebarVariants = {
    open: { width: '260px', transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
    closed: { width: '80px', transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <>
      {/* Mobile Backdrop (when open) */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(toggleSidebar())}
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <motion.aside
        variants={sidebarVariants}
        animate={sidebarOpen ? 'open' : 'closed'}
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-900/85 backdrop-blur-md lg:static lg:z-30 h-full ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } transition-transform duration-300 lg:transition-none`}
      >
        {/* Header / Logo */}
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-violet-500 text-white shadow-lg shadow-brand-500/20">
              <FaGraduationCap size={22} />
            </div>
            {sidebarOpen && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-lg font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent"
              >
                AluminiHub
              </motion.span>
            )}
          </div>
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:hidden"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* User Identity Indicator (when open) */}
        {sidebarOpen && user && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-4 my-4 rounded-2xl bg-gradient-to-br from-brand-50/60 to-violet-50/30 p-4 border border-brand-100/50 dark:from-slate-800/40 dark:to-slate-900/20 dark:border-slate-800"
          >
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-10 w-10 rounded-xl border border-brand-200/50 dark:border-slate-700 object-cover"
              />
              <div className="overflow-hidden">
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{user.name}</h4>
                <span className="inline-block rounded-md bg-brand-100/70 px-2 py-0.5 text-2xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-300 capitalize">
                  {user.role}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md shadow-brand-500/10'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-850 dark:hover:text-white'
                }`
              }
            >
              <item.icon size={20} className="shrink-0" />
              {sidebarOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
          >
            <FiLogOut size={20} className="shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
