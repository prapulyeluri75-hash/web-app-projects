import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5001';
axios.defaults.baseURL = API;

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('csAdmin');
    if (stored) {
      const a = JSON.parse(stored);
      setAdmin(a);
      axios.defaults.headers.common['Authorization'] = `Bearer ${a.token}`;
    }
    setLoading(false);
  }, []);

  const login = (adminData) => {
    setAdmin(adminData);
    localStorage.setItem('csAdmin', JSON.stringify(adminData));
    axios.defaults.headers.common['Authorization'] = `Bearer ${adminData.token}`;
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem('csAdmin');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
