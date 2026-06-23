import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('token');
const userJson = localStorage.getItem('user');

const initialState = {
  user: userJson ? JSON.parse(userJson) : null,
  token: token || null,
  isAuthenticated: !!token,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      const user = action.payload.user ? { ...action.payload.user } : null;
      if (user && user.role) {
        user.role = user.role.toLowerCase();
      }
      if (user && !user.avatar) {
        user.avatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}`;
      }
      state.user = user;
      state.token = action.payload.token;
      if (action.payload.token) {
        localStorage.setItem('token', action.payload.token);
      }
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    updateUserRole: (state, action) => {
      const normalizedRole = action.payload ? action.payload.toLowerCase() : 'student';
      if (state.user) {
        state.user.role = normalizedRole;
        localStorage.setItem('user', JSON.stringify(state.user));
      } else {
        state.user = {
          id: 'usr_guest',
          name: 'Guest User',
          email: 'guest@university.edu',
          role: normalizedRole,
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=Guest%20User`,
        };
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUserRole } = authSlice.actions;
export default authSlice.reducer;
