import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const setUserData = (userData) => {
    setUser(userData);
    setIsVerified(userData?.isVerified || false);
  };

  const logout = () => {
    setUser(null);
    setEmail('');
    setIsVerified(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUserData,
        email,
        setEmail,
        isVerified,
        setIsVerified,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
