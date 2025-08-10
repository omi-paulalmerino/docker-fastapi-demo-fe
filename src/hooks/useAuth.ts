import { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

interface User {
  username: string;
  email: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  // Load current user if token exists
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      axiosClient
        .get('/auth/me')
        .then((res) => setUser(res.data))
        .catch(() => setUser(null));
    }
  }, []);

  // Login and fetch user data
  const login = async (username: string, password: string) => {
    try {
      const res = await axiosClient.post(
        '/auth/login',
        new URLSearchParams({ username, password }),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
      );

      const { access_token } = res.data;
      localStorage.setItem('access_token', access_token);

      const userRes = await axiosClient.get('/auth/me', {
        headers: { Authorization: `Bearer ${access_token}` },
      });
      setUser(userRes.data);
    } catch (err) {
      throw new Error('Invalid credentials');
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('access_token');
    setUser(null);
  };

  return { user, login, logout };
}
