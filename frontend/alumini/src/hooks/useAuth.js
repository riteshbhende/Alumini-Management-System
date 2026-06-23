import { useSelector, useDispatch } from 'react-redux';
import { logout, updateUserRole } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  const changeRole = (role) => {
    dispatch(updateUserRole(role));
  };

  return {
    user,
    token,
    isAuthenticated,
    loading,
    error,
    logout: handleLogout,
    changeRole,
  };
};
export default useAuth;
