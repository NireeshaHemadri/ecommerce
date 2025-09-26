import React, { createContext, useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { 
      const u = JSON.parse(localStorage.getItem('user')); 
      if(u) console.log('%c🌟 Loaded user from storage!', 'color: violet; font-weight:bold; font-size:14px;', u);
      return u;
    } catch { 
      console.warn('%c⚠ Failed to load user!', 'color: magenta; font-weight:bold;'); 
      return null; 
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const navigate = useNavigate();

  // Handle OAuth token in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('token');
    if (t) {
      localStorage.setItem('token', t);
      setToken(t);

      const clean = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, clean);

      (async () => {
        try {
          const { data } = await api.get('/auth/profile');
          setUser(data);
          localStorage.setItem('user', JSON.stringify(data));
          console.log('%c🎉 Logged in via OAuth!', 'color: turquoise; font-weight:bold; font-size:15px;', data);
          navigate('/');
        } catch (err) {
          console.error('%c❌ Failed to fetch profile after OAuth', 'color: magenta; font-weight:bold;', err);
        }
      })();
    }
  }, [navigate]);

  useEffect(() => {
    if (token) localStorage.setItem('token', token); else localStorage.removeItem('token');
    if (user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user');
  }, [token, user]);

  const login = ({ user, token }) => {
    setUser(user);
    setToken(token);
    console.log('%c✅ Login successful!', 'color: lime; font-weight:bold; font-size:14px;', user);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('%c🚪 Logged out successfully!', 'color: violet; font-weight:bold; font-size:14px;');
    navigate('/login');
  };

  const fetchProfile = async () => {
    try {
      const { data } = await api.get('/auth/profile');
      setUser(data);
      console.log('%c🔄 Profile fetched!', 'color: turquoise; font-weight:bold;', data);
      return data;
    } catch (err) {
      console.error('%c❌ Failed to fetch profile', 'color: magenta; font-weight:bold;', err);
      return null;
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, fetchProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
