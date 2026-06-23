import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Layouts
import DashboardLayout from '../layouts/DashboardLayout';
import AuthLayout from '../layouts/AuthLayout';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Dashboard Pages
import StudentDashboard from '../pages/student/StudentDashboard';
import AlumniDashboard from '../pages/alumni/AlumniDashboard';
import AdminDashboard from '../pages/admin/AdminDashboard';

// Feature Pages
import Jobs from '../pages/Jobs';
import Mentorship from '../pages/Mentorship';
import Referrals from '../pages/Referrals';
import Chat from '../pages/Chat';
import Community from '../pages/Community';
import Events from '../pages/Events';
import Analytics from '../pages/Analytics';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Shared Protected Features with Layout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          {/* Fallback route helper */}
          <Route path="/" element={<Navigate to="/student/dashboard" replace />} />
          
          {/* Module features available to authenticated users */}
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/mentorship" element={<Mentorship />} />
          <Route path="/referrals" element={<Referrals />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/community" element={<Community />} />
          <Route path="/events" element={<Events />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>
      </Route>

      {/* Role-Specific Protected Dashboards */}
      <Route element={<DashboardLayout />}>
        {/* Student Only */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
        </Route>

        {/* Alumni Only */}
        <Route element={<ProtectedRoute allowedRoles={['alumni']} />}>
          <Route path="/alumni/dashboard" element={<AlumniDashboard />} />
        </Route>

        {/* Admin Only */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>
      </Route>

      {/* Fallback Catch All */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
