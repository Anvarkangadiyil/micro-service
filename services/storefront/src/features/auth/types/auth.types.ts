export interface User {
  _id: string;
  name: string;
  email: string;
  wishlist: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
