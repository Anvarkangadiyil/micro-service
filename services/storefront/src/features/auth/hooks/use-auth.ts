import { useAuthStore } from '../store/auth-store';
import { loginUser, registerUser, logoutUser } from '../api/auth-api';
import { User, UserSession } from '../types/auth.types';

export const useAuth = () => {
  const { user, token, session, isAuthenticated, login, logout, updateUser, setSession } = useAuthStore();

  const handleLogin = async (credentials: { email: string; password: string }) => {
    const res = await loginUser(credentials);
    if (res.success && res.user && res.token) {
      login(res.user, res.token, res.session);
      return { success: true, user: res.user };
    }
    return { success: false, message: res.message || 'Login failed' };
  };

  const handleRegister = async (userData: { name: string; email: string; password: string }) => {
    const res = await registerUser(userData);
    if (res.success && res.user && res.token) {
      login(res.user, res.token, res.session);
      return { success: true, user: res.user };
    }
    return { success: false, message: res.message || 'Registration failed' };
  };

  const handleLogout = async () => {
    try {
      await logoutUser(token);
    } catch (e) {
      console.error('Error during logout API call', e);
    } finally {
      logout();
    }
  };

  return {
    user,
    token,
    session,
    isAuthenticated,
    login,
    logout: handleLogout,
    handleLogin,
    handleRegister,
    updateUser,
    setSession,
  };
};
