import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiMenu, FiSun, FiMoon, FiBell, FiChevronDown, FiUser, FiActivity } from 'react-icons/fi';
import { toggleSidebar, toggleTheme } from '../../store/slices/uiSlice';
import { updateUserRole } from '../../store/slices/authSlice';
import ServerStatus from '../ui/ServerStatus';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useSelector((state) => state.ui.theme);
  const user = useSelector((state) => state.auth.user);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Sync theme class to document element (html)
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Handle switching roles for presentation testing
  const handleRoleChange = (role) => {
    dispatch(updateUserRole(role));
    setDropdownOpen(false);
    navigate(`/${role}/dashboard`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/70 px-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70">
      {/* Left side: Sidebar Toggle & Section Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <FiMenu size={20} />
        </button>
        <span className="hidden text-sm font-semibold text-slate-500 dark:text-slate-400 sm:block">
          Smart Alumni Management System
        </span>
      </div>

      {/* Right side: Server Status, Developer Role Switcher, Theme Switcher, Alert, User Dropdown */}
      <div className="flex items-center gap-3">
        {/* Server Status Indicator */}
        <ServerStatus />

        {/* Role Selector Pill */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-750 transition-colors"
          >
            <FiActivity size={14} className="text-brand-500" />
            <span>Role: <strong className="capitalize">{user?.role}</strong></span>
            <FiChevronDown size={14} />
          </button>
          
          {dropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5 dark:border-slate-800 dark:bg-slate-900 z-20">
                <div className="px-3 py-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Test Role Interface
                </div>
                {['student', 'alumni', 'admin'].map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleChange(role)}
                    className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-xs font-medium capitalize transition-colors ${
                      user?.role === role
                        ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {role} View
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>

        {/* Notifications Icon (Mock) */}
        <button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors">
          <FiBell size={20} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white dark:ring-slate-900" />
        </button>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Avatar Display */}
        {user && (
          <div className="flex items-center gap-2 pl-1">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-8 w-8 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800"
            />
            <span className="hidden text-xs font-semibold text-slate-700 dark:text-slate-200 md:block">
              {user.name.split(' ')[0]}
            </span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
