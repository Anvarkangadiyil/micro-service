import { useAuthStore } from '../store/auth-store';

export const useAuth = () => {
  const { user, isAuthenticated, login, logout, updateUser } = useAuthStore();
  
  return {
    user,
    isAuthenticated,
    login,
    logout,
    updateUser,
  };
};
