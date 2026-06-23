import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('All fields are required');
      return;
    }

    setLoading(true);
    api.post('/auth/register', { name, email, role: role.toUpperCase(), password })
      .then((response) => {
        const { message } = response.data;
        toast.success(message || 'Account created successfully! Please login.');
        navigate('/login');
      })
      .catch((err) => {
        const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Registration failed';
        toast.error(errorMsg);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl dark:bg-slate-900 dark:border-slate-850"
    >
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Join Workspace</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Create a profile to connect with campus peers
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="name-field"
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Siddharth Roy"
        />
        <Input
          id="reg-email-field"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@university.edu"
        />
        
        <div className="text-left space-y-1.5">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            System Workspace Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:bg-slate-900 dark:border-slate-850 dark:text-slate-100"
          >
            <option value="student">Student</option>
            <option value="alumni">Alumni</option>
          </select>
        </div>

        <Input
          id="reg-password-field"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min 8 characters"
        />

        <Button type="submit" loading={loading} className="w-full mt-2">
          Create Account
        </Button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-500 border-t border-slate-100 pt-4 dark:border-slate-850">
        Already have a workspace?{' '}
        <Link to="/login" className="text-brand-600 hover:underline font-semibold">
          Sign in
        </Link>
      </div>
    </motion.div>
  );
};

export default Register;
