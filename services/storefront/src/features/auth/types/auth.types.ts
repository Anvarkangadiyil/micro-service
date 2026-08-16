export interface User {
  _id: string;
  name: string;
  email: string;
  role?: string;
  wishlist?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UserSession {
  _id: string;
  userId: string;
  userAgent: string;
  ipAddress: string;
  isValid: boolean;
  createdAt: string;
  expiresAt: string;
}

export interface AuthResponse {
  success: boolean;
  status: number;
  message?: string;
  token?: string;
  user?: User;
  session?: UserSession;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  session: UserSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
