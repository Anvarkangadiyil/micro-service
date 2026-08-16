import { User, UserSession, AuthResponse } from '../types/auth.types';

export const loginUser = async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      status: 500,
      message: error.message || 'Failed to connect to authentication server',
    };
  }
};

export const registerUser = async (userData: { name: string; email: string; password: string }): Promise<AuthResponse> => {
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      status: 500,
      message: error.message || 'Failed to connect to authentication server',
    };
  }
};

export const logoutUser = async (token?: string | null): Promise<AuthResponse> => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch('/api/auth/logout', {
      method: 'POST',
      headers,
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      status: 500,
      message: error.message || 'Failed to log out',
    };
  }
};

export const getCurrentUser = async (token: string): Promise<{ success: boolean; user?: User; session?: UserSession; message?: string }> => {
  try {
    const res = await fetch('/api/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to verify session',
    };
  }
};

export const getUserSessions = async (token: string): Promise<{ success: boolean; sessions?: UserSession[]; currentSessionId?: string; message?: string }> => {
  try {
    const res = await fetch('/api/auth/sessions', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to fetch active sessions',
    };
  }
};

export const revokeSession = async (sessionId: string, token: string): Promise<{ success: boolean; message?: string }> => {
  try {
    const res = await fetch(`/api/auth/sessions/${sessionId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      message: error.message || 'Failed to revoke session',
    };
  }
};
