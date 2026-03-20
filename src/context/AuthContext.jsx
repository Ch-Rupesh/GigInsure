import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mock session
    const storedUser = localStorage.getItem('giginsure_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API delay
    await new Promise(res => setTimeout(res, 800));
    // Mock login
    const mockUser = {
      id: '1',
      name: 'John Doe',
      email,
      phone: '+91 9876543210',
      city: 'Mumbai',
      workType: 'Food Delivery',
      activePolicy: 'Smart Combo',
      riskScore: 24,
      earningsProtected: 12500,
      weeklyPremium: 79
    };
    setUser(mockUser);
    localStorage.setItem('giginsure_user', JSON.stringify(mockUser));
    return true;
  };

  const register = async (userData) => {
    await new Promise(res => setTimeout(res, 800));
    const newUser = { id: Date.now().toString(), ...userData, activePolicy: null, riskScore: 10, earningsProtected: 0, weeklyPremium: 0 };
    setUser(newUser);
    localStorage.setItem('giginsure_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('giginsure_user');
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('giginsure_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
