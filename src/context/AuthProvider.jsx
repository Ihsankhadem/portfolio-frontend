import { useContext, useState } from 'react';
import AuthContext from './AuthContext';

export function AuthProvider({ children }) {

  const [token, setToken] = useState(
    localStorage.getItem('token')
  );

  const isAuthenticated = !!token;

  const user = token
    ? JSON.parse(atob(token.split('.')[1]))
    : null;

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated,
        user,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  return useContext(AuthContext);
};