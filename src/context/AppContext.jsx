import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import api from '../utils/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    name: '',
    photo: '',
    city: '',
  });
  const [joinedActivities, setJoinedActivities] = useState([]);
  const [currentActivity, setCurrentActivity] = useState(null);
  const [hostedActivities, setHostedActivities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('Pune');
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  // Apply dark mode class to body
  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // Auto-login on mount if userId is present
  useEffect(() => {
    const checkAuth = async () => {
      const userId = localStorage.getItem('userId');
      if (userId) {
        try {
          const { data } = await api.get('/auth/me');
          setCurrentUser(data);
          setJoinedActivities(data.joinedActivities || []);
          setHostedActivities(data.hostedActivities || []);
          setSelectedCity(data.city || 'Pune');
          setIsLoggedIn(true);
        } catch (error) {
          console.error('Auto login failed:', error);
          localStorage.removeItem('userId');
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('userId', data._id);
      setCurrentUser(data);
      setJoinedActivities(data.joinedActivities || []);
      setHostedActivities(data.hostedActivities || []);
      setSelectedCity(data.city || 'Pune');
      setIsLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      const { data } = await api.post('/auth/register', userData);
      localStorage.setItem('userId', data._id);
      setCurrentUser(data);
      setJoinedActivities(data.joinedActivities || []);
      setHostedActivities(data.hostedActivities || []);
      setSelectedCity(data.city || 'Pune');
      setIsLoggedIn(true);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const { data } = await api.put('/auth/profile', profileData);
      setCurrentUser(data);
      if (data.city) setSelectedCity(data.city);
      return { success: true, user: data };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Profile update failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('userId');
    setIsLoggedIn(false);
    setCurrentUser({ name: '', photo: '', city: '' });
    setJoinedActivities([]);
    setHostedActivities([]);
  };

  const value = useMemo(
    () => ({
      isLoggedIn,
      setIsLoggedIn,
      currentUser,
      setCurrentUser,
      joinedActivities,
      setJoinedActivities,
      currentActivity,
      setCurrentActivity,
      hostedActivities,
      setHostedActivities,
      selectedCity,
      setSelectedCity,
      login,
      register,
      logout,
      updateProfile,
      loading,
      darkMode,
      toggleDarkMode,
    }),
    [
      isLoggedIn,
      currentUser,
      joinedActivities,
      currentActivity,
      hostedActivities,
      selectedCity,
      loading,
      darkMode,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }

  return context;
}
