import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import Navbar from '../components/dashboard/Navbar';
import Footer from '../components/dashboard/Footer';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Workspace Frame */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Navigation Header */}
        <Navbar />

        {/* Main Scrollable Canvas */}
        <main className="flex-1 overflow-y-auto px-4 py-6 focus:outline-none md:px-6">
          <div className="mx-auto max-w-7xl h-full">
            <Outlet />
          </div>
        </main>

        {/* Footer Area */}
        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
