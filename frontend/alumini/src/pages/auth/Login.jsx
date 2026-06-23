import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const [email, setEmail] = useState('admin@university.edu');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    dispatch(loginStart());

    api.post('/auth/login', { email, password })
      .then((response) => {
        const { token, message, user } = response.data;
        if (token) {
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          dispatch(loginSuccess({ user, token }));
          toast.success(message || `Welcome, ${user.name}!`);
          navigate(`/${user.role.toLowerCase()}/dashboard`);
        } else {
          dispatch(loginFailure(message || 'Login failed'));
          toast.error(message || 'Login failed');
        }
      })
      .catch((err) => {
        const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Invalid email or password';
        dispatch(loginFailure(errorMsg));
        toast.error(errorMsg);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl dark:bg-slate-900 dark:border-slate-850"
    >
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Workspace Sign-In</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Type admin/alumni/student in the email field to swap layouts.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="email-field"
          label="Campus Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. admin@university.edu"
        />
        <Input
          id="password-field"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        <div className="flex items-center justify-between text-xs text-slate-500">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" className="rounded border-slate-350 text-brand-600 focus:ring-brand-500" defaultChecked />
            <span>Keep me signed in</span>
          </label>
          <a href="#forgot" className="text-brand-600 hover:underline font-semibold">Forgot credentials?</a>
        </div>

        <Button type="submit" loading={loading} className="w-full mt-2">
          Enter Portal
        </Button>
      </form>

      <div className="mt-6 text-center text-xs text-slate-500 border-t border-slate-100 pt-4 dark:border-slate-850">
        New to AlumniHub?{' '}
        <Link to="/register" className="text-brand-600 hover:underline font-semibold">
          Create account
        </Link>
      </div>
    </motion.div>
  );
};

export default Login;
